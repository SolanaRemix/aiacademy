import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as XAI_CHAT_MODELS } from "./rules-GUzs3zQO.mjs";
import { Ct as getSaasDesk, Fn as saveSaasFile, In as saveSaasIdea, Ln as saveSaasLaunch, M as exportSaasProject, Pn as saveSaasDomain, Rn as saveSaasPlan, St as getSaasAnalytics, Tt as getSaasProject, Vt as inviteSaasMember, Yn as sendSaasChat, Zn as snapshotSaasProject, Zt as probeSaasIsolation, dn as requestSaasCheckout, fn as requestSaasDeploy, ir as suggestSaasIdea, n as Shell, o as addSaasSeat, or as testSaasIntegration, wt as getSaasHome, x as createSaasProject } from "./shell-D5CwQKQl.mjs";
import { a as Field, c as Skeleton, l as inputClass, n as Button, o as PageHeader, r as Card, t as Badge } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-R1rUgBhH.mjs";
import { c as V15_CHALLENGES, u as V15_ROADMAP } from "./seed.server-bmvfK8Xl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/saas-v15-BLeTBFlx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TABS = [
	"Idea",
	"Files",
	"Runner",
	"Billing",
	"Launch",
	"Metrics"
];
function ShellFrame({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "mb-4 flex gap-2 overflow-x-auto pb-1",
		"aria-label": "SaaS factory",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/academy/saas-factory",
				className: "inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm",
				children: "School"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/academy/saas-factory/studio",
				className: "inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm",
				children: "Factory"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/projects",
				className: "inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm",
				children: "Projects"
			})
		]
	}), children] });
}
function SaasSchoolPage() {
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getSaasHome().then(setData).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ShellFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "School Q",
			title: "AI SaaS & Digital Entrepreneurship",
			lede: "Build your product record. Launch only what a provider confirms. Scale nothing you have not measured."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					glow: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: data.note
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/academy/saas-factory/studio",
							className: "inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg",
							children: "Open the factory"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/courses/$slug",
							params: { slug: "saas-foundations" },
							className: "inline-flex min-h-11 items-center rounded-md bg-surface px-4 text-sm",
							children: "Start with foundations"
						})]
					})]
				}), data.courses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/courses/$slug",
					params: { slug: course.slug },
					className: "block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "hover:shadow-lift",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "accent",
									children: course.tier
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: course.difficulty })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 text-lg",
								children: course.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: course.summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-xs text-faint",
								children: [course.minutes, " min · pass 80"]
							})
						]
					})
				}, course.slug))]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "min-w-0 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: "Checked starter"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-2 text-sm",
						children: data.templates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								tone: item.checked ? "ok" : "warn",
								children: item.checked ? "source checked" : "scaffold"
							}),
							" ",
							item.label
						] }, item.key))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg",
							children: "Seven practicals"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 list-disc space-y-1 pl-4 text-sm text-muted",
							children: V15_CHALLENGES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item.title }, item.slug))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/projects",
							className: "mt-2 inline-flex text-sm text-primary",
							children: "Open projects"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "glass rounded-lg p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
							className: "cursor-pointer text-sm",
							children: [
								"Unpublished roadmap · ",
								V15_ROADMAP.length,
								" titles"
							]
						}), [
							"A",
							"B",
							"C",
							"D",
							"E",
							"F"
						].map((track) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-primary",
								children: ["Track ", track]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-1 space-y-1 text-sm text-muted",
								children: V15_ROADMAP.filter((item) => item.track === track).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									item.code,
									" · ",
									item.title
								] }, item.code))
							})]
						}, track))]
					})
				]
			})]
		}) : null
	] });
}
function SaasStudioPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShellFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, {}) }) });
}
function Studio() {
	const [desk, setDesk] = (0, import_react.useState)(null);
	const [projectId, setProjectId] = (0, import_react.useState)(null);
	const [detail, setDetail] = (0, import_react.useState)(null);
	const [tab, setTab] = (0, import_react.useState)("Idea");
	const [message, setMessage] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("Northstar Chat");
	const [template, setTemplate] = (0, import_react.useState)("ai-chat-saas");
	const [path, setPath] = (0, import_react.useState)("README.md");
	const [body, setBody] = (0, import_react.useState)("");
	const [prompt, setPrompt] = (0, import_react.useState)("");
	const [model, setModel] = (0, import_react.useState)(XAI_CHAT_MODELS[0]);
	const [width, setWidth] = (0, import_react.useState)("max-w-3xl");
	const [analytics, setAnalytics] = (0, import_react.useState)(null);
	async function reload(id = projectId) {
		setDesk(await getSaasDesk());
		if (id) setDetail(await getSaasProject({ data: id }));
	}
	(0, import_react.useEffect)(() => {
		getSaasDesk().then(setDesk).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!detail?.files?.length) return;
		const current = detail.files.find((file) => file.path === path) ?? detail.files[0];
		if (current) {
			setPath(current.path);
			setBody(current.body);
		}
	}, [detail?.project.id]);
	const idea = detail?.idea;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				kicker: "SaaS Factory",
				title: "Build a product you can export",
				lede: "The AI Chat starter runs here when you press Send. Other templates are scaffolds. Prices you type are not charges. Deploys stay not integrated."
			}),
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-sm text-muted",
				children: message
			}) : null,
			!desk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
			desk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mb-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Project name",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: name,
								onChange: (event) => setName(event.target.value)
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Template",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								className: inputClass,
								value: template,
								onChange: (event) => setTemplate(event.target.value),
								children: desk.templates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: item.key,
									children: [
										item.label,
										" · ",
										item.checked ? "source checked" : "scaffold"
									]
								}, item.key))
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						className: "mt-3",
						onClick: () => createSaasProject({ data: {
							name,
							template,
							summary: ""
						} }).then(async (result) => {
							if (!result.ok) return setMessage(result.error);
							setProjectId(result.id);
							setMessage(result.checked ? "Created. Source files checked. Not deployed." : "Created as a scaffold. Not a verified app.");
							await reload(result.id);
						}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not create.")),
						children: "Create project"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex gap-2 overflow-x-auto",
						children: desk.projects.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 shrink-0 rounded-md bg-surface px-3 text-sm",
							onClick: () => {
								setProjectId(item.id);
								getSaasProject({ data: item.id }).then(setDetail).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not open."));
							},
							children: item.name
						}, item.id))
					})
				]
			}) : null,
			detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-center gap-2 overflow-x-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: detail.project.status === "source_checked" ? "ok" : "warn",
							children: detail.project.status
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: detail.role
						}),
						TABS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `min-h-11 shrink-0 rounded-md px-3 text-sm ${tab === item ? "bg-primary text-primary-fg" : "bg-surface"}`,
							onClick: () => setTab(item),
							children: item
						}, item))
					]
				}),
				tab === "Idea" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "grid gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Customers",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: `${inputClass} min-h-20 py-2`,
								defaultValue: idea?.customers ?? "",
								id: "customers"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Problem",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: `${inputClass} min-h-20 py-2`,
								defaultValue: idea?.problem ?? "",
								id: "problem"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Competitor notes — your observations only",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: `${inputClass} min-h-16 py-2`,
								defaultValue: idea?.competitors ?? "",
								id: "competitors"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "MVP, stories, acceptance",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: `${inputClass} min-h-20 py-2`,
								defaultValue: [
									idea?.mvp,
									idea?.stories,
									idea?.acceptance
								].filter(Boolean).join("\n\n"),
								id: "mvp"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: () => {
								const read = (id) => document.getElementById(id)?.value ?? "";
								const mvp = read("mvp");
								saveSaasIdea({ data: {
									projectId: detail.project.id,
									customers: read("customers"),
									problem: read("problem"),
									competitors: read("competitors"),
									mvp,
									stories: mvp,
									acceptance: mvp,
									roadmap: "",
									infraNote: "Not a measured bill."
								} }).then((result) => setMessage(result.ok ? result.note : result.error));
							},
							children: "Save idea"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							onClick: () => suggestSaasIdea({ data: detail.project.id }).then((result) => setMessage(result.ok ? `${result.label} ${result.suggestion}` : result.error ?? "No suggestion.")),
							children: "Ask for a suggestion"
						}),
						idea?.suggestion ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								"Suggestion from ",
								idea.suggestion_model || "the model",
								". Not research. ",
								idea.suggestion
							]
						}) : null
					]
				}) : null,
				tab === "Files" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid min-w-0 gap-3 lg:grid-cols-[200px_minmax(0,1fr)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1 text-sm",
						children: detail.files.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "w-full truncate rounded-md px-2 py-2 text-left hover:bg-surface-2",
							onClick: () => {
								setPath(file.path);
								setBody(file.body);
							},
							children: file.path
						}) }, file.path))
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Path",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: path,
								onChange: (event) => setPath(event.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${inputClass} mt-3 min-h-64 py-2 font-mono text-xs`,
							value: body,
							onChange: (event) => setBody(event.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									onClick: () => saveSaasFile({ data: {
										projectId: detail.project.id,
										path,
										body
									} }).then(async (result) => {
										setMessage(result.ok ? "File saved. Student SQL is not executed." : result.error);
										if (result.ok) await reload();
									}),
									children: "Save file"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									onClick: () => snapshotSaasProject({ data: {
										projectId: detail.project.id,
										note: "manual"
									} }).then(async (result) => {
										setMessage(result.ok ? "Snapshot stored." : result.error);
										if (result.ok) await reload();
									}),
									children: "Snapshot"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									onClick: () => exportSaasProject({ data: detail.project.id }).then((result) => {
										if (!result.ok) return setMessage(result.error);
										const blob = new Blob([JSON.stringify({
											note: result.note,
											files: result.files
										}, null, 2)], { type: "application/json" });
										const url = URL.createObjectURL(blob);
										const anchor = document.createElement("a");
										anchor.href = url;
										anchor.download = result.filename;
										anchor.click();
										URL.revokeObjectURL(url);
										setMessage(result.note);
									}),
									children: "Export source"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-1 text-xs text-muted",
							children: detail.versions.map((version) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Version ",
								version.id,
								" · ",
								version.note || "snapshot",
								" · ",
								version.created_at
							] }, version.id))
						})
					] })]
				}) : null,
				tab === "Runner" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: width,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-3 flex flex-wrap gap-2",
							children: [
								["max-w-sm", "Phone"],
								["max-w-xl", "Tablet"],
								["max-w-3xl", "Desktop"]
							].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-md bg-surface px-3 text-sm",
								onClick: () => setWidth(value),
								children: label
							}, value))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								"Quota ",
								detail.quota.used,
								"/",
								detail.quota.quota,
								" · ",
								detail.quota.label,
								". ",
								detail.quota.reason
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-2",
							children: detail.messages.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-md bg-surface px-3 py-2 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-primary",
										children: [item.role, "."]
									}),
									" ",
									item.body
								]
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Message",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: `${inputClass} mt-3 min-h-24 py-2`,
								value: prompt,
								onChange: (event) => setPrompt(event.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Model",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								className: inputClass,
								value: model,
								onChange: (event) => setModel(event.target.value),
								children: XAI_CHAT_MODELS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: item,
									children: item
								}, item))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							className: "mt-3",
							onClick: () => {
								const eventKey = `chat${Date.now()}`;
								sendSaasChat({ data: {
									projectId: detail.project.id,
									prompt,
									model,
									eventKey
								} }).then(async (result) => {
									setMessage(result.ok ? "Reply stored. Not a simulated stand-in." : result.error ?? "The call failed.");
									setPrompt("");
									await reload();
								});
							},
							children: "Send"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							className: "ml-2",
							onClick: () => probeSaasIsolation({ data: detail.project.id }).then((result) => setMessage(result.detail)),
							children: "Check access"
						})
					]
				}) : null,
				tab === "Billing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "A plan describes a quota. Checkout for this product stays not connected. Test seats are not revenue."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanForm, {
							projectId: detail.project.id,
							onDone: (text) => {
								setMessage(text);
								reload();
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2 text-sm",
							children: detail.plans.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-md bg-surface px-3 py-2",
								children: [
									plan.name,
									" · ",
									plan.interval_key,
									" · quota ",
									plan.chat_quota,
									" ",
									plan.active ? "· active" : "",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted",
										children: plan.price_note
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "ghost",
										className: "mt-2",
										onClick: () => requestSaasCheckout({ data: {
											projectId: detail.project.id,
											planId: plan.id
										} }).then((result) => setMessage(result.ok ? result.detail : result.error)),
										children: "Request checkout"
									})
								]
							}, plan.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeatForm, {
							projectId: detail.project.id,
							onDone: (text) => {
								setMessage(text);
								reload();
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "text-sm text-muted",
							children: detail.seats.map((seat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								seat.label,
								" · ",
								seat.status,
								". ",
								seat.detail
							] }, seat.id))
						})
					]
				}) : null,
				tab === "Launch" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Landing copy — not published",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: `${inputClass} min-h-20 py-2`,
								id: "landing",
								defaultValue: detail.launch?.landing ?? ""
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: () => saveSaasLaunch({ data: {
								projectId: detail.project.id,
								landing: document.getElementById("landing")?.value ?? "",
								seoNote: "",
								campaign: "",
								checklist: "not integrated; unverified"
							} }).then((result) => setMessage(result.ok ? result.note : result.error)),
							children: "Save launch notes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								"vercel",
								"netlify",
								"github",
								"container"
							].map((target) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								onClick: () => requestSaasDeploy({ data: {
									projectId: detail.project.id,
									target
								} }).then(async (result) => {
									setMessage(result.ok ? result.detail : result.error);
									if (result.ok) await reload();
								}),
								children: target
							}, target))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "text-sm",
							children: detail.deployments.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								item.target,
								" · ",
								item.status,
								". ",
								item.url ? item.url : "No URL."
							] }, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DomainForm, {
							projectId: detail.project.id,
							onDone: (text) => {
								setMessage(text);
								reload();
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "text-sm text-muted",
							children: detail.domains.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								item.hostname,
								" · ",
								item.status,
								". ",
								item.detail
							] }, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntegrationForm, {
							projectId: detail.project.id,
							onDone: setMessage
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Invite user id",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								id: "member"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							onClick: () => inviteSaasMember({ data: {
								projectId: detail.project.id,
								memberId: document.getElementById("member")?.value ?? "",
								role: "viewer"
							} }).then((result) => setMessage(result.ok ? "Invite stored." : result.error)),
							children: "Invite viewer"
						})
					]
				}) : null,
				tab === "Metrics" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						onClick: () => getSaasAnalytics({ data: detail.project.id }).then(setAnalytics),
						children: "Load this window"
					}),
					analytics && analytics.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-3 grid gap-2 text-sm sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Successful chats"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: analytics.successfulChats })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Failed chats"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: analytics.failedChats })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Tokens"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: analytics.tokens.note })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Test seats"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [analytics.testSeatsNotCharged, " not charged"] })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Revenue"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: ["None. ", analytics.formula] })] })
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: detail.revenueNote
					})
				] }) : null
			] }) : null
		]
	});
}
function PlanForm({ projectId, onDone }) {
	const [planName, setPlanName] = (0, import_react.useState)("Starter");
	const [quota, setQuota] = (0, import_react.useState)("5");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-2 md:grid-cols-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: inputClass,
				value: planName,
				onChange: (event) => setPlanName(event.target.value),
				"aria-label": "Plan name"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: inputClass,
				value: quota,
				onChange: (event) => setQuota(event.target.value),
				"aria-label": "Chat quota",
				inputMode: "numeric"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				onClick: () => saveSaasPlan({ data: {
					projectId,
					name: planName,
					interval: "month",
					priceCents: null,
					features: "Chat quota only.",
					chatQuota: Number(quota),
					active: true
				} }).then((result) => onDone(result.ok ? result.priceNote : result.error)),
				children: "Save plan"
			})
		]
	});
}
function SeatForm({ projectId, onDone }) {
	const [label, setLabel] = (0, import_react.useState)("Test seat");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: inputClass,
			value: label,
			onChange: (event) => setLabel(event.target.value),
			"aria-label": "Seat label"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "button",
			variant: "ghost",
			onClick: () => addSaasSeat({ data: {
				projectId,
				label,
				planId: null
			} }).then((result) => onDone(result.ok ? result.detail : result.error)),
			children: "Add test seat"
		})]
	});
}
function DomainForm({ projectId, onDone }) {
	const [host, setHost] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: inputClass,
			placeholder: "app.example.com",
			value: host,
			onChange: (event) => setHost(event.target.value),
			"aria-label": "Hostname"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "button",
			variant: "ghost",
			onClick: () => saveSaasDomain({ data: {
				projectId,
				hostname: host
			} }).then((result) => onDone(result.ok ? result.detail : result.error)),
			children: "Store hostname"
		})]
	});
}
function IntegrationForm({ projectId, onDone }) {
	const [url, setUrl] = (0, import_react.useState)("https://example.com");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: inputClass,
			value: url,
			onChange: (event) => setUrl(event.target.value),
			"aria-label": "Integration URL"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "button",
			variant: "ghost",
			onClick: () => testSaasIntegration({ data: {
				projectId,
				name: "probe",
				url
			} }).then((result) => onDone(result.detail ?? result.error ?? "No response.")),
			children: "Test GET"
		})]
	});
}
//#endregion
export { SaasStudioPage as n, SaasSchoolPage as t };
