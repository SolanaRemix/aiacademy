import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as flagPost, Q as getCommunity, Yt as moderatePost, a as addPost, d as blockAuthor, n as Shell, r as SignedIn } from "./shell-BNoT7QNI.mjs";
import { a as Field, c as Skeleton, l as inputClass, n as Button, o as PageHeader, r as Card } from "./ui-BnkscX1v.mjs";
import { t as ActivityFeed } from "./v11-mplm2cDd.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/community-pR4h0AVu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CommunityPage() {
	const [posts, setPosts] = (0, import_react.useState)(null);
	const [title, setTitle] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	function reload() {
		return getCommunity().then(setPosts);
	}
	(0, import_react.useEffect)(() => {
		reload().catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Community",
			lede: "Course questions and project notes. Moderators can hide a post. You can report or block."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedIn, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "mb-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: inputClass,
							value: title,
							onChange: (event) => setTitle(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Note",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: inputClass,
							value: body,
							onChange: (event) => setBody(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => addPost({ data: {
							title,
							body
						} }).then(() => {
							setTitle("");
							setBody("");
							return reload();
						}).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not post.")),
						children: "Post"
					})
				]
			})
		}) }),
		!posts ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-3",
			children: posts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: post.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-faint",
					children: [post.author_name, post.course_slug ? ` · ${post.course_slug}` : ""]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm whitespace-pre-wrap",
					children: post.body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedIn, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-muted",
							onClick: () => flagPost({ data: {
								id: post.id,
								reason: "Needs moderator review"
							} }),
							children: "Report"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-muted",
							onClick: () => blockAuthor({ data: post.user_id }).then(() => reload()),
							children: "Block"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-muted",
							onClick: () => moderatePost({ data: post.id }).then(() => reload()).catch(() => void 0),
							children: "Hide if I moderate"
						})
					]
				}) })
			] }) }, post.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityFeed, {})
	] });
}
function NewsPage() {
	const [data, setData] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		import("./shell-BNoT7QNI.mjs").then((n) => n.rr).then((n) => n.L).then(({ getNews }) => getNews().then(setData));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "AI news and updates",
		lede: "Editorial notes from the academy, plus documentation excerpts an administrator has published. A fetch is not a curriculum change."
	}), !data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			data.notes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-faint",
					children: note.published_on
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-lg",
					children: note.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: note.body
				})
			] }, note.id)),
			data.updates.map((update) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-accent",
					children: [
						update.status,
						" · ",
						update.pipeline
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-lg",
					children: update.source_url
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: update.summary
				})
			] }, update.id)),
			data.health.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm",
				children: [
					"Provider ",
					row.provider,
					": ",
					row.status,
					". ",
					row.detail
				]
			}) }, row.provider))
		]
	})] });
}
function ModelsPage() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [provider, setProvider] = (0, import_react.useState)("All");
	const [query, setQuery] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		import("./shell-BNoT7QNI.mjs").then((n) => n.rr).then((n) => n.L).then(({ getModels }) => getModels().then(setRows));
	}, []);
	const providers = ["All", ...new Set((rows ?? []).map((row) => row.provider))];
	const visible = (rows ?? []).filter((row) => (provider === "All" || row.provider === provider) && `${row.name} ${row.family} ${row.notes}`.toLowerCase().includes(query.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Registry",
			title: "AI model center",
			lede: "Each row has a source URL, a verification status, and a last-reviewed date. Prices and context windows are intentionally not copied here."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "mb-3 min-h-11 w-full max-w-sm rounded-md border border-line bg-elev px-3 text-sm",
			placeholder: "Filter",
			value: query,
			onChange: (event) => setQuery(event.target.value)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 flex flex-wrap gap-2",
			children: providers.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-md bg-surface-2 px-3 text-sm",
				onClick: () => setProvider(item),
				children: item
			}, item))
		}),
		!rows ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3",
			children: visible.map((model) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-accent uppercase",
					children: model.provider
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-lg",
					children: model.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"Identifier ",
						model.identifier,
						" · ",
						model.family
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-3 grid gap-2 text-sm md:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-faint",
							children: "Status"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: model.status })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-faint",
							children: "Verification"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [
							model.verification_status,
							" · ",
							model.last_verified
						] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-faint",
							children: "Input / output"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [
							model.input_modalities,
							" → ",
							model.output_modalities
						] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-faint",
							children: "Tools / structure"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [
							model.tool_calling,
							"; ",
							model.structured_output
						] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-faint",
							children: "API"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: model.api_available })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-faint",
							children: "Context / price"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [
							model.context_note,
							" ",
							model.pricing_note
						] })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: model.notes
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "mt-2 inline-block text-sm text-primary",
					href: model.doc_url,
					children: "Official documentation"
				})
			] }, model.id))
		})
	] });
}
//#endregion
export { ModelsPage as n, NewsPage as r, CommunityPage as t };
