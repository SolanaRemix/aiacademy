import { H as usernameOk, U as utcDay, V as usernameFrom, k as nextStreak, m as XP_POLICY, s as QUALIFYING_ACTIVITIES, u as STREAK_MILESTONES } from "./rules-BOl-910C.mjs";
import { r as getSql } from "./db-CBYGcmj9.mjs";
import { p as audit } from "./seed.server-Ch5-JLbF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/xp.server-pRIHMNn7.js
function n(value) {
	return typeof value === "number" ? value : Number(value ?? 0);
}
async function ensureSocial(sql, userId, displayName) {
	const existing = await sql`select username from student_social_settings where user_id = ${userId}`;
	if (existing[0]) return existing[0].username;
	for (let attempt = 0; attempt < 8; attempt += 1) {
		const username = usernameFrom(displayName || "student", `${userId}${attempt}`);
		if (!usernameOk(username)) continue;
		if ((await sql`select user_id from student_social_settings where username = ${username}`)[0]) continue;
		await sql`insert into student_social_settings (user_id, username) values (${userId}, ${username}) on conflict (user_id) do nothing`;
		const saved = await sql`select username from student_social_settings where user_id = ${userId}`;
		if (saved[0]) return saved[0].username;
	}
	throw new Error("Could not assign a username.");
}
async function amountFor(sql, activity, override) {
	if (typeof override === "number") return override;
	const rows = await sql`select xp from xp_policy where activity = ${activity}`;
	if (rows[0]) return n(rows[0].xp);
	const fallback = XP_POLICY[activity];
	if (typeof fallback === "number") return fallback;
	throw new Error("Unknown XP activity.");
}
async function publishActivity(sql, userId, activity, title, ref, courseSlug, schoolSlug, description) {
	const row = (await sql`select profile_visibility, show_activity from student_social_settings where user_id = ${userId}`)[0];
	if (!row || row.profile_visibility !== "public" || row.show_activity === false) return;
	await sql`insert into student_activity_events (user_id, activity, title, ref, description, course_slug, school_slug)
    values (${userId}, ${activity}, ${title}, ${ref}, ${description}, ${courseSlug}, ${schoolSlug})`;
}
async function awardXp(sql, input) {
	const profile = await sql`select display_name from user_profiles where user_id = ${input.userId}`;
	if (!profile[0]) return {
		awarded: false,
		xp: 0
	};
	await ensureSocial(sql, input.userId, profile[0].display_name);
	const xp = await amountFor(sql, input.activity, input.xp);
	if (!Number.isInteger(xp) || xp === 0) return {
		awarded: false,
		xp: 0
	};
	const verification = input.activity === "adjustment" ? "admin_adjustment" : "verified";
	if (!(await sql`insert into xp_transactions
    (user_id, idempotency_key, activity, xp, school_slug, course_slug, ref, title, verification)
    values (${input.userId}, ${input.idempotencyKey}, ${input.activity}, ${xp}, ${input.schoolSlug ?? null}, ${input.courseSlug ?? null}, ${input.ref ?? ""}, ${input.title}, ${verification})
    on conflict (idempotency_key) do nothing
    returning id`)[0]) return {
		awarded: false,
		xp: 0
	};
	await sql`update user_profiles set xp = greatest(0, xp + ${xp}), updated_at = now() where user_id = ${input.userId}`;
	await audit(sql, input.userId, "xp.award", input.idempotencyKey, `${input.activity} ${xp}`);
	if (input.publish !== false && input.activity !== "adjustment") await publishActivity(sql, input.userId, input.activity, input.title, input.ref ?? "", input.courseSlug ?? null, input.schoolSlug ?? null, input.description ?? "");
	if (QUALIFYING_ACTIVITIES.has(input.activity)) {
		const today = utcDay();
		const current = (await sql`select learning_streak, longest_streak, learning_last_day::text as learning_last_day from student_social_settings where user_id = ${input.userId}`)[0];
		const previousDay = current?.learning_last_day ?? null;
		if (previousDay !== today) {
			const next = nextStreak(previousDay, n(current?.learning_streak), today);
			await sql`update student_social_settings set learning_streak = ${next}, longest_streak = ${Math.max(next, n(current?.longest_streak))}, learning_last_day = ${today}, updated_at = now() where user_id = ${input.userId}`;
			if (STREAK_MILESTONES.includes(next)) await publishActivity(sql, input.userId, "streak", `${next}-day learning streak`, String(next), null, null, "Qualifying work on consecutive UTC days. Visit days are not counted.");
		}
	}
	return {
		awarded: true,
		xp
	};
}
async function awardCourseIfComplete(sql, userId, courseSlug) {
	const row = (await sql`select c.title, c.school_slug,
      (select count(*)::int from lessons l where l.course_slug = c.slug) as lessons,
      (select count(*)::int from lessons l join lesson_progress p on p.lesson_id = l.id and p.user_id = ${userId} and p.status = 'completed' where l.course_slug = c.slug) as done
    from courses c where c.slug = ${courseSlug}`)[0];
	if (!row || n(row.lessons) === 0 || n(row.done) !== n(row.lessons)) return { awarded: false };
	return awardXp(sql, {
		userId,
		activity: "course",
		idempotencyKey: `course:${userId}:${courseSlug}`,
		title: `Completed ${row.title}`,
		ref: courseSlug,
		courseSlug,
		schoolSlug: row.school_slug,
		description: "Every lesson in the course has a completed knowledge check."
	});
}
async function xpHistory(sql, userId) {
	return sql`select id, activity, xp, title, verification, school_slug, course_slug, created_at::text as created_at
    from xp_transactions where user_id = ${userId} order by id desc limit 30`;
}
async function learningDays(sql, userId) {
	return sql`select created_at::date::text as day, sum(xp)::int as xp
    from xp_transactions
    where user_id = ${userId} and activity in ('lesson', 'knowledge_check', 'challenge', 'project')
    group by created_at::date
    order by created_at::date desc
    limit 42`;
}
async function socialRow(userId) {
	const sql = await getSql();
	return {
		sql,
		social: (await sql`select username, country, specialization, avatar_url, profile_visibility, show_badges, show_certificates, show_projects, show_activity, show_leaderboard, learning_streak, longest_streak, learning_last_day::text as learning_last_day
    from student_social_settings where user_id = ${userId}`)[0] ?? null
	};
}
//#endregion
export { socialRow as a, learningDays as i, awardXp as n, xpHistory as o, ensureSocial as r, awardCourseIfComplete as t };
