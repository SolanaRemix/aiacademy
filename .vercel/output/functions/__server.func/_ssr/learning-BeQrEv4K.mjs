//#region node_modules/.nitro/vite/services/ssr/assets/learning-BeQrEv4K.js
/** Pure learning rules. No database and no network. */
var JOURNEY = [
	{
		key: "start",
		label: "Start here",
		detail: "Open the next unfinished lesson on a course you enrolled in."
	},
	{
		key: "watch",
		label: "Watch",
		detail: "A video plays only when an administrator saved an https link."
	},
	{
		key: "learn",
		label: "Learn",
		detail: "Read the lesson and the objective already stored on it."
	},
	{
		key: "cards",
		label: "Flashcards",
		detail: "Flip the lesson's practice question. The answer stays on the server until you flip."
	},
	{
		key: "practice",
		label: "Practice",
		detail: "Submit the knowledge check. The server grades it."
	},
	{
		key: "exam",
		label: "Take the test",
		detail: "The course exam is separate from the lesson check."
	},
	{
		key: "pass",
		label: "Pass and unlock",
		detail: "A pass is the stored score. A certificate still needs its existing rules."
	}
];
function lessonMedia(url) {
	const trimmed = url.trim();
	if (!trimmed) return {
		state: "not_attached",
		href: ""
	};
	let parsed;
	try {
		parsed = new URL(trimmed);
	} catch {
		return {
			state: "rejected",
			href: ""
		};
	}
	if (parsed.protocol !== "https:") return {
		state: "rejected",
		href: ""
	};
	if (parsed.username || parsed.password) return {
		state: "rejected",
		href: ""
	};
	if (parsed.href.length > 400) return {
		state: "rejected",
		href: ""
	};
	return {
		state: "ready",
		href: parsed.href
	};
}
function reviewSchedule(previousDays, rating, now = /* @__PURE__ */ new Date()) {
	const intervalDays = rating === "again" ? 1 : Math.min(21, Math.max(1, Number.isInteger(previousDays) && previousDays > 0 ? previousDays : 0) * 2);
	return {
		intervalDays,
		nextReviewAt: new Date(now.getTime() + intervalDays * 864e5).toISOString()
	};
}
function cardAwardKey(userId, questionId) {
	return `card-know:${userId}:${questionId}`;
}
//#endregion
export { reviewSchedule as i, cardAwardKey as n, lessonMedia as r, JOURNEY as t };
