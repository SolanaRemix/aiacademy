import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, _ as Outlet, b as createRootRoute, f as Scripts, g as createRouter, p as HeadContent, v as lazyRouteComponent, w as useRouter, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as __exportAll } from "./ssr.mjs";
import { L as string, N as number, P as object, R as union, j as literal } from "../_libs/@better-auth/core+[...].mjs";
import { n as auth } from "./server-C28GtUA6.mjs";
import { i as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as receiveWebhook } from "./visual.server-DwYeh-ZI.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CXbyBnJh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-BamCPgYx.css";
var APP_NAME = "GODS AI Academy";
var Route$62 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, viewport-fit=cover"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Learn AI. Master AI. Build the future."
			},
			{
				name: "theme-color",
				content: "#04060e"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Syne:wght@600;700&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: "try{var t=localStorage.getItem('gaa-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}" } }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, { theme: "system" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$59 = () => import("./routes-ByW6QUw7.mjs");
var Route$61 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$59, "component") });
var $$splitComponentImporter$58 = () => import("./academy-YR13oN9E.mjs");
var Route$60 = createFileRoute("/academy")({ component: lazyRouteComponent($$splitComponentImporter$58, "component") });
var $$splitComponentImporter$57 = () => import("./achievements-DU9FyTZf.mjs");
var Route$59 = createFileRoute("/achievements")({ component: lazyRouteComponent($$splitComponentImporter$57, "component") });
var $$splitComponentImporter$56 = () => import("./admin-rRckGftk.mjs");
var Route$58 = createFileRoute("/admin")({ component: lazyRouteComponent($$splitComponentImporter$56, "component") });
var $$splitComponentImporter$55 = () => import("./battle-DA5tG88V.mjs");
var Route$57 = createFileRoute("/battle")({ component: lazyRouteComponent($$splitComponentImporter$55, "component") });
var $$splitComponentImporter$54 = () => import("./certificates-qapq01yJ.mjs");
var Route$56 = createFileRoute("/certificates")({ component: lazyRouteComponent($$splitComponentImporter$54, "component") });
var $$splitComponentImporter$53 = () => import("./community-CNIsWhCk.mjs");
var Route$55 = createFileRoute("/community")({ component: lazyRouteComponent($$splitComponentImporter$53, "component") });
var $$splitComponentImporter$52 = () => import("./exams-DrD7ptm_.mjs");
var Route$54 = createFileRoute("/exams")({ component: lazyRouteComponent($$splitComponentImporter$52, "component") });
var $$splitComponentImporter$51 = () => import("./lab-CFnzZWl-.mjs");
var Route$53 = createFileRoute("/lab")({ component: lazyRouteComponent($$splitComponentImporter$51, "component") });
var $$splitComponentImporter$50 = () => import("./leaderboard-CnaVQTxE.mjs");
var Route$52 = createFileRoute("/leaderboard")({ component: lazyRouteComponent($$splitComponentImporter$50, "component") });
var $$splitComponentImporter$49 = () => import("./learn-BrbcBRPs.mjs");
var Route$51 = createFileRoute("/learn")({ component: lazyRouteComponent($$splitComponentImporter$49, "component") });
var $$splitComponentImporter$48 = () => import("./login-BHNpxo5z.mjs");
var Route$50 = createFileRoute("/login")({ component: lazyRouteComponent($$splitComponentImporter$48, "component") });
var $$splitComponentImporter$47 = () => import("./models-D-rt0Td9.mjs");
var Route$49 = createFileRoute("/models")({ component: lazyRouteComponent($$splitComponentImporter$47, "component") });
var $$splitComponentImporter$46 = () => import("./news-ChyDe4eB.mjs");
var Route$48 = createFileRoute("/news")({ component: lazyRouteComponent($$splitComponentImporter$46, "component") });
var $$splitComponentImporter$45 = () => import("./profile-BGqcIOyQ.mjs");
var Route$47 = createFileRoute("/profile")({ component: lazyRouteComponent($$splitComponentImporter$45, "component") });
var $$splitComponentImporter$44 = () => import("./projects-BWDrolEm.mjs");
var Route$46 = createFileRoute("/projects")({ component: lazyRouteComponent($$splitComponentImporter$44, "component") });
var $$splitComponentImporter$43 = () => import("./sandbox-DaMRs0wZ.mjs");
var Route$45 = createFileRoute("/sandbox")({ component: lazyRouteComponent($$splitComponentImporter$43, "component") });
var $$splitComponentImporter$42 = () => import("./settings-k552qils.mjs");
var Route$44 = createFileRoute("/settings")({ component: lazyRouteComponent($$splitComponentImporter$42, "component") });
var $$splitComponentImporter$41 = () => import("./studio-DXiWF76P.mjs");
var Route$43 = createFileRoute("/studio")({ component: lazyRouteComponent($$splitComponentImporter$41, "component") });
var $$splitComponentImporter$40 = () => import("./universities-Dik0Lyuv.mjs");
var Route$42 = createFileRoute("/universities")({ component: lazyRouteComponent($$splitComponentImporter$40, "component") });
var $$splitComponentImporter$39 = () => import("./ai-agents-CuTs76oR.mjs");
var Route$41 = createFileRoute("/academy/ai-agents")({ component: lazyRouteComponent($$splitComponentImporter$39, "component") });
var $$splitComponentImporter$38 = () => import("./custom-models-B43OiARz.mjs");
var Route$40 = createFileRoute("/academy/custom-models")({ component: lazyRouteComponent($$splitComponentImporter$38, "component") });
var $$splitComponentImporter$37 = () => import("./saas-factory-_4FUvfVK.mjs");
var Route$39 = createFileRoute("/academy/saas-factory")({ component: lazyRouteComponent($$splitComponentImporter$37, "component") });
var $$splitComponentImporter$36 = () => import("./admin.index-Bf3UJ7FE.mjs");
var Route$38 = createFileRoute("/admin/")({ component: lazyRouteComponent($$splitComponentImporter$36, "component") });
var $$splitComponentImporter$35 = () => import("./admin.audit-DkR-Q81R.mjs");
var Route$37 = createFileRoute("/admin/audit")({ component: lazyRouteComponent($$splitComponentImporter$35, "component") });
var $$splitComponentImporter$34 = () => import("./admin.certificates-DA0u8eP6.mjs");
var Route$36 = createFileRoute("/admin/certificates")({ component: lazyRouteComponent($$splitComponentImporter$34, "component") });
var $$splitComponentImporter$33 = () => import("./admin.courses-6Op0xuRP.mjs");
var Route$35 = createFileRoute("/admin/courses")({ component: lazyRouteComponent($$splitComponentImporter$33, "component") });
var $$splitComponentImporter$32 = () => import("./admin.engineering-ySfy_tOi.mjs");
var Route$34 = createFileRoute("/admin/engineering")({ component: lazyRouteComponent($$splitComponentImporter$32, "component") });
var $$splitComponentImporter$31 = () => import("./admin.reviews-C9q1D7v1.mjs");
var Route$33 = createFileRoute("/admin/reviews")({ component: lazyRouteComponent($$splitComponentImporter$31, "component") });
var $$splitComponentImporter$30 = () => import("./admin.updates-CWptYZ-A.mjs");
var Route$32 = createFileRoute("/admin/updates")({ component: lazyRouteComponent($$splitComponentImporter$30, "component") });
var $$splitComponentImporter$29 = () => import("./admin.users-CCgD-_J7.mjs");
var Route$31 = createFileRoute("/admin/users")({ component: lazyRouteComponent($$splitComponentImporter$29, "component") });
var $$splitComponentImporter$28 = () => import("./admin.xp-B6s4frX4.mjs");
var Route$30 = createFileRoute("/admin/xp")({ component: lazyRouteComponent($$splitComponentImporter$28, "component") });
var $$splitComponentImporter$27 = () => import("./courses._slug-Blx2jkxr.mjs");
var Route$29 = createFileRoute("/courses/$slug")({ component: lazyRouteComponent($$splitComponentImporter$27, "component") });
var $$splitComponentImporter$26 = () => import("./exams.index-BdehQU3g.mjs");
var Route$28 = createFileRoute("/exams/")({ component: lazyRouteComponent($$splitComponentImporter$26, "component") });
var $$splitComponentImporter$25 = () => import("./exams._slug-CrME5sAP.mjs");
var Route$27 = createFileRoute("/exams/$slug")({ component: lazyRouteComponent($$splitComponentImporter$25, "component") });
var $$splitComponentImporter$24 = () => import("./profile.index-D_iGRzCD.mjs");
var Route$26 = createFileRoute("/profile/")({ component: lazyRouteComponent($$splitComponentImporter$24, "component") });
var $$splitComponentImporter$23 = () => import("./profile._username-DGzK1ZHs.mjs");
var Route$25 = createFileRoute("/profile/$username")({ component: lazyRouteComponent($$splitComponentImporter$23, "component") });
var $$splitComponentImporter$22 = () => import("./studio.index-DC9JJztP.mjs");
var Route$24 = createFileRoute("/studio/")({ component: lazyRouteComponent($$splitComponentImporter$22, "component") });
var $$splitComponentImporter$21 = () => import("./studio._slug-B08pU8uH.mjs");
var Route$23 = createFileRoute("/studio/$slug")({ component: lazyRouteComponent($$splitComponentImporter$21, "component") });
var $$splitComponentImporter$20 = () => import("./universities.index-nBGhOBZ6.mjs");
var Route$22 = createFileRoute("/universities/")({ component: lazyRouteComponent($$splitComponentImporter$20, "component") });
var $$splitComponentImporter$19 = () => import("./universities._slug-8B4Jcy1c.mjs");
var Route$21 = createFileRoute("/universities/$slug")({ component: lazyRouteComponent($$splitComponentImporter$19, "component") });
var $$splitComponentImporter$18 = () => import("./verify._number-CK4BouaG.mjs");
var Route$20 = createFileRoute("/verify/$number")({ component: lazyRouteComponent($$splitComponentImporter$18, "component") });
var $$splitComponentImporter$17 = () => import("./ai-agents-D3NXsSec.mjs");
var Route$19 = createFileRoute("/academy/ai-agents/")({ component: lazyRouteComponent($$splitComponentImporter$17, "component") });
var $$splitComponentImporter$16 = () => import("./agent-builder-4F_5ntdf.mjs");
var Route$18 = createFileRoute("/academy/ai-agents/agent-builder")({ component: lazyRouteComponent($$splitComponentImporter$16, "component") });
var $$splitComponentImporter$15 = () => import("./classroom-CjvKumdq.mjs");
var Route$17 = createFileRoute("/academy/ai-agents/classroom")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var $$splitComponentImporter$14 = () => import("./curriculum-NORzC2gc.mjs");
var Route$16 = createFileRoute("/academy/ai-agents/curriculum")({ component: lazyRouteComponent($$splitComponentImporter$14, "component") });
var $$splitComponentImporter$13 = () => import("./deployment-lab-CgvgaLj6.mjs");
var Route$15 = createFileRoute("/academy/ai-agents/deployment-lab")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./knowledge-studio-CMhov1MC.mjs");
var Route$14 = createFileRoute("/academy/ai-agents/knowledge-studio")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./marketplace-C8qesiQi.mjs");
var Route$13 = createFileRoute("/academy/ai-agents/marketplace")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./model-engineering-C1xT5dBn.mjs");
var Route$12 = createFileRoute("/academy/ai-agents/model-engineering")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./model-playground-CGBV8om5.mjs");
var Route$11 = createFileRoute("/academy/ai-agents/model-playground")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./projects-BeHUGloM.mjs");
var Route$10 = createFileRoute("/academy/ai-agents/projects")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./visual-D1Rstata.mjs");
var Route$9 = createFileRoute("/academy/ai-agents/visual")({
	validateSearch: (search) => ({ flow: Number(search.flow) || 0 }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./workflows-Bg9H8vvz.mjs");
var Route$8 = createFileRoute("/academy/ai-agents/workflows")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./custom-models-DL2t4P1Q.mjs");
var Route$7 = createFileRoute("/academy/custom-models/")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./studio-B1Rllw-n.mjs");
var Route$6 = createFileRoute("/academy/custom-models/studio")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./saas-factory-DFuYDL6O.mjs");
var Route$5 = createFileRoute("/academy/saas-factory/")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./studio-CSFix1YM.mjs");
var Route$4 = createFileRoute("/academy/saas-factory/studio")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./admin.courses._slug-CjkGftdi.mjs");
var Route$3 = createFileRoute("/admin/courses/$slug")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var Route$2 = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => auth.handler(request),
	POST: ({ request }) => auth.handler(request)
} } });
var Route$1 = createFileRoute("/api/hooks/$token")({ server: { handlers: { POST: async ({ request }) => {
	const token = new URL(request.url).pathname.split("/").filter(Boolean).pop() ?? "";
	if (!/^[a-f0-9]{48}$/.test(token)) return Response.json({
		ok: false,
		error: "Unknown webhook."
	}, { status: 404 });
	const result = await receiveWebhook(token, (await request.text()).slice(0, 4e3));
	return Response.json(result, { status: result.ok ? 200 : 404 });
} } } });
var $$splitComponentImporter = () => import("./lessons._courseSlug._lessonSlug-DBCqW3WH.mjs");
var Route = createFileRoute("/lessons/$courseSlug/$lessonSlug")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var IndexRoute = Route$61.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$62
});
var AcademyRoute = Route$60.update({
	id: "/academy",
	path: "/academy",
	getParentRoute: () => Route$62
});
var AchievementsRoute = Route$59.update({
	id: "/achievements",
	path: "/achievements",
	getParentRoute: () => Route$62
});
var AdminRoute = Route$58.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$62
});
var BattleRoute = Route$57.update({
	id: "/battle",
	path: "/battle",
	getParentRoute: () => Route$62
});
var CertificatesRoute = Route$56.update({
	id: "/certificates",
	path: "/certificates",
	getParentRoute: () => Route$62
});
var CommunityRoute = Route$55.update({
	id: "/community",
	path: "/community",
	getParentRoute: () => Route$62
});
var ExamsRoute = Route$54.update({
	id: "/exams",
	path: "/exams",
	getParentRoute: () => Route$62
});
var LabRoute = Route$53.update({
	id: "/lab",
	path: "/lab",
	getParentRoute: () => Route$62
});
var LeaderboardRoute = Route$52.update({
	id: "/leaderboard",
	path: "/leaderboard",
	getParentRoute: () => Route$62
});
var LearnRoute = Route$51.update({
	id: "/learn",
	path: "/learn",
	getParentRoute: () => Route$62
});
var LoginRoute = Route$50.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$62
});
var ModelsRoute = Route$49.update({
	id: "/models",
	path: "/models",
	getParentRoute: () => Route$62
});
var NewsRoute = Route$48.update({
	id: "/news",
	path: "/news",
	getParentRoute: () => Route$62
});
var ProfileRoute = Route$47.update({
	id: "/profile",
	path: "/profile",
	getParentRoute: () => Route$62
});
var ProjectsRoute = Route$46.update({
	id: "/projects",
	path: "/projects",
	getParentRoute: () => Route$62
});
var SandboxRoute = Route$45.update({
	id: "/sandbox",
	path: "/sandbox",
	getParentRoute: () => Route$62
});
var SettingsRoute = Route$44.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => Route$62
});
var StudioRoute = Route$43.update({
	id: "/studio",
	path: "/studio",
	getParentRoute: () => Route$62
});
var UniversitiesRoute = Route$42.update({
	id: "/universities",
	path: "/universities",
	getParentRoute: () => Route$62
});
var AcademyAiAgentsRoute = Route$41.update({
	id: "/ai-agents",
	path: "/ai-agents",
	getParentRoute: () => AcademyRoute
});
var AcademyCustomModelsRoute = Route$40.update({
	id: "/custom-models",
	path: "/custom-models",
	getParentRoute: () => AcademyRoute
});
var AcademySaasFactoryRoute = Route$39.update({
	id: "/saas-factory",
	path: "/saas-factory",
	getParentRoute: () => AcademyRoute
});
var AdminIndexRoute = Route$38.update({
	id: "/",
	path: "/",
	getParentRoute: () => AdminRoute
});
var AdminAuditRoute = Route$37.update({
	id: "/audit",
	path: "/audit",
	getParentRoute: () => AdminRoute
});
var AdminCertificatesRoute = Route$36.update({
	id: "/certificates",
	path: "/certificates",
	getParentRoute: () => AdminRoute
});
var AdminCoursesRoute = Route$35.update({
	id: "/courses",
	path: "/courses",
	getParentRoute: () => AdminRoute
});
var AdminEngineeringRoute = Route$34.update({
	id: "/engineering",
	path: "/engineering",
	getParentRoute: () => AdminRoute
});
var AdminReviewsRoute = Route$33.update({
	id: "/reviews",
	path: "/reviews",
	getParentRoute: () => AdminRoute
});
var AdminUpdatesRoute = Route$32.update({
	id: "/updates",
	path: "/updates",
	getParentRoute: () => AdminRoute
});
var AdminUsersRoute = Route$31.update({
	id: "/users",
	path: "/users",
	getParentRoute: () => AdminRoute
});
var AdminXpRoute = Route$30.update({
	id: "/xp",
	path: "/xp",
	getParentRoute: () => AdminRoute
});
var CoursesSlugRoute = Route$29.update({
	id: "/courses/$slug",
	path: "/courses/$slug",
	getParentRoute: () => Route$62
});
var ExamsIndexRoute = Route$28.update({
	id: "/",
	path: "/",
	getParentRoute: () => ExamsRoute
});
var ExamsSlugRoute = Route$27.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => ExamsRoute
});
var ProfileIndexRoute = Route$26.update({
	id: "/",
	path: "/",
	getParentRoute: () => ProfileRoute
});
var ProfileUsernameRoute = Route$25.update({
	id: "/$username",
	path: "/$username",
	getParentRoute: () => ProfileRoute
});
var StudioIndexRoute = Route$24.update({
	id: "/",
	path: "/",
	getParentRoute: () => StudioRoute
});
var StudioSlugRoute = Route$23.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => StudioRoute
});
var UniversitiesIndexRoute = Route$22.update({
	id: "/",
	path: "/",
	getParentRoute: () => UniversitiesRoute
});
var UniversitiesSlugRoute = Route$21.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => UniversitiesRoute
});
var VerifyNumberRoute = Route$20.update({
	id: "/verify/$number",
	path: "/verify/$number",
	getParentRoute: () => Route$62
});
var AcademyAiAgentsIndexRoute = Route$19.update({
	id: "/",
	path: "/",
	getParentRoute: () => AcademyAiAgentsRoute
});
var AcademyAiAgentsAgentBuilderRoute = Route$18.update({
	id: "/agent-builder",
	path: "/agent-builder",
	getParentRoute: () => AcademyAiAgentsRoute
});
var AcademyAiAgentsClassroomRoute = Route$17.update({
	id: "/classroom",
	path: "/classroom",
	getParentRoute: () => AcademyAiAgentsRoute
});
var AcademyAiAgentsCurriculumRoute = Route$16.update({
	id: "/curriculum",
	path: "/curriculum",
	getParentRoute: () => AcademyAiAgentsRoute
});
var AcademyAiAgentsDeploymentLabRoute = Route$15.update({
	id: "/deployment-lab",
	path: "/deployment-lab",
	getParentRoute: () => AcademyAiAgentsRoute
});
var AcademyAiAgentsKnowledgeStudioRoute = Route$14.update({
	id: "/knowledge-studio",
	path: "/knowledge-studio",
	getParentRoute: () => AcademyAiAgentsRoute
});
var AcademyAiAgentsMarketplaceRoute = Route$13.update({
	id: "/marketplace",
	path: "/marketplace",
	getParentRoute: () => AcademyAiAgentsRoute
});
var AcademyAiAgentsModelEngineeringRoute = Route$12.update({
	id: "/model-engineering",
	path: "/model-engineering",
	getParentRoute: () => AcademyAiAgentsRoute
});
var AcademyAiAgentsModelPlaygroundRoute = Route$11.update({
	id: "/model-playground",
	path: "/model-playground",
	getParentRoute: () => AcademyAiAgentsRoute
});
var AcademyAiAgentsProjectsRoute = Route$10.update({
	id: "/projects",
	path: "/projects",
	getParentRoute: () => AcademyAiAgentsRoute
});
var AcademyAiAgentsVisualRoute = Route$9.update({
	id: "/visual",
	path: "/visual",
	getParentRoute: () => AcademyAiAgentsRoute
});
var AcademyAiAgentsWorkflowsRoute = Route$8.update({
	id: "/workflows",
	path: "/workflows",
	getParentRoute: () => AcademyAiAgentsRoute
});
var AcademyCustomModelsIndexRoute = Route$7.update({
	id: "/",
	path: "/",
	getParentRoute: () => AcademyCustomModelsRoute
});
var AcademyCustomModelsStudioRoute = Route$6.update({
	id: "/studio",
	path: "/studio",
	getParentRoute: () => AcademyCustomModelsRoute
});
var AcademySaasFactoryIndexRoute = Route$5.update({
	id: "/",
	path: "/",
	getParentRoute: () => AcademySaasFactoryRoute
});
var AcademySaasFactoryStudioRoute = Route$4.update({
	id: "/studio",
	path: "/studio",
	getParentRoute: () => AcademySaasFactoryRoute
});
var AdminCoursesSlugRoute = Route$3.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => AdminCoursesRoute
});
var ApiAuthSplatRoute = Route$2.update({
	id: "/api/auth/$",
	path: "/api/auth/$",
	getParentRoute: () => Route$62
});
var ApiHooksTokenRoute = Route$1.update({
	id: "/api/hooks/$token",
	path: "/api/hooks/$token",
	getParentRoute: () => Route$62
});
var LessonsCourseSlugLessonSlugRoute = Route.update({
	id: "/lessons/$courseSlug/$lessonSlug",
	path: "/lessons/$courseSlug/$lessonSlug",
	getParentRoute: () => Route$62
});
var AcademyAiAgentsRouteChildren = {
	AcademyAiAgentsAgentBuilderRoute,
	AcademyAiAgentsClassroomRoute,
	AcademyAiAgentsCurriculumRoute,
	AcademyAiAgentsDeploymentLabRoute,
	AcademyAiAgentsKnowledgeStudioRoute,
	AcademyAiAgentsMarketplaceRoute,
	AcademyAiAgentsModelEngineeringRoute,
	AcademyAiAgentsModelPlaygroundRoute,
	AcademyAiAgentsProjectsRoute,
	AcademyAiAgentsVisualRoute,
	AcademyAiAgentsWorkflowsRoute,
	AcademyAiAgentsIndexRoute
};
var AcademyAiAgentsRouteWithChildren = AcademyAiAgentsRoute._addFileChildren(AcademyAiAgentsRouteChildren);
var AcademyCustomModelsRouteChildren = {
	AcademyCustomModelsStudioRoute,
	AcademyCustomModelsIndexRoute
};
var AcademyCustomModelsRouteWithChildren = AcademyCustomModelsRoute._addFileChildren(AcademyCustomModelsRouteChildren);
var AcademySaasFactoryRouteChildren = {
	AcademySaasFactoryStudioRoute,
	AcademySaasFactoryIndexRoute
};
var AcademyRouteChildren = {
	AcademyAiAgentsRoute: AcademyAiAgentsRouteWithChildren,
	AcademyCustomModelsRoute: AcademyCustomModelsRouteWithChildren,
	AcademySaasFactoryRoute: AcademySaasFactoryRoute._addFileChildren(AcademySaasFactoryRouteChildren)
};
var AcademyRouteWithChildren = AcademyRoute._addFileChildren(AcademyRouteChildren);
var AdminCoursesRouteChildren = { AdminCoursesSlugRoute };
var AdminRouteChildren = {
	AdminAuditRoute,
	AdminCertificatesRoute,
	AdminCoursesRoute: AdminCoursesRoute._addFileChildren(AdminCoursesRouteChildren),
	AdminEngineeringRoute,
	AdminReviewsRoute,
	AdminUpdatesRoute,
	AdminUsersRoute,
	AdminXpRoute,
	AdminIndexRoute
};
var AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren);
var ExamsRouteChildren = {
	ExamsSlugRoute,
	ExamsIndexRoute
};
var ExamsRouteWithChildren = ExamsRoute._addFileChildren(ExamsRouteChildren);
var ProfileRouteChildren = {
	ProfileUsernameRoute,
	ProfileIndexRoute
};
var ProfileRouteWithChildren = ProfileRoute._addFileChildren(ProfileRouteChildren);
var StudioRouteChildren = {
	StudioSlugRoute,
	StudioIndexRoute
};
var StudioRouteWithChildren = StudioRoute._addFileChildren(StudioRouteChildren);
var UniversitiesRouteChildren = {
	UniversitiesSlugRoute,
	UniversitiesIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AcademyRoute: AcademyRouteWithChildren,
	AchievementsRoute,
	AdminRoute: AdminRouteWithChildren,
	BattleRoute,
	CertificatesRoute,
	CommunityRoute,
	ExamsRoute: ExamsRouteWithChildren,
	LabRoute,
	LeaderboardRoute,
	LearnRoute,
	LoginRoute,
	ModelsRoute,
	NewsRoute,
	ProfileRoute: ProfileRouteWithChildren,
	ProjectsRoute,
	SandboxRoute,
	SettingsRoute,
	StudioRoute: StudioRouteWithChildren,
	UniversitiesRoute: UniversitiesRoute._addFileChildren(UniversitiesRouteChildren),
	CoursesSlugRoute,
	VerifyNumberRoute,
	ApiAuthSplatRoute,
	ApiHooksTokenRoute,
	LessonsCourseSlugLessonSlugRoute
};
var routeTree = Route$62._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { Route$20 as a, Route$25 as c, Route$9 as i, Route$27 as l, Route as n, Route$21 as o, Route$3 as r, Route$23 as s, router_exports as t, Route$29 as u };
