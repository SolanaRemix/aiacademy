import { T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-BnkscX1v.js
var import_jsx_runtime = require_jsx_runtime();
function Button({ variant = "primary", className = "", ...props }) {
	const styles = {
		primary: "btn-neon bg-primary text-primary-fg hover:brightness-110",
		ghost: "glass text-fg hover:shadow-lift",
		quiet: "bg-transparent text-fg hover:bg-surface-2",
		danger: "tone-red bg-danger text-danger-fg hover:brightness-110"
	}[variant];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition duration-200 disabled:opacity-50 ${styles} ${className}`,
		...props
	});
}
function Card({ children, className = "", glow = false, tone }) {
	const toneClass = tone ? `tone-${tone}` : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: `glass rounded-lg p-4 ${glow ? "sheen-border glow-ring" : ""} ${toneClass} ${className}`,
		children
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block space-y-1.5 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted",
			children: label
		}), children]
	});
}
var inputClass = "min-h-11 w-full rounded-lg border border-line bg-elev/80 px-3 text-fg shadow-card outline-none backdrop-blur-md placeholder:text-faint focus:border-primary focus:shadow-lift";
function Badge({ children, tone = "neutral" }) {
	const styles = {
		neutral: "bg-surface-2 text-muted",
		ok: "badge-ok",
		warn: "badge-warn",
		danger: "badge-danger",
		accent: "badge-accent"
	}[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${styles}`,
		children
	});
}
function Empty({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-lg text-fg",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-2 text-sm text-muted",
		children: body
	})] });
}
function Skeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 animate-pulse rounded-lg bg-surface-2" });
}
function PageHeader({ kicker, title, lede }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mb-6 max-w-3xl",
		children: [
			kicker ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-[0.22em] text-primary uppercase",
				children: kicker
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 text-3xl text-fg md:text-4xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "title-flash mt-3" }),
			lede ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-base leading-relaxed text-muted",
				children: lede
			}) : null
		]
	});
}
function Prose({ text }) {
	const blocks = text.split(/\n\n+/);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "lesson-body space-y-4 text-base leading-relaxed text-fg",
		children: blocks.map((block, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: block }, index))
	});
}
//#endregion
export { Field as a, Skeleton as c, Empty as i, inputClass as l, Button as n, PageHeader as o, Card as r, Prose as s, Badge as t };
