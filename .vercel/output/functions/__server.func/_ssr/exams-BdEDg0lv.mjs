import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { P as finishExam, Xt as openExam, n as Shell, ot as getExams } from "./shell-Bqys7W9v.mjs";
import { c as Skeleton, i as Empty, n as Button, o as PageHeader, r as Card } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-BK20tt53.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/exams-BdEDg0lv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ExamsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {}) });
}
function List() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getExams().then(setRows).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Assessment",
			title: "Exams and challenges",
			lede: "Five submitted attempts per exam. Explanations appear after you submit. Practical challenges live in the studio."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!rows && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-2",
			children: (rows ?? []).map((exam) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/exams/$slug",
				params: { slug: exam.course_slug },
				className: "glass flex flex-col gap-1 rounded-lg px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exam.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-sm text-muted",
					children: [
						exam.attempts,
						"/5 · best ",
						exam.best ?? "—",
						" · pass ",
						exam.pass_percent,
						"%"
					]
				})]
			}) }, exam.course_slug))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/studio",
				className: "text-primary",
				children: "Open practice challenges"
			})
		})
	] });
}
function ExamPage({ slug }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, { slug }) });
}
function Body({ slug }) {
	const [paper, setPaper] = (0, import_react.useState)(null);
	const [answers, setAnswers] = (0, import_react.useState)([]);
	const [result, setResult] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Examination",
			lede: "The timer is enforced on the server with a short grace period. Leaving the page does not reveal the key."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-danger",
			children: error
		}) : null,
		!paper && !result ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			disabled: busy,
			onClick: () => {
				setBusy(true);
				openExam({ data: slug }).then((response) => {
					if (!response.ok) setError(response.error);
					else {
						setPaper(response);
						setAnswers(response.questions.map(() => -1));
					}
				}).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not open.")).finally(() => setBusy(false));
			},
			children: "Start attempt"
		}) : null,
		paper && !result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-4",
			onSubmit: (event) => {
				event.preventDefault();
				if (answers.some((value) => value < 0) || !paper.attemptId) {
					setError("Answer every question.");
					return;
				}
				setBusy(true);
				finishExam({ data: {
					attemptId: paper.attemptId,
					answers
				} }).then((response) => {
					if (!response.ok) setError(response.error);
					else setResult(response);
				}).finally(() => setBusy(false));
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						paper.minutes,
						" minutes · pass ",
						paper.passPercent,
						"%"
					]
				}),
				paper.questions.map((question, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: question.prompt
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 space-y-2",
					children: question.choices.map((choice, choiceIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-h-11 items-start gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: `q-${question.id}`,
							className: "mt-1",
							checked: answers[index] === choiceIndex,
							onChange: () => setAnswers((current) => current.map((value, item) => item === index ? choiceIndex : value))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: choice })]
					}, choice))
				})] }, question.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: busy,
					children: "Submit examination"
				})
			]
		}) : null,
		result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-xl",
				children: [
					result.passed ? "Passed" : "Not passed",
					" · ",
					result.percent,
					"%"
				]
			}),
			result.late ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-warn",
				children: "Submitted after the time limit, so it cannot pass."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3 text-sm",
				children: result.review.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					item.correct ? "Correct" : "Incorrect",
					" · ",
					item.prompt
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted",
					children: item.explanation
				})] }, item.prompt))
			})
		] }) : null,
		!paper && !result && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "Ready when you are",
				body: "Start an attempt when you have a quiet block of time."
			})
		}) : null
	] });
}
//#endregion
export { ExamsPage as n, ExamPage as t };
