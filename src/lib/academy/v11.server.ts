import { getSql, type Sql } from "@/lib/db";
import { callProvider } from "./agents.server";
import { ensureSeeded, audit } from "./seed.server";
import {
  ACADEMY_TIMEZONE,
  ACHIEVEMENTS,
  BATTLES,
  CHALLENGE_SCHOOL,
  RUBRIC_VERSION,
  XP_POLICY,
  canPerform,
  levelForXp,
  periodBounds,
  promptStructure,
  usernameOk,
  comparisonVerdict,
  type PeriodName,
} from "./rules";
import { awardXp, ensureSocial, learningDays, socialRow, xpHistory } from "./xp.server";
import { XAI_CHAT } from "./visual";

function n(value: unknown): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

function idList(ids: string[]): string {
  return ids
    .filter((id) => /^[A-Za-z0-9_-]+$/.test(id))
    .map((id) => `'${id}'`)
    .join(",");
}

function intList(ids: number[]): string {
  return ids.filter((id) => Number.isInteger(id)).join(",");
}

async function staff(userId: string, action: "curriculum" | "review" | "moderate" | "admin" | "super") {
  const sql = await getSql();
  await ensureSeeded();
  const rows = await sql<{ role: string }>`select role from user_profiles where user_id = ${userId}`;
  if (!rows[0] || !canPerform(rows[0].role, action)) throw new Error("You do not have permission for that action.");
  return sql;
}

async function blockedSet(sql: Sql, viewerId: string | null): Promise<Set<string>> {
  if (!viewerId) return new Set();
  const rows = await sql<{ id: string }>`select blocked_user_id as id from user_blocks where user_id = ${viewerId}
    union select user_id as id from user_blocks where blocked_user_id = ${viewerId}`;
  return new Set(rows.map((row) => row.id));
}

export async function mySocial(userId: string) {
  const { sql, social } = await socialRow(userId);
  if (!social) {
    const profile = await sql<{ display_name: string }>`select display_name from user_profiles where user_id = ${userId}`;
    if (!profile[0]) throw new Error("Open the academy once so your profile exists.");
    await ensureSocial(sql, userId, profile[0].display_name);
  }
  const loaded = (await socialRow(userId)).social;
  if (!loaded) throw new Error("Profile settings were not created.");
  const profile = await sql<{ display_name: string; headline: string; bio: string; xp: number; streak_days: number; created: string }>`select p.display_name, p.headline, p.bio, p.xp, p.streak_days, u."createdAt"::text as created
    from user_profiles p left join "user" u on u."id" = p.user_id where p.user_id = ${userId}`;
  return {
    displayName: profile[0]?.display_name ?? "",
    headline: profile[0]?.headline ?? "",
    bio: profile[0]?.bio ?? "",
    xp: n(profile[0]?.xp),
    visitStreak: n(profile[0]?.streak_days),
    joined: profile[0]?.created ?? null,
    username: loaded.username,
    country: loaded.country,
    specialization: loaded.specialization,
    avatarUrl: loaded.avatar_url,
    visibility: loaded.profile_visibility,
    showBadges: loaded.show_badges,
    showCertificates: loaded.show_certificates,
    showProjects: loaded.show_projects,
    showActivity: loaded.show_activity,
    showLeaderboard: loaded.show_leaderboard,
    learningStreak: n(loaded.learning_streak),
    longestStreak: n(loaded.longest_streak),
    learningLastDay: loaded.learning_last_day,
    history: await xpHistory(sql, userId),
    calendar: await learningDays(sql, userId),
    timezone: ACADEMY_TIMEZONE,
  };
}

export async function saveSocial(
  userId: string,
  input: {
    displayName: string;
    bio: string;
    username: string;
    country: string;
    specialization: string;
    avatarUrl: string;
    visibility: "public" | "private";
    showBadges: boolean;
    showCertificates: boolean;
    showProjects: boolean;
    showActivity: boolean;
    showLeaderboard: boolean;
  },
) {
  if (!usernameOk(input.username)) return { ok: false as const, error: "Username must be 3–20 characters: lowercase letters, numbers, underscore." };
  if (input.avatarUrl) {
    try {
      const url = new URL(input.avatarUrl);
      if (url.protocol !== "https:") return { ok: false as const, error: "Avatar URL must start with https." };
    } catch {
      return { ok: false as const, error: "Avatar URL is not valid." };
    }
  }
  const { sql } = await socialRow(userId);
  const profile = await sql<{ display_name: string }>`select display_name from user_profiles where user_id = ${userId}`;
  if (!profile[0]) return { ok: false as const, error: "Open the academy once so your profile exists." };
  await ensureSocial(sql, userId, profile[0].display_name);
  const taken = await sql<{ user_id: string }>`select user_id from student_social_settings where username = ${input.username} and user_id <> ${userId}`;
  if (taken[0]) return { ok: false as const, error: "That username is taken." };
  await sql`update user_profiles set display_name = ${input.displayName}, bio = ${input.bio}, updated_at = now() where user_id = ${userId}`;
  await sql`update student_social_settings set username = ${input.username}, country = ${input.country}, specialization = ${input.specialization}, avatar_url = ${input.avatarUrl},
    profile_visibility = ${input.visibility}, show_badges = ${input.showBadges}, show_certificates = ${input.showCertificates}, show_projects = ${input.showProjects},
    show_activity = ${input.showActivity}, show_leaderboard = ${input.showLeaderboard}, updated_at = now()
    where user_id = ${userId}`;
  await audit(sql, userId, "profile.social", input.username, input.visibility);
  const saved = await mySocial(userId);
  return { ok: true as const, profile: saved };
}

async function completedCourseCount(sql: Sql, userId: string): Promise<number> {
  const rows = await sql<{ n: number }>`select count(*)::int as n from courses c
    where (select count(*) from lessons l where l.course_slug = c.slug) > 0
      and (select count(*) from lessons l where l.course_slug = c.slug) =
          (select count(*) from lessons l join lesson_progress p on p.lesson_id = l.id and p.user_id = ${userId} and p.status = 'completed' where l.course_slug = c.slug)`;
  return n(rows[0]?.n);
}

export async function publicProfile(username: string, viewerId: string | null) {
  if (!usernameOk(username)) return { found: false as const };
  const sql = await getSql();
  await ensureSeeded();
  const rows = await sql<{
    user_id: string;
    username: string;
    country: string;
    specialization: string;
    avatar_url: string;
    profile_visibility: string;
    show_badges: boolean;
    show_certificates: boolean;
    show_projects: boolean;
    show_activity: boolean;
    learning_streak: number;
    longest_streak: number;
    display_name: string;
    headline: string;
    bio: string;
    xp: number;
    joined: string | null;
  }>`select s.user_id, s.username, s.country, s.specialization, s.avatar_url, s.profile_visibility, s.show_badges, s.show_certificates, s.show_projects, s.show_activity, s.learning_streak, s.longest_streak,
      p.display_name, p.headline, p.bio, p.xp, u."createdAt"::text as joined
    from student_social_settings s
    join user_profiles p on p.user_id = s.user_id
    left join "user" u on u."id" = s.user_id
    where s.username = ${username}`;
  const row = rows[0];
  if (!row) return { found: false as const };
  const blocked = await blockedSet(sql, viewerId);
  if (viewerId && viewerId !== row.user_id && blocked.has(row.user_id)) {
    return { found: true as const, kind: "blocked" as const, username: row.username };
  }
  const owner = viewerId === row.user_id;
  if (!owner && row.profile_visibility !== "public") {
    return { found: true as const, kind: "private" as const, username: row.username, displayName: row.display_name || "Student" };
  }
  const showBadges = owner || row.show_badges;
  const showCertificates = owner || row.show_certificates;
  const showProjects = owner || row.show_projects;
  const showActivity = owner || row.show_activity;
  const badges = showBadges
    ? await sql<{ achievement_key: string; title: string; awarded_at: string }>`select a.achievement_key, b.title, a.awarded_at::text as awarded_at from user_achievements a join achievements b on b.key = a.achievement_key where a.user_id = ${row.user_id} order by a.awarded_at`
    : [];
  const certificates = showCertificates
    ? await sql<{ number: string; title: string; issued_at: string }>`select number, title, issued_at::text as issued_at from certificates where user_id = ${row.user_id} and status = 'issued' order by issued_at desc nulls last`
    : [];
  const projects = showProjects
    ? await sql<{ id: number; challenge_slug: string; created_at: string }>`select id, challenge_slug, created_at::text as created_at from challenge_submissions where user_id = ${row.user_id} and published = true and status in ('auto_pass', 'approved') order by id desc`
    : [];
  const activity = showActivity
    ? await sql<{ id: number; activity: string; title: string; created_at: string }>`select id, activity, title, created_at::text as created_at from student_activity_events where user_id = ${row.user_id} and hidden = false order by id desc limit 12`
    : [];
  const history = await sql<{ activity: string; title: string; created_at: string }>`select activity, title, created_at::text as created_at from xp_transactions where user_id = ${row.user_id} and activity in ('lesson', 'knowledge_check', 'course', 'challenge', 'examination', 'certification') order by id desc limit 12`;
  return {
    found: true as const,
    kind: "full" as const,
    owner,
    userId: owner ? row.user_id : row.user_id,
    username: row.username,
    displayName: row.display_name || "Student",
    headline: row.headline,
    bio: row.bio,
    country: row.country,
    specialization: row.specialization,
    avatarUrl: row.avatar_url,
    xp: n(row.xp),
    learningStreak: n(row.learning_streak),
    longestStreak: n(row.longest_streak),
    joined: row.joined,
    levelTitle: levelForXp(n(row.xp)).title,
    coursesCompleted: await completedCourseCount(sql, row.user_id),
    badges,
    certificates,
    projects,
    activity,
    history,
    timezone: ACADEMY_TIMEZONE,
  };
}

type BoardRow = {
  id: string;
  username: string;
  display_name: string;
  avatar_url: string;
  learning_streak: number;
  xp: number;
  rank: number;
};

export async function leaderboard(input: { period: PeriodName; school: string; page: number; query: string; viewerId: string | null }) {
  const sql = await getSql();
  await ensureSeeded();
  const bounds = periodBounds(input.period);
  const school = input.school || null;
  const schools = await sql<{ slug: string; title: string }>`select slug, title from schools order by sort_order`;
  let rows: BoardRow[];
  let note: string;
  if (input.period === "all" && !school) {
    note = "All-time rank uses the profile balance. That balance includes XP awarded before the ledger. It is not the sum of one period.";
    rows = await sql<BoardRow>`select s.user_id as id, s.username, coalesce(nullif(p.display_name, ''), 'Student') as display_name, s.avatar_url, s.learning_streak, p.xp,
        rank() over (order by p.xp desc, s.user_id asc) as rank
      from student_social_settings s
      join user_profiles p on p.user_id = s.user_id
      where s.show_leaderboard = true and s.profile_visibility = 'public' and p.xp > 0
      order by rank
      limit 500`;
  } else {
    note = school
      ? "School boards sum ledger rows for that school. XP from before the ledger, and XP from other schools, is not included."
      : "This period sums XP transactions inside the UTC window. It is not the lifetime balance.";
    rows = await sql.query<BoardRow>(
      `select id, username, display_name, avatar_url, learning_streak, xp, rank() over (order by xp desc, id asc) as rank from (
        select s.user_id as id, s.username, coalesce(nullif(p.display_name, ''), 'Student') as display_name, s.avatar_url, s.learning_streak,
          coalesce(sum(t.xp), 0)::int as xp
        from student_social_settings s
        join user_profiles p on p.user_id = s.user_id
        left join xp_transactions t on t.user_id = s.user_id
          and ($1::timestamptz is null or t.created_at >= $1::timestamptz)
          and ($2::timestamptz is null or t.created_at < $2::timestamptz)
          and ($3::text is null or t.school_slug = $3)
        where s.show_leaderboard = true and s.profile_visibility = 'public'
        group by s.user_id, s.username, p.display_name, s.avatar_url, s.learning_streak
      ) scored where xp > 0 order by rank limit 500`,
      [bounds.start, bounds.end, school],
    );
  }
  const blocked = await blockedSet(sql, input.viewerId);
  const visible = rows.filter((row) => !blocked.has(row.id)).map((row) => ({ ...row, xp: n(row.xp), rank: n(row.rank), learning_streak: n(row.learning_streak) }));
  const needle = input.query.trim().toLowerCase();
  const filtered = needle
    ? visible.filter((row) => row.username.includes(needle) || row.display_name.toLowerCase().includes(needle))
    : visible;
  const pageSize = 20;
  const start = (input.page - 1) * pageSize;
  const pageRows = filtered.slice(start, start + pageSize);
  const ids = pageRows.map((row) => row.id);
  const list = idList(ids);
  const badgeMap = new Map<string, number>();
  const courseMap = new Map<string, number>();
  if (list) {
    const badges = await sql.query<{ user_id: string; n: number }>(`select user_id, count(*)::int as n from user_achievements where user_id in (${list}) group by user_id`);
    for (const badge of badges) badgeMap.set(badge.user_id, n(badge.n));
    const courses = await sql.query<{ user_id: string; n: number }>(
      `select user_id, count(*)::int as n from (
        select p.user_id, l.course_slug
        from lesson_progress p join lessons l on l.id = p.lesson_id
        where p.status = 'completed' and p.user_id in (${list})
        group by p.user_id, l.course_slug
        having count(*) = (select count(*) from lessons lx where lx.course_slug = l.course_slug) and count(*) > 0
      ) done group by user_id`,
    );
    for (const course of courses) courseMap.set(course.user_id, n(course.n));
  }
  const me = input.viewerId ? visible.find((row) => row.id === input.viewerId) : undefined;
  return {
    timezone: ACADEMY_TIMEZONE,
    label: bounds.label,
    note,
    movement: null as null,
    movementNote: "Position change is not shown. No earlier snapshot is stored, so movement is not invented.",
    live: "poll" as const,
    liveNote: "This board is loaded from the database. It is not a push stream. Refresh to see newer awards.",
    schools,
    podium: visible.slice(0, 3).map(shapeEntry),
    page: input.page,
    pageSize,
    total: filtered.length,
    capped: rows.length >= 500,
    me: me ? { rank: me.rank, xp: me.xp, username: me.username } : null,
    rows: pageRows.map((row) => ({
      ...shapeEntry(row),
      badges: badgeMap.get(row.id) ?? 0,
      courses: courseMap.get(row.id) ?? 0,
      streak: row.learning_streak,
    })),
  };
}

function shapeEntry(row: BoardRow) {
  return {
    rank: n(row.rank),
    username: row.username,
    displayName: row.display_name,
    avatarUrl: row.avatar_url,
    xp: n(row.xp),
  };
}

export async function activityFeed(viewerId: string | null, page: number) {
  const sql = await getSql();
  await ensureSeeded();
  const size = 15;
  const offset = (page - 1) * size;
  const events = await sql<{
    id: number;
    user_id: string;
    activity: string;
    title: string;
    description: string;
    course_slug: string | null;
    created_at: string;
    display_name: string;
    username: string;
    avatar_url: string;
  }>`select e.id, e.user_id, e.activity, e.title, e.description, e.course_slug, e.created_at::text as created_at,
      coalesce(nullif(p.display_name, ''), 'Student') as display_name, s.username, s.avatar_url
    from student_activity_events e
    join student_social_settings s on s.user_id = e.user_id
    join user_profiles p on p.user_id = e.user_id
    where e.hidden = false and s.profile_visibility = 'public' and s.show_activity = true
    order by e.id desc
    limit 80`;
  const blocked = await blockedSet(sql, viewerId);
  const visible = events.filter((event) => !blocked.has(event.user_id));
  const slice = visible.slice(offset, offset + size);
  const ids = intList(slice.map((event) => event.id));
  const comments = ids
    ? await sql.query<{ id: number; event_id: number; body: string; created_at: string; author: string; username: string }>(
        `select c.id, c.event_id, c.body, c.created_at::text as created_at, coalesce(nullif(p.display_name, ''), 'Student') as author, coalesce(s.username, '') as username
         from activity_comments c
         left join user_profiles p on p.user_id = c.user_id
         left join student_social_settings s on s.user_id = c.user_id
         where c.hidden = false and c.event_id in (${ids})
         order by c.id asc`,
      )
    : [];
  const reactions = ids
    ? await sql.query<{ event_id: number; kind: string; n: number }>(
        `select event_id, kind, count(*)::int as n from activity_reactions where event_id in (${ids}) group by event_id, kind`,
      )
    : [];
  const mine = viewerId && ids
    ? await sql.query<{ event_id: number; kind: string }>(`select event_id, kind from activity_reactions where user_id = $1 and event_id in (${ids})`, [viewerId])
    : [];
  return {
    page,
    total: visible.length,
    events: slice.map((event) => ({
      id: event.id,
      userId: event.user_id,
      activity: event.activity,
      title: event.title,
      description: event.description,
      courseSlug: event.course_slug,
      createdAt: event.created_at,
      displayName: event.display_name,
      username: event.username,
      avatarUrl: event.avatar_url,
      likes: n(reactions.find((item) => item.event_id === event.id && item.kind === "like")?.n),
      congratulations: n(reactions.find((item) => item.event_id === event.id && item.kind === "congratulate")?.n),
      liked: mine.some((item) => item.event_id === event.id && item.kind === "like"),
      congratulated: mine.some((item) => item.event_id === event.id && item.kind === "congratulate"),
      comments: comments.filter((comment) => comment.event_id === event.id).slice(0, 20),
    })),
  };
}

export async function reactToActivity(userId: string, eventId: number, kind: "like" | "congratulate") {
  const sql = await getSql();
  const events = await sql<{ id: number }>`select e.id from student_activity_events e
    join student_social_settings s on s.user_id = e.user_id
    where e.id = ${eventId} and e.hidden = false and s.profile_visibility = 'public' and s.show_activity = true`;
  if (!events[0]) return { ok: false as const, error: "That activity is not public." };
  const existing = await sql<{ kind: string }>`select kind from activity_reactions where event_id = ${eventId} and user_id = ${userId} and kind = ${kind}`;
  if (existing[0]) {
    await sql`delete from activity_reactions where event_id = ${eventId} and user_id = ${userId} and kind = ${kind}`;
  } else {
    await sql`insert into activity_reactions (event_id, user_id, kind) values (${eventId}, ${userId}, ${kind}) on conflict do nothing`;
  }
  return { ok: true as const };
}

export async function commentOnActivity(userId: string, eventId: number, body: string) {
  const sql = await getSql();
  const events = await sql`select e.id from student_activity_events e join student_social_settings s on s.user_id = e.user_id
    where e.id = ${eventId} and e.hidden = false and s.profile_visibility = 'public' and s.show_activity = true`;
  if (!events[0]) return { ok: false as const, error: "That activity is not public." };
  const recent = await sql<{ n: number }>`select count(*)::int as n from activity_comments where user_id = ${userId} and created_at > now() - interval '1 hour'`;
  if (n(recent[0]?.n) >= 12) return { ok: false as const, error: "Comment limit reached for this hour." };
  await sql`insert into activity_comments (event_id, user_id, body) values (${eventId}, ${userId}, ${body})`;
  return { ok: true as const };
}

export async function reportActivity(userId: string, eventId: number, reason: string) {
  const sql = await getSql();
  await sql`insert into activity_reports (event_id, user_id, reason) values (${eventId}, ${userId}, ${reason}) on conflict do nothing`;
  return { ok: true as const };
}

export async function reportProfile(userId: string, username: string, reason: string) {
  const sql = await getSql();
  const target = await sql<{ user_id: string }>`select user_id from student_social_settings where username = ${username}`;
  if (!target[0]) return { ok: false as const, error: "Profile not found." };
  if (target[0].user_id === userId) return { ok: false as const, error: "You cannot report yourself." };
  await sql`insert into profile_reports (target_user_id, user_id, reason) values (${target[0].user_id}, ${userId}, ${reason}) on conflict do nothing`;
  await audit(sql, userId, "profile.report", username, reason.slice(0, 120));
  return { ok: true as const };
}

const STARTERS = {
  python: `# Python is not executed. JavaScript in the other tab runs in QuickJS.\ndef approval_required(step):\n    return step in {"send", "pay", "delete"}\n\nprint(approval_required("send"))\n`,
  javascript: `// This runs in QuickJS when you press Run. It is not Node, and process is not defined.\nfunction approvalRequired(step) {\n  return ["send", "pay", "delete"].includes(step);\n}\nconsole.log(approvalRequired("send"));\n`,
} as const;

export async function sandboxDesk(userId: string) {
  const sql = await getSql();
  const snippets = await sql<{ id: number; title: string; language: string; course_slug: string; visibility: string; updated_at: string; versions: number }>`select id, title, language, course_slug, visibility, updated_at::text as updated_at, (select count(*)::int from code_snippet_versions v where v.snippet_id = code_snippets.id) as versions from code_snippets where user_id = ${userId} order by updated_at desc limit 40`;
  const jobs = await sql<{ id: number; language: string; status: string; detail: string; created_at: string }>`select id, language, status, detail, created_at::text as created_at from code_execution_jobs where user_id = ${userId} order by id desc limit 20`;
  const runs = await sql<{ id: number; provider: string; model: string; simulated: boolean; ok: boolean; latency_ms: number | null; error: string | null; created_at: string }>`select id, provider, model, simulated, ok, latency_ms, error, created_at::text as created_at from ai_playground_results where user_id = ${userId} order by id desc limit 12`;
  return {
    starters: STARTERS,
    snippets,
    jobs,
    runs,
    execution: "quickjs" as const,
    executionNote: "JavaScript runs in QuickJS for at most 1.5 seconds. Python is not bundled and is not executed. This is not Node, and it cannot read the network or files.",
    monaco: true,
    editorNote: "Monaco highlights Python and JavaScript. Only JavaScript is executed, inside QuickJS.",
  };
}

export async function saveSnippet(
  userId: string,
  input: { id?: number; title: string; description: string; language: "python" | "javascript"; source: string; courseSlug: string; tags: string; visibility: "private" | "unlisted" },
) {
  const sql = await getSql();
  if (input.id) {
    const current = await sql<{ source: string }>`select source from code_snippets where id = ${input.id} and user_id = ${userId}`;
    if (!current[0]) return { ok: false as const, error: "Snippet not found." };
    await sql`update code_snippets set title = ${input.title}, description = ${input.description}, language = ${input.language}, source = ${input.source}, course_slug = ${input.courseSlug}, tags = ${input.tags}, visibility = ${input.visibility}, updated_at = now() where id = ${input.id} and user_id = ${userId}`;
    if (current[0].source !== input.source) {
      await sql`insert into code_snippet_versions (snippet_id, source) values (${input.id}, ${input.source})`;
    }
    return { ok: true as const, id: input.id };
  }
  const created = await sql<{ id: number }>`insert into code_snippets (user_id, title, description, language, source, course_slug, tags, visibility) values (${userId}, ${input.title}, ${input.description}, ${input.language}, ${input.source}, ${input.courseSlug}, ${input.tags}, ${input.visibility}) returning id`;
  const id = created[0]?.id;
  if (!id) return { ok: false as const, error: "Could not save." };
  await sql`insert into code_snippet_versions (snippet_id, source) values (${id}, ${input.source})`;
  return { ok: true as const, id };
}

export async function readSnippet(userId: string, id: number) {
  const sql = await getSql();
  const rows = await sql<{ id: number; title: string; description: string; language: string; source: string; course_slug: string; tags: string; visibility: string }>`select id, title, description, language, source, course_slug, tags, visibility from code_snippets where id = ${id} and user_id = ${userId}`;
  return rows[0] ?? null;
}

export async function deleteSnippet(userId: string, id: number) {
  const sql = await getSql();
  await sql`delete from code_snippets where id = ${id} and user_id = ${userId}`;
  return { ok: true as const };
}

export async function duplicateSnippet(userId: string, id: number) {
  const current = await readSnippet(userId, id);
  if (!current) return { ok: false as const, error: "Snippet not found." };
  return saveSnippet(userId, {
    title: `${current.title} copy`.slice(0, 80),
    description: current.description,
    language: current.language === "python" ? "python" : "javascript",
    source: current.source,
    courseSlug: current.course_slug,
    tags: current.tags,
    visibility: "private",
  });
}

export async function requestExecution(userId: string, language: "python" | "javascript", source: string) {
  const sql = await getSql();
  const { ensureProduction, runCode } = await import("./tools.server");
  await ensureProduction(sql);
  const recent = await sql<{ n: number }>`select count(*)::int as n from code_execution_jobs where user_id = ${userId} and created_at > now() - interval '1 day'`;
  if (n(recent[0]?.n) >= 30) return { ok: false as const, error: "Daily sandbox request limit reached. No code was executed.", jobId: null, status: "blocked" as const, output: null, metrics: null, code: "rate_limited" as const, language, detail: "Daily limit." };
  const result = await runCode(language, source);
  const status = language === "python" ? "blocked" : result.ok ? "completed" : "failed";
  const detail = result.error ?? `Ran in QuickJS in ${result.ms} ms. This is not Node.`;
  const created = await sql<{ id: number }>`insert into code_execution_jobs (user_id, language, status, detail, source, output) values (${userId}, ${language}, ${status}, ${detail}, ${source}, ${result.output}) returning id`;
  await audit(sql, userId, language === "python" ? "sandbox.blocked" : "sandbox.run", String(created[0]?.id ?? ""), language);
  return {
    ok: result.ok,
    code: language === "python" ? "python_not_bundled" as const : result.ok ? "executed" as const : "sandbox_error" as const,
    jobId: created[0]?.id ?? null,
    status,
    language,
    detail,
    output: result.output,
    metrics: { ms: result.ms, runtime: result.runtime },
    error: result.error,
  };
}

export async function stopExecution(userId: string, jobId: number) {
  const sql = await getSql();
  const rows = await sql<{ status: string }>`select status from code_execution_jobs where id = ${jobId} and user_id = ${userId}`;
  if (!rows[0]) return { ok: false as const, error: "Job not found." };
  return { ok: false as const, code: "already_finished" as const, error: "That job already finished inside the request. There is no background worker to stop." };
}

export async function runPlayground(
  userId: string,
  input: { mode: "simulated" | "live"; provider: string; model: string; system: string; prompt: string },
) {
  const sql = await getSql();
  const started = Date.now();
  if (input.mode === "simulated") {
    const output = `SIMULATED — this is not a provider response.\n\nThe academy wrote this stand-in so you can practice reading a result panel. Your prompt was: ${input.prompt.slice(0, 240)}\n\nA real reply is returned only when you choose the live xAI path and the server has a key. No model was called.`;
    await sql`insert into ai_playground_results (user_id, provider, model, simulated, ok, latency_ms, output, error) values (${userId}, 'academy', 'simulated', true, true, ${Date.now() - started}, ${output}, null)`;
    return { ok: true as const, simulated: true as const, provider: "academy", model: "simulated", output, latencyMs: Date.now() - started, usage: null, cost: null };
  }
  const live = await callProvider(sql, userId, input.provider, input.model, input.system, input.prompt, "playground");
  await sql`insert into ai_playground_results (user_id, provider, model, simulated, ok, latency_ms, output, error, prompt_tokens, completion_tokens)
    values (${userId}, ${input.provider}, ${input.model}, false, ${live.ok}, ${live.latencyMs}, ${live.output}, ${live.error}, ${live.promptTokens}, ${live.completionTokens})`;
  if (!live.ok || !live.output) {
    return { ok: false as const, simulated: false as const, error: live.error ?? "The provider did not return a response. No substitute was stored.", code: live.status, latencyMs: live.latencyMs };
  }
  return {
    ok: true as const,
    simulated: false as const,
    provider: input.provider,
    model: input.model,
    output: live.output,
    latencyMs: live.latencyMs,
    usage: { promptTokens: live.promptTokens, completionTokens: live.completionTokens },
    cost: null,
    costNote: "Cost is not stored. A price is not invented when the provider omits one.",
  };
}

export async function battleBoard(userId: string) {
  const sql = await getSql();
  const mine = await sql<{ id: number; challenge_key: string; points: number; max_points: number; status: string; feedback: string; created_at: string }>`select id, challenge_key, points, max_points, status, feedback, created_at::text as created_at from prompt_battle_submissions where user_id = ${userId} order by id desc limit 20`;
  return { challenges: BATTLES, rubricVersion: RUBRIC_VERSION, mine, xpOnApproval: XP_POLICY.battle, note: "Structural checks are not a grade and do not award XP. XP is written only after an instructor approves the submission." };
}

export async function submitBattle(userId: string, challengeKey: string, prompt: string) {
  const challenge = BATTLES.find((item) => item.key === challengeKey);
  if (!challenge) return { ok: false as const, error: "Unknown battle." };
  const score = promptStructure(prompt);
  const feedback = `${score.checks.map((check) => `${check.ok ? "met" : "missing"}: ${check.label}`).join("; ")}. Rubric ${RUBRIC_VERSION}. This is a structural checklist, not model quality and not a final score.`;
  const sql = await getSql();
  const created = await sql<{ id: number }>`insert into prompt_battle_submissions (user_id, challenge_key, prompt, rubric_version, points, max_points, status, feedback)
    values (${userId}, ${challengeKey}, ${prompt}, ${RUBRIC_VERSION}, ${score.points}, ${score.max}, 'needs_review', ${feedback}) returning id`;
  await audit(sql, userId, "battle.submit", String(created[0]?.id ?? ""), challengeKey);
  return { ok: true as const, id: created[0]?.id ?? null, points: score.points, max: score.max, status: "needs_review" as const, feedback };
}

export async function gamificationAdmin(userId: string) {
  const sql = await staff(userId, "admin");
  const policy = await sql<{ activity: string; xp: number }>`select activity, xp from xp_policy order by activity`;
  const adjustments = await sql<{ id: number; user_id: string; xp: number; title: string; created_at: string }>`select id, user_id, xp, title, created_at::text as created_at from xp_transactions where activity = 'adjustment' order by id desc limit 20`;
  const activityReports = await sql<{ id: number; event_id: number; reason: string; created_at: string }>`select id, event_id, reason, created_at::text as created_at from activity_reports order by id desc limit 20`;
  const profileReports = await sql<{ id: number; target_user_id: string; reason: string; created_at: string }>`select id, target_user_id, reason, created_at::text as created_at from profile_reports order by id desc limit 20`;
  const battles = await sql<{ id: number; user_id: string; challenge_key: string; points: number; max_points: number; status: string; prompt: string }>`select id, user_id, challenge_key, points, max_points, status, prompt from prompt_battle_submissions where status = 'needs_review' order by id asc limit 20`;
  const jobs = await sql<{ n: number }>`select count(*)::int as n from code_execution_jobs where status = 'blocked'`;
  return {
    policy,
    adjustments,
    activityReports,
    profileReports,
    battles,
    blockedJobs: n(jobs[0]?.n),
    worker: "quickjs",
    realtime: "not_configured",
    defaults: XP_POLICY,
    achievements: ACHIEVEMENTS.map((item) => ({ key: item.key, xp: item.xp })),
  };
}

export async function setXpPolicy(userId: string, activity: string, xp: number) {
  if (!(activity in XP_POLICY)) return { ok: false as const, error: "That activity is not in the policy." };
  if (!Number.isInteger(xp) || xp < 0 || xp > 2000) return { ok: false as const, error: "XP must be an integer from 0 to 2000." };
  const sql = await staff(userId, "admin");
  await sql`insert into xp_policy (activity, xp) values (${activity}, ${xp}) on conflict (activity) do update set xp = ${xp}, updated_at = now()`;
  await audit(sql, userId, "xp.policy", activity, String(xp));
  return { ok: true as const };
}

export async function adjustXp(userId: string, targetId: string, amount: number, reason: string) {
  if (!Number.isInteger(amount) || amount === 0 || amount < -500 || amount > 500) {
    return { ok: false as const, error: "Adjustment must be a non-zero integer from -500 to 500." };
  }
  const sql = await staff(userId, "admin");
  const target = await sql<{ xp: number }>`select xp from user_profiles where user_id = ${targetId}`;
  if (!target[0]) return { ok: false as const, error: "That student has no profile." };
  if (n(target[0].xp) + amount < 0) return { ok: false as const, error: "That adjustment would make XP negative." };
  const key = `adjust:${crypto.randomUUID()}`;
  const awarded = await awardXp(sql, {
    userId: targetId,
    activity: "adjustment",
    idempotencyKey: key,
    title: reason,
    ref: userId,
    xp: amount,
    publish: false,
  });
  await audit(sql, userId, "xp.adjust", targetId, `${amount} ${reason}`);
  if (!awarded.awarded) return { ok: false as const, error: "The adjustment was not written." };
  return { ok: true as const, xp: awarded.xp };
}

export async function hideActivity(userId: string, eventId: number) {
  const sql = await staff(userId, "moderate");
  await sql`update student_activity_events set hidden = true where id = ${eventId}`;
  await audit(sql, userId, "activity.hide", String(eventId), "");
  return { ok: true as const };
}

export async function reviewBattle(userId: string, submissionId: number, approve: boolean) {
  const sql = await staff(userId, "review");
  const status = approve ? "approved" : "rejected";
  const rows = await sql<{ user_id: string; challenge_key: string }>`update prompt_battle_submissions set status = ${status} where id = ${submissionId} and status = 'needs_review' returning user_id, challenge_key`;
  if (approve && rows[0]) {
    const school = CHALLENGE_SCHOOL["business-prompt"] ?? "prompting";
    await awardXp(sql, {
      userId: rows[0].user_id,
      activity: "battle",
      idempotencyKey: `battle:${rows[0].user_id}:${submissionId}`,
      title: "Approved prompt battle",
      ref: String(submissionId),
      courseSlug: "prompt-engineering",
      schoolSlug: school,
      description: "Instructor approval. The structural checklist was not treated as the award.",
    });
  }
  await audit(sql, userId, "battle.review", String(submissionId), status);
  return { ok: true as const, status };
}

const STUDIO_PROVIDERS = new Set(["xai", "openai", "google", "anthropic", "deepseek", "mistral", "openrouter"]);
const PROVIDER_KEY: Record<string, string> = {
  xai: "XAI_API_KEY",
  openai: "OPENAI_API_KEY",
  google: "GEMINI_API_KEY",
  anthropic: "ANTHROPIC_API_KEY",
  deepseek: "DEEPSEEK_API_KEY",
  mistral: "MISTRAL_API_KEY",
};

type CompareSlot = { slot: number; provider: string; model: string; mode: "live" | "simulated" };

export async function runComparison(
  userId: string,
  input: { title: string; system: string; prompt: string; panels: CompareSlot[] },
) {
  const sql = await getSql();
  const used = n((await sql<{ n: number }>`select count(*)::int as n from ai_usage_logs where user_id = ${userId} and purpose = 'playground' and created_at > now() - interval '1 day'`)[0]?.n);
  let room = Math.max(0, 12 - used);
  const planned = input.panels.map((panel) => {
    if (panel.mode === "simulated") return "simulated" as const;
    if (!STUDIO_PROVIDERS.has(panel.provider)) return "not_configured" as const;
    if (panel.provider === "xai" && !XAI_CHAT.has(panel.model)) return "not_configured" as const;
    if (panel.provider !== "xai" && !panel.model.trim()) return "not_configured" as const;
    const keyName = PROVIDER_KEY[panel.provider];
    const hasKey = Boolean(keyName && (process.env[keyName] || (panel.provider === "google" && process.env.GOOGLE_API_KEY)));
    if (!hasKey) return "not_configured" as const;
    if (room <= 0) return "rate_limited" as const;
    room -= 1;
    return "call" as const;
  });
  const ran = await Promise.all(planned.map(async (plan, index) => {
    const panel = input.panels[index];
    if (!panel) return null;
    if (plan === "simulated") {
      return {
        ...panel,
        status: "simulated",
        output: `SIMULATED — this is not a response from ${panel.provider}.\n\nThe academy wrote this stand-in so the panel has something to read. No model was called. Prompt: ${input.prompt.slice(0, 240)}`,
        error: null as string | null,
        latencyMs: null as number | null,
        promptTokens: null as number | null,
        completionTokens: null as number | null,
      };
    }
    if (plan === "not_configured") {
      return { ...panel, status: "not_configured", output: null, error: "This provider is not configured. No response was generated.", latencyMs: null, promptTokens: null, completionTokens: null };
    }
    if (plan === "rate_limited") {
      return { ...panel, status: "rate_limited", output: null, error: "Daily playground limit reached. This panel was not sent.", latencyMs: null, promptTokens: null, completionTokens: null };
    }
    const live = await callProvider(sql, userId, panel.provider, panel.model, input.system, input.prompt, "playground");
    return { ...panel, status: live.status, output: live.output, error: live.error, latencyMs: live.latencyMs, promptTokens: live.promptTokens, completionTokens: live.completionTokens };
  }));
  const panels = ran.filter((panel) => panel !== null);
  const verdict = comparisonVerdict(panels.map((panel) => ({
    mode: panel.mode,
    ok: panel.status === "live_ok",
    provider: panel.provider,
    model: panel.model,
  })));
  const created = await sql<{ id: number }>`insert into comparison_sessions (user_id, title, system_instruction, prompt, verdict) values (${userId}, ${input.title || "Comparison"}, ${input.system}, ${input.prompt}, ${verdict.label}) returning id`;
  const sessionId = created[0]?.id ?? 0;
  const stored = [];
  for (const panel of panels) {
    const row = await sql<{ id: number }>`insert into comparison_panels (session_id, user_id, slot, provider, model, mode, status, output, error, latency_ms, prompt_tokens, completion_tokens, cost_note)
      values (${sessionId}, ${userId}, ${panel.slot}, ${panel.provider}, ${panel.model}, ${panel.mode}, ${panel.status}, ${panel.output}, ${panel.error}, ${panel.latencyMs}, ${panel.promptTokens}, ${panel.completionTokens}, ${"Cost is not stored. A price is not invented when the provider omits one."}) returning id`;
    stored.push({ ...panel, id: row[0]?.id ?? 0, costNote: "Cost is not stored. A price is not invented when the provider omits one." });
  }
  await audit(sql, userId, "studio.compare", String(sessionId), verdict.label);
  return { ok: true as const, sessionId, verdict, panels: stored };
}

export async function comparisonHistory(userId: string) {
  const sql = await getSql();
  const sessions = await sql<{ id: number; title: string; verdict: string; prompt: string; created_at: string }>`select id, title, verdict, prompt, created_at::text as created_at from comparison_sessions where user_id = ${userId} order by id desc limit 8`;
  if (!sessions.length) return [];
  const list = intList(sessions.map((session) => session.id));
  const panels = list
    ? await sql.query<{ id: number; session_id: number; slot: number; provider: string; model: string; mode: string; status: string; latency_ms: number | null; prompt_tokens: number | null; completion_tokens: number | null; output: string | null; error: string | null; manual_accuracy: number | null; manual_note: string }>(
      `select id, session_id, slot, provider, model, mode, status, latency_ms, prompt_tokens, completion_tokens, output, error, manual_accuracy, manual_note from comparison_panels where user_id = $1 and session_id in (${list}) order by slot`,
      [userId],
    )
    : [];
  return sessions.map((session) => ({ ...session, panels: panels.filter((panel) => panel.session_id === session.id) }));
}

export async function scoreComparisonPanel(
  userId: string,
  input: { panelId: number; accuracy: number; completeness: number; adherence: number; structure: number; note: string },
) {
  const sql = await getSql();
  const values = [input.accuracy, input.completeness, input.adherence, input.structure];
  if (values.some((value) => !Number.isInteger(value) || value < 1 || value > 5)) {
    return { ok: false as const, error: "Each manual score must be an integer from 1 to 5." };
  }
  const rows = await sql<{ id: number }>`update comparison_panels set manual_accuracy = ${input.accuracy}, manual_completeness = ${input.completeness}, manual_adherence = ${input.adherence}, manual_structure = ${input.structure}, manual_note = ${input.note} where id = ${input.panelId} and user_id = ${userId} returning id`;
  if (!rows[0]) return { ok: false as const, error: "Panel not found." };
  return { ok: true as const };
}

export async function reviewComparison(userId: string, sessionId: number) {
  const sql = await getSql();
  const panels = await sql<{ provider: string; model: string; output: string | null; status: string }>`select provider, model, output, status from comparison_panels where session_id = ${sessionId} and user_id = ${userId} and status = 'live_ok'`;
  if (!panels.length) return { ok: false as const, error: "There is no live provider response to review. Simulated text is not sent for scoring." };
  const packet = panels.map((panel) => `${panel.provider} ${panel.model}:\n${panel.output ?? ""}`).join("\n\n").slice(0, 6000);
  const live = await callProvider(sql, userId, "xai", "grok-4.5", "You are reviewing student-collected model outputs. This is an automated comment, not a grade and not objective truth. Do not invent prices or claim a winner as fact. Mention uncertainty.", `Review these live outputs. Comment on completeness, instruction following, and structure. Do not assign a fake numeric score.\n\n${packet}`, "playground");
  if (!live.ok || !live.output) return { ok: false as const, error: live.error ?? "The review call failed." };
  const text = `Automated review from grok-4.5. Not an objective score.\n\n${live.output}`;
  await sql`update comparison_sessions set review = ${text} where id = ${sessionId} and user_id = ${userId}`;
  return { ok: true as const, review: text, latencyMs: live.latencyMs };
}
