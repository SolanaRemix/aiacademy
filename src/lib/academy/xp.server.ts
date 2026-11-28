import { getSql, type Sql } from "@/lib/db";
import { audit } from "./seed.server";
import {
  QUALIFYING_ACTIVITIES,
  STREAK_MILESTONES,
  XP_POLICY,
  nextStreak,
  usernameFrom,
  usernameOk,
  utcDay,
} from "./rules";

function n(value: unknown): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

export async function ensureSocial(sql: Sql, userId: string, displayName: string): Promise<string> {
  const existing = await sql<{ username: string }>`select username from student_social_settings where user_id = ${userId}`;
  if (existing[0]) return existing[0].username;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const username = usernameFrom(displayName || "student", `${userId}${attempt}`);
    if (!usernameOk(username)) continue;
    const clash = await sql<{ user_id: string }>`select user_id from student_social_settings where username = ${username}`;
    if (clash[0]) continue;
    await sql`insert into student_social_settings (user_id, username) values (${userId}, ${username}) on conflict (user_id) do nothing`;
    const saved = await sql<{ username: string }>`select username from student_social_settings where user_id = ${userId}`;
    if (saved[0]) return saved[0].username;
  }
  throw new Error("Could not assign a username.");
}

async function amountFor(sql: Sql, activity: string, override?: number): Promise<number> {
  if (typeof override === "number") return override;
  const rows = await sql<{ xp: number }>`select xp from xp_policy where activity = ${activity}`;
  if (rows[0]) return n(rows[0].xp);
  const fallback = XP_POLICY[activity as keyof typeof XP_POLICY];
  if (typeof fallback === "number") return fallback;
  throw new Error("Unknown XP activity.");
}

async function publishActivity(
  sql: Sql,
  userId: string,
  activity: string,
  title: string,
  ref: string,
  courseSlug: string | null,
  schoolSlug: string | null,
  description: string,
) {
  const social = await sql<{ profile_visibility: string; show_activity: boolean }>`select profile_visibility, show_activity from student_social_settings where user_id = ${userId}`;
  const row = social[0];
  if (!row || row.profile_visibility !== "public" || row.show_activity === false) return;
  await sql`insert into student_activity_events (user_id, activity, title, ref, description, course_slug, school_slug)
    values (${userId}, ${activity}, ${title}, ${ref}, ${description}, ${courseSlug}, ${schoolSlug})`;
}

export async function awardXp(
  sql: Sql,
  input: {
    userId: string;
    activity: string;
    idempotencyKey: string;
    title: string;
    ref?: string;
    courseSlug?: string | null;
    schoolSlug?: string | null;
    xp?: number;
    publish?: boolean;
    description?: string;
  },
): Promise<{ awarded: boolean; xp: number }> {
  const profile = await sql<{ display_name: string }>`select display_name from user_profiles where user_id = ${input.userId}`;
  if (!profile[0]) return { awarded: false, xp: 0 };
  await ensureSocial(sql, input.userId, profile[0].display_name);
  const xp = await amountFor(sql, input.activity, input.xp);
  if (!Number.isInteger(xp) || xp === 0) return { awarded: false, xp: 0 };
  const verification = input.activity === "adjustment" ? "admin_adjustment" : "verified";
  const inserted = await sql<{ id: number }>`insert into xp_transactions
    (user_id, idempotency_key, activity, xp, school_slug, course_slug, ref, title, verification)
    values (${input.userId}, ${input.idempotencyKey}, ${input.activity}, ${xp}, ${input.schoolSlug ?? null}, ${input.courseSlug ?? null}, ${input.ref ?? ""}, ${input.title}, ${verification})
    on conflict (idempotency_key) do nothing
    returning id`;
  if (!inserted[0]) return { awarded: false, xp: 0 };
  await sql`update user_profiles set xp = greatest(0, xp + ${xp}), updated_at = now() where user_id = ${input.userId}`;
  await audit(sql, input.userId, "xp.award", input.idempotencyKey, `${input.activity} ${xp}`);
  if (input.publish !== false && input.activity !== "adjustment") {
    await publishActivity(sql, input.userId, input.activity, input.title, input.ref ?? "", input.courseSlug ?? null, input.schoolSlug ?? null, input.description ?? "");
  }
  if (QUALIFYING_ACTIVITIES.has(input.activity)) {
    const today = utcDay();
    const streakRow = await sql<{ learning_streak: number; longest_streak: number; learning_last_day: string | null }>`select learning_streak, longest_streak, learning_last_day::text as learning_last_day from student_social_settings where user_id = ${input.userId}`;
    const current = streakRow[0];
    const previousDay = current?.learning_last_day ?? null;
    if (previousDay !== today) {
      const next = nextStreak(previousDay, n(current?.learning_streak), today);
      const longest = Math.max(next, n(current?.longest_streak));
      await sql`update student_social_settings set learning_streak = ${next}, longest_streak = ${longest}, learning_last_day = ${today}, updated_at = now() where user_id = ${input.userId}`;
      if (STREAK_MILESTONES.includes(next as (typeof STREAK_MILESTONES)[number])) {
        await publishActivity(sql, input.userId, "streak", `${next}-day learning streak`, String(next), null, null, "Qualifying work on consecutive UTC days. Visit days are not counted.");
      }
    }
  }
  return { awarded: true, xp };
}

export async function awardCourseIfComplete(sql: Sql, userId: string, courseSlug: string) {
  const rows = await sql<{ title: string; school_slug: string; lessons: number; done: number }>`select c.title, c.school_slug,
      (select count(*)::int from lessons l where l.course_slug = c.slug) as lessons,
      (select count(*)::int from lessons l join lesson_progress p on p.lesson_id = l.id and p.user_id = ${userId} and p.status = 'completed' where l.course_slug = c.slug) as done
    from courses c where c.slug = ${courseSlug}`;
  const row = rows[0];
  if (!row || n(row.lessons) === 0 || n(row.done) !== n(row.lessons)) return { awarded: false as const };
  return awardXp(sql, {
    userId,
    activity: "course",
    idempotencyKey: `course:${userId}:${courseSlug}`,
    title: `Completed ${row.title}`,
    ref: courseSlug,
    courseSlug,
    schoolSlug: row.school_slug,
    description: "Every lesson in the course has a completed knowledge check.",
  });
}

export async function xpHistory(sql: Sql, userId: string) {
  return sql<{ id: number; activity: string; xp: number; title: string; verification: string; created_at: string; school_slug: string | null; course_slug: string | null }>`select id, activity, xp, title, verification, school_slug, course_slug, created_at::text as created_at
    from xp_transactions where user_id = ${userId} order by id desc limit 30`;
}

export async function learningDays(sql: Sql, userId: string) {
  return sql<{ day: string; xp: number }>`select created_at::date::text as day, sum(xp)::int as xp
    from xp_transactions
    where user_id = ${userId} and activity in ('lesson', 'knowledge_check', 'challenge', 'project')
    group by created_at::date
    order by created_at::date desc
    limit 42`;
}

export async function socialRow(userId: string) {
  const sql = await getSql();
  const rows = await sql<{
    username: string;
    country: string;
    specialization: string;
    avatar_url: string;
    profile_visibility: string;
    show_badges: boolean;
    show_certificates: boolean;
    show_projects: boolean;
    show_activity: boolean;
    show_leaderboard: boolean;
    learning_streak: number;
    longest_streak: number;
    learning_last_day: string | null;
  }>`select username, country, specialization, avatar_url, profile_visibility, show_badges, show_certificates, show_projects, show_activity, show_leaderboard, learning_streak, longest_streak, learning_last_day::text as learning_last_day
    from student_social_settings where user_id = ${userId}`;
  return { sql, social: rows[0] ?? null };
}
