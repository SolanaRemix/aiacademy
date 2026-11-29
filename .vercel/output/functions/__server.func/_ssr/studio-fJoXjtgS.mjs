import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Nt as getStudio, Z as getChallenge, an as publishWork, n as Shell, rr as sendChallenge } from "./shell-Bqys7W9v.mjs";
import { c as Skeleton, i as Empty, n as Button, o as PageHeader, r as Card, t as Badge } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-BK20tt53.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/studio-fJoXjtgS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StudioPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {}) });
}
function List() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getStudio().then(setRows).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Practice",
			title: "AI practice studio",
			lede: "Submit work. Automated checks look for required substance. They are not a human grade of originality. Instructors can approve submissions that miss the phrase check."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!rows && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3",
			children: (rows ?? []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/studio/$slug",
				params: { slug: row.slug },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "hover:shadow-lift",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: row.tier }),
								row.passed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "ok",
									children: "Passed"
								}) : null,
								!row.allowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "warn",
									children: "Plan locked"
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-lg",
							children: row.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: row.summary
						})
					]
				})
			}, row.slug))
		})
	] });
}
function ChallengePage({ slug }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, { slug }) });
}
function Body({ slug }) {
	const [data, setData] = (0, import_react.useState)(void 0);
	const [body, setBody] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	function reload() {
		return getChallenge({ data: slug }).then(setData);
	}
	(0, import_react.useEffect)(() => {
		reload().catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load."));
	}, [slug]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "Challenge not found",
			body: "That practical is not in the studio."
		}) : null,
		data && !data.allowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "Plan required",
			body: `This practical is on the ${data.challenge.tier} plan.`
		}) : null,
		data && data.allowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: data.challenge.title,
				lede: data.challenge.summary
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Instructions"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed",
					children: data.challenge.instructions
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-lg",
					children: "Deliverable"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: data.challenge.deliverable
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-lg",
					children: "Rubric"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: data.challenge.rubric
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: body,
						onChange: (event) => setBody(event.target.value),
						className: "min-h-40 w-full rounded-md border border-line bg-elev p-3 text-sm",
						placeholder: "Your submission"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-3",
						disabled: body.trim().length < 20,
						onClick: () => sendChallenge({ data: {
							slug,
							body
						} }).then((result) => {
							setMessage(result.ok ? `${result.status}: ${result.feedback}` : result.error);
							return reload();
						}),
						children: "Submit"
					}),
					message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm",
						children: message
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-2",
				children: data.submissions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "glass rounded-lg p-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						item.status,
						" · ",
						item.feedback
					] }), item.status === "auto_pass" || item.status === "approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-2 text-primary",
						onClick: () => publishWork({ data: {
							id: item.id,
							published: !item.published
						} }).then(() => reload()),
						children: item.published ? "Unpublish from showcase" : "Publish to showcase"
					}) : null]
				}, item.id))
			})
		] }) : null
	] });
}
//#endregion
export { StudioPage as n, ChallengePage as t };
