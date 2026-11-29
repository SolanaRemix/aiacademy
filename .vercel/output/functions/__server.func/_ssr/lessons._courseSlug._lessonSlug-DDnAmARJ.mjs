import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { hr as tutorAsk, lr as submitLessonCheck, mt as getLesson, n as Shell } from "./shell-BNoT7QNI.mjs";
import { c as Skeleton, i as Empty, n as Button, o as PageHeader, r as Card, s as Prose } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-DMFyHraX.mjs";
import { n as Route } from "./router-DbH2N-9k.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lessons._courseSlug._lessonSlug-DDnAmARJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LessonPage({ courseSlug, lessonSlug }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonBody, {
		courseSlug,
		lessonSlug
	}) });
}
function LessonBody({ courseSlug, lessonSlug }) {
	const [data, setData] = (0, import_react.useState)(void 0);
	const [error, setError] = (0, import_react.useState)(null);
	const [choice, setChoice] = (0, import_react.useState)(null);
	const [result, setResult] = (0, import_react.useState)(null);
	const [question, setQuestion] = (0, import_react.useState)("");
	const [tutor, setTutor] = (0, import_react.useState)(null);
	const [tutorError, setTutorError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setResult(null);
		setChoice(null);
		getLesson({ data: {
			course: courseSlug,
			lesson: lessonSlug
		} }).then(setData).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load."));
	}, [courseSlug, lessonSlug]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "Lesson not found",
			body: "This lesson is not in a published course."
		}) : null,
		data && !data.allowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "Plan required",
			body: `${data.course.title} is on the ${data.course.tier} plan. Request it in Settings. A card is not charged on that click.`
		}) : null,
		data && data.allowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/courses/$slug",
					params: { slug: courseSlug },
					className: "text-primary",
					children: data.course.title
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: data.lesson.title,
				lede: data.lesson.objectives
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Prose, { text: data.lesson.body }) }),
			data.question ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: "Knowledge check"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm",
						children: data.question.prompt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 space-y-2",
						children: data.question.choices.map((option, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex min-h-11 items-start gap-3 rounded-md bg-elev px-3 py-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "radio",
								name: "check",
								className: "mt-1",
								checked: choice === index,
								onChange: () => setChoice(index)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: option })]
						}, option))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-4",
						disabled: choice === null || busy,
						onClick: () => {
							if (choice === null) return;
							setBusy(true);
							submitLessonCheck({ data: {
								lessonId: data.lesson.id,
								choice
							} }).then((response) => {
								if (!response.ok) setError(response.error);
								else setResult({
									correct: response.correct,
									explanation: response.explanation
								});
							}).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not grade.")).finally(() => setBusy(false));
						},
						children: "Submit check"
					}),
					result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: `mt-3 text-sm ${result.correct ? "text-ok" : "text-warn"}`,
						children: [
							result.correct ? "Correct. Lesson marked complete." : "Not yet. You can try again.",
							" ",
							result.explanation
						]
					}) : null,
					data.completed && !result ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-ok",
						children: "You already completed this lesson."
					}) : null
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: "Tutor"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Asks grok-4.5 with this lesson as context. It will not run during an open examination."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: question,
						onChange: (event) => setQuestion(event.target.value),
						className: "mt-3 min-h-24 w-full rounded-md border border-line bg-elev p-3 text-sm",
						placeholder: "Ask about this lesson"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-3",
						disabled: question.trim().length < 3 || busy,
						onClick: () => {
							setBusy(true);
							setTutor(null);
							setTutorError(null);
							tutorAsk({ data: {
								courseSlug,
								lessonSlug,
								question
							} }).then((response) => {
								if (!response.ok) setTutorError(response.error);
								else setTutor(`${response.grounding}\n\n${response.text}`);
							}).catch((reason) => setTutorError(reason instanceof Error ? reason.message : "Tutor failed.")).finally(() => setBusy(false));
						},
						children: "Ask the tutor"
					}),
					tutorError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-warn",
						children: tutorError
					}) : null,
					tutor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm whitespace-pre-wrap leading-relaxed",
						children: tutor
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex justify-between gap-3 text-sm",
				children: [data.previous ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/lessons/$courseSlug/$lessonSlug",
					params: {
						courseSlug,
						lessonSlug: data.previous.slug
					},
					className: "text-primary",
					children: "Previous"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), data.next ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/lessons/$courseSlug/$lessonSlug",
					params: {
						courseSlug,
						lessonSlug: data.next.slug
					},
					className: "text-primary",
					children: "Next lesson"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/exams/$slug",
					params: { slug: courseSlug },
					className: "text-primary",
					children: "Go to exam"
				})]
			})
		] }) : null
	] });
}
var SplitComponent = function LessonRoute() {
	const { courseSlug, lessonSlug } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonPage, {
		courseSlug,
		lessonSlug
	});
};
//#endregion
export { SplitComponent as component };
