import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { Jt as lookupCertificate, n as Shell } from "./shell-CVybN67f.mjs";
import { c as Skeleton, o as PageHeader, r as Card, t as Badge } from "./ui-BnkscX1v.mjs";
import { a as Route$20 } from "./router-Bok4CN1E.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/verify._number-C5PkImV4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function VerifyPage({ number }) {
	const [data, setData] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		lookupCertificate({ data: number }).then(setData).catch(() => setData({ found: false }));
	}, [number]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		kicker: "Public verification",
		title: "Certificate check",
		lede: "This page confirms whether a number was issued by GODS AI Academy and has not been revoked."
	}), !data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : !data.found ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
		"No certificate matches ",
		number,
		"."
	] }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
			tone: data.authentic ? "ok" : "warn",
			children: data.authentic ? "Authentic" : data.status
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-3 text-2xl",
			children: data.title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "mt-4 space-y-2 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-faint",
					children: "Holder"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: data.holder })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-faint",
					children: "Number"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "tabular-nums",
					children: data.number
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-faint",
					children: "Issued"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: data.issuedAt })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-faint",
					children: "Level"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: data.level })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-faint",
					children: "Curriculum / assessment"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [
					data.curriculum,
					" / ",
					data.assessment
				] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-faint",
					children: "Issuer"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: data.issuer })] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-muted",
			children: data.notice
		})
	] })] });
}
var SplitComponent = function VerifyRoute() {
	const { number } = Route$20.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifyPage, { number });
};
//#endregion
export { SplitComponent as component };
