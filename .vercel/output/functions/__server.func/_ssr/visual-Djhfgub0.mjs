import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { I as reviewGraph, N as portsFor, j as personalGraph, o as LIBRARY, p as XAI_CHAT_MODELS } from "./rules-GUzs3zQO.mjs";
import { En as runVisualGraph, O as deployVisualWorkflow, Rt as getVisual, Xn as saveVisualGraph, Yn as saveVisualCase, _ as compareVisualVersions, gr as uninstallVisualCopy, h as commentVisualNode, in as publishMarketListing, or as stopVisualRun, qt as inviteVisualMember, vn as restoreVisualVersion, wn as runDueVisual, zt as getVisualDesk } from "./shell-BNoT7QNI.mjs";
import { a as Field, l as inputClass, n as Button, o as PageHeader, r as Card, t as Badge } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-DMFyHraX.mjs";
import { i as Route$9 } from "./router-DbH2N-9k.mjs";
import { c as Frame } from "./engineering-CBM0igZA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/visual-Djhfgub0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function newId(prefix) {
	return `${prefix}${Math.random().toString(36).slice(2, 8)}`;
}
function clone(graph) {
	return structuredClone(graph);
}
function VisualStudioPage({ initialId = 0 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, { initialId }) }) });
}
function Studio({ initialId }) {
	const [desk, setDesk] = (0, import_react.useState)(null);
	const [detail, setDetail] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("Untitled workflow");
	const [description, setDescription] = (0, import_react.useState)("");
	const [graph, setGraph] = (0, import_react.useState)(personalGraph());
	const [selected, setSelected] = (0, import_react.useState)("agent");
	const [link, setLink] = (0, import_react.useState)(null);
	const [zoom, setZoom] = (0, import_react.useState)(1);
	const [pan, setPan] = (0, import_react.useState)({
		x: 12,
		y: 12
	});
	const [prompt, setPrompt] = (0, import_react.useState)("Summarize what I should do next. If a fact is missing, say unknown.");
	const [message, setMessage] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [panel, setPanel] = (0, import_react.useState)("build");
	const [slug, setSlug] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("Personal Assistants");
	const [memberId, setMemberId] = (0, import_react.useState)("");
	const [memberRole, setMemberRole] = (0, import_react.useState)("viewer");
	const [comment, setComment] = (0, import_react.useState)("");
	const past = (0, import_react.useRef)([]);
	const future = (0, import_react.useRef)([]);
	const graphRef = (0, import_react.useRef)(graph);
	graphRef.current = graph;
	const drag = (0, import_react.useRef)(null);
	const panDrag = (0, import_react.useRef)(null);
	const review = reviewGraph(graph);
	const workflowId = detail?.workflow.id ?? null;
	const load = (0, import_react.useCallback)(async (id) => {
		const row = await getVisual({ data: id });
		if (!row) {
			setMessage("That workflow is not on your account.");
			return;
		}
		setDetail(row);
		setName(row.workflow.name);
		setDescription(row.workflow.description);
		setGraph(row.workflow.graph);
		setSelected(row.workflow.graph.nodes[0]?.id ?? null);
		past.current = [];
		future.current = [];
	}, []);
	(0, import_react.useEffect)(() => {
		getVisualDesk().then(setDesk).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not load the studio."));
	}, []);
	(0, import_react.useEffect)(() => {
		if (initialId > 0) load(initialId).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not open the workflow."));
	}, [initialId, load]);
	function commit(next) {
		past.current = [...past.current.slice(-29), graphRef.current];
		future.current = [];
		setGraph(next);
	}
	function undo() {
		const previous = past.current.pop();
		if (!previous) return;
		future.current.push(graphRef.current);
		setGraph(previous);
	}
	function redo() {
		const next = future.current.pop();
		if (!next) return;
		past.current.push(graphRef.current);
		setGraph(next);
	}
	function addNode(kind, title) {
		const id = newId("n");
		const config = {};
		if (kind === "grok_agent" || kind === "provider_model" || [
			"openai",
			"gemini",
			"claude",
			"deepseek",
			"mistral"
		].includes(kind)) config.instructions = "Use only the incoming text. If a fact is missing, say unknown.";
		if (kind === "grok_agent") config.model = "grok-4.5";
		if (kind === "provider_model") {
			config.provider = "xai";
			config.model = "grok-4.5";
		}
		if (kind === "condition") config.contains = "";
		if (kind === "knowledge") config.collectionId = "";
		if (kind === "memory") config.note = "";
		if (kind === "http") {
			config.method = "GET";
			config.url = "";
		}
		if (kind === "email") config.to = "";
		if (kind === "database") {
			config.op = "get";
			config.collection = "notes";
			config.key = "latest";
		}
		if (kind === "loop") config.times = "2";
		if (kind === "schedule") config.minutes = "60";
		if (kind === "code") {
			config.language = "javascript";
			config.source = "console.log('hello from QuickJS');";
		}
		const node = {
			id,
			kind,
			title,
			x: 40 + graph.nodes.length % 4 * 30,
			y: 40 + graph.nodes.length * 28,
			config
		};
		commit({
			...graph,
			nodes: [...graph.nodes, node]
		});
		setSelected(id);
	}
	function patchNode(id, patch) {
		commit({
			...graph,
			nodes: graph.nodes.map((node) => node.id === id ? {
				...node,
				...patch,
				config: patch.config ?? node.config
			} : node)
		});
	}
	function removeNode(id) {
		commit({
			nodes: graph.nodes.filter((node) => node.id !== id),
			edges: graph.edges.filter((edge) => edge.from !== id && edge.to !== id)
		});
		if (selected === id) setSelected(null);
	}
	function duplicateNode(id) {
		const source = graph.nodes.find((node) => node.id === id);
		if (!source) return;
		const copy = {
			...source,
			id: newId("n"),
			title: `${source.title} copy`,
			x: source.x + 28,
			y: source.y + 28,
			config: { ...source.config }
		};
		commit({
			...graph,
			nodes: [...graph.nodes, copy]
		});
		setSelected(copy.id);
	}
	function connectTo(targetId) {
		if (!link || link.id === targetId) return;
		const edge = {
			id: newId("e"),
			from: link.id,
			to: targetId,
			port: link.port
		};
		const without = graph.edges.filter((item) => !(item.from === link.id && item.port === link.port));
		commit({
			...graph,
			edges: [...without, edge]
		});
		setLink(null);
	}
	function onPointerMove(event) {
		if (drag.current) {
			const point = drag.current;
			point.moved = true;
			const x = point.ox + (event.clientX - point.sx) / zoom;
			const y = point.oy + (event.clientY - point.sy) / zoom;
			setGraph((current) => ({
				...current,
				nodes: current.nodes.map((node) => node.id === point.id ? {
					...node,
					x,
					y
				} : node)
			}));
			return;
		}
		if (panDrag.current) {
			const start = panDrag.current;
			setPan({
				x: start.px + event.clientX - start.x,
				y: start.py + event.clientY - start.y
			});
		}
	}
	function onPointerUp() {
		if (drag.current?.moved) {
			past.current = [...past.current.slice(-29), drag.current.before];
			future.current = [];
		}
		drag.current = null;
		panDrag.current = null;
	}
	async function save() {
		setBusy(true);
		setMessage(null);
		try {
			const result = await saveVisualGraph({ data: {
				id: workflowId,
				name,
				description,
				graph
			} });
			if (!result.ok) {
				setMessage(result.error);
				return;
			}
			await load(result.id);
			setDesk(await getVisualDesk());
			setMessage(result.review.blocked ? "Saved. High findings still block a run and a publish." : "Saved.");
		} catch (reason) {
			setMessage(reason instanceof Error ? reason.message : "Could not save.");
		} finally {
			setBusy(false);
		}
	}
	async function run(approveNodeId) {
		if (!workflowId) {
			setMessage("Save the workflow before running it.");
			return;
		}
		setBusy(true);
		setMessage(null);
		try {
			const result = await runVisualGraph({ data: {
				workflowId,
				prompt,
				approveNodeId
			} });
			await load(workflowId);
			setMessage(result.ok ? result.note : result.error);
			setPanel("run");
		} catch (reason) {
			setMessage(reason instanceof Error ? reason.message : "The run did not start.");
		} finally {
			setBusy(false);
		}
	}
	const node = graph.nodes.find((item) => item.id === selected) ?? null;
	const paused = detail?.runs[0]?.status === "paused" ? detail.steps.find((step) => step.status === "paused") : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		onPointerMove,
		onPointerUp,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				kicker: "Visual studio",
				title: "Design agents. Connect intelligence.",
				lede: "The canvas and the phone list edit the same graph. A run is a server walk. Live xAI chat models are configured. Other vendors run only when that key exists. Nodes marked not integrated still block the run and any publish."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex gap-2 overflow-x-auto lg:hidden",
				"aria-label": "Studio panels",
				children: [
					"build",
					"inspect",
					"run",
					"team"
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: `min-h-11 shrink-0 rounded-lg px-3 text-sm ${panel === item ? "btn-neon bg-primary text-primary-fg" : "glass"}`,
					onClick: () => setPanel(item),
					children: item
				}, item))
			}),
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-sm text-muted",
				children: message
			}) : null,
			link ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-sm text-primary",
					children: [
						"Connecting from ",
						link.id,
						" (",
						link.port,
						").",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${inputClass} mt-1`,
							value: "",
							onChange: (event) => {
								if (event.target.value) connectTo(event.target.value);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Choose the next node"
							}), graph.nodes.filter((item) => item.id !== link.id).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.id,
								children: item.title
							}, item.id))]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-2 text-sm text-muted",
					onClick: () => setLink(null),
					children: "Cancel connection"
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						onClick: () => {
							setDetail(null);
							commit(personalGraph());
							setName("Personal assistant");
							setSelected("agent");
						},
						children: "New from personal template"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						onClick: undo,
						children: "Undo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						onClick: redo,
						children: "Redo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						onClick: () => save().catch(() => void 0),
						disabled: busy,
						children: "Save"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/academy/ai-agents/marketplace",
						className: "inline-flex min-h-11 items-center rounded-lg px-3 text-sm text-primary",
						children: "Marketplace"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 lg:grid-cols-[220px_minmax(0,1fr)_280px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: `max-h-[70vh] overflow-auto ${panel === "build" ? "" : "hidden lg:block"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-medium",
								children: "Your workflows"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-2 space-y-1",
								children: [desk?.workflows.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-11 w-full rounded-md px-2 text-left text-sm hover:bg-surface-2",
									onClick: () => load(item.id).catch(() => setMessage("Could not open.")),
									children: item.name
								}) }, item.id)), !desk?.workflows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "text-sm text-muted",
									children: "None saved yet."
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 text-sm font-medium",
								children: "Node library"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 space-y-2",
								children: LIBRARY.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "w-full rounded-lg px-2 py-2 text-left hover:bg-surface-2",
									onClick: () => addNode(item.kind, item.title),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm",
										children: item.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs text-muted",
										children: item.runnable ? item.group : "Not integrated"
									})]
								}) }, item.kind))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: panel === "build" || panel === "inspect" ? "" : "hidden lg:block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "hidden h-[560px] overflow-hidden p-0 lg:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between border-b border-line px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: "Drag a card. Drag the background to pan."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "min-h-11 min-w-11 rounded-lg glass",
										onClick: () => setZoom((value) => Math.max(.6, value - .1)),
										"aria-label": "Zoom out",
										children: "−"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "min-h-11 min-w-11 rounded-lg glass",
										onClick: () => setZoom((value) => Math.min(1.6, value + .1)),
										"aria-label": "Zoom in",
										children: "+"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative h-[500px] overflow-hidden",
								onPointerDown: (event) => {
									if (event.target !== event.currentTarget) return;
									panDrag.current = {
										x: event.clientX,
										y: event.clientY,
										px: pan.x,
										py: pan.y
									};
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-0",
									style: {
										transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
										transformOrigin: "0 0"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										className: "pointer-events-none absolute left-0 top-0 overflow-visible",
										width: "1600",
										height: "1200",
										"aria-hidden": "true",
										children: graph.edges.map((edge) => {
											const from = graph.nodes.find((item) => item.id === edge.from);
											const to = graph.nodes.find((item) => item.id === edge.to);
											if (!from || !to) return null;
											const x1 = from.x + 180;
											const y1 = from.y + 36;
											const x2 = to.x;
											const y2 = to.y + 36;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: `M ${x1} ${y1} C ${x1 + 48} ${y1}, ${x2 - 48} ${y2}, ${x2} ${y2}`,
												className: `edge-flash ${edge.port === "yes" ? "edge-yes" : ""} ${edge.port === "no" ? "edge-no" : ""}`
											}, edge.id);
										})
									}), graph.nodes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: `glass absolute w-[188px] rounded-lg p-3 ${selected === item.id ? "glow-ring" : ""} ${LIBRARY.find((entry) => entry.kind === item.kind)?.runnable === false ? "tone-red" : ""}`,
										style: {
											left: item.x,
											top: item.y
										},
										onPointerDown: (event) => {
											event.stopPropagation();
											if (link) {
												connectTo(item.id);
												return;
											}
											setSelected(item.id);
											drag.current = {
												id: item.id,
												sx: event.clientX,
												sy: event.clientY,
												ox: item.x,
												oy: item.y,
												moved: false,
												before: clone(graphRef.current)
											};
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted",
												children: item.kind
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "truncate text-sm",
												children: item.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-2 flex justify-end gap-1",
												children: portsFor(item.kind).map((port) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "min-h-8 rounded-full bg-primary px-2 text-[11px] text-primary-fg",
													onPointerDown: (event) => event.stopPropagation(),
													onClick: (event) => {
														event.stopPropagation();
														setLink({
															id: item.id,
															port
														});
													},
													children: port
												}, port))
											})
										]
									}, item.id))]
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3 lg:hidden",
							children: graph.nodes.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								tone: LIBRARY.find((entry) => entry.kind === item.kind)?.runnable === false ? "red" : void 0,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted",
										children: [
											"Step ",
											index + 1,
											" · ",
											item.kind
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base",
										children: item.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 flex flex-wrap gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "ghost",
												onClick: () => setSelected(item.id),
												children: "Configure"
											}),
											portsFor(item.kind).map((port) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "ghost",
												onClick: () => setLink({
													id: item.id,
													port
												}),
												children: port
											}, port)),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "danger",
												onClick: () => removeNode(item.id),
												children: "Delete"
											})
										]
									})
								]
							}, item.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `space-y-3 ${panel === "inspect" || panel === "team" ? "" : "hidden lg:block"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Workflow name",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: inputClass,
									value: name,
									onChange: (event) => setName(event.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Description",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										className: `${inputClass} min-h-16 py-2`,
										value: description,
										onChange: (event) => setDescription(event.target.value)
									})
								})
							}),
							node ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Node title",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: inputClass,
											value: node.title,
											onChange: (event) => patchNode(node.id, { title: event.target.value })
										})
									}),
									node.kind === "grok_agent" || node.kind === "provider_model" || [
										"openai",
										"gemini",
										"claude",
										"deepseek",
										"mistral"
									].includes(node.kind) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Instructions",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											className: `${inputClass} min-h-24 py-2`,
											value: node.config.instructions ?? "",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												instructions: event.target.value
											} })
										})
									}) : null,
									node.kind === "grok_agent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "xAI model",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											className: inputClass,
											value: node.config.model ?? "grok-4.5",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												model: event.target.value
											} }),
											children: XAI_CHAT_MODELS.map((model) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: model,
												children: model
											}, model))
										})
									}) : null,
									node.kind === "provider_model" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Provider",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: inputClass,
											value: node.config.provider ?? "",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												provider: event.target.value
											} })
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Model id",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: inputClass,
											value: node.config.model ?? "",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												model: event.target.value
											} })
										})
									})] }) : null,
									node.kind === "condition" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Phrase to look for",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: inputClass,
											value: node.config.contains ?? "",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												contains: event.target.value
											} })
										})
									}) : null,
									node.kind === "knowledge" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Your collection",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: inputClass,
											value: node.config.collectionId ?? "",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												collectionId: event.target.value
											} }),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Choose a collection"
											}), desk?.collections.map((collection) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: String(collection.id),
												children: collection.name
											}, collection.id))]
										})
									}) : null,
									node.kind === "memory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Note added to the next prompt",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											className: `${inputClass} min-h-16 py-2`,
											value: node.config.note ?? "",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												note: event.target.value
											} })
										})
									}) : null,
									node.kind === "http" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Method",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: inputClass,
											value: node.config.method ?? "GET",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												method: event.target.value
											} }),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "GET",
												children: "GET"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "POST",
												children: "POST"
											})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Public URL",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: inputClass,
											value: node.config.url ?? "",
											placeholder: "https://",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												url: event.target.value
											} })
										})
									})] }) : null,
									node.kind === "email" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Academy email",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: inputClass,
											value: node.config.to ?? "",
											placeholder: "student@example.com",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												to: event.target.value
											} })
										})
									}) : null,
									node.kind === "database" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Operation",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												className: inputClass,
												value: node.config.op ?? "get",
												onChange: (event) => patchNode(node.id, { config: {
													...node.config,
													op: event.target.value
												} }),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "get",
														children: "get"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "put",
														children: "put"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "list",
														children: "list"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "delete",
														children: "delete"
													})
												]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Collection",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: inputClass,
												value: node.config.collection ?? "notes",
												onChange: (event) => patchNode(node.id, { config: {
													...node.config,
													collection: event.target.value
												} })
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Key",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: inputClass,
												value: node.config.key ?? "latest",
												onChange: (event) => patchNode(node.id, { config: {
													...node.config,
													key: event.target.value
												} })
											})
										})
									] }) : null,
									node.kind === "loop" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Passes (1 to 3)",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: inputClass,
											value: node.config.times ?? "1",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												times: event.target.value
											} })
										})
									}) : null,
									node.kind === "schedule" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Minutes between runs (60 or more)",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: inputClass,
											value: node.config.minutes ?? "60",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												minutes: event.target.value
											} })
										})
									}) : null,
									node.kind === "code" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Language",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: inputClass,
											value: node.config.language ?? "javascript",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												language: event.target.value
											} }),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "javascript",
												children: "JavaScript (QuickJS)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "python",
												children: "Python (not bundled)"
											})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Source",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											className: `${inputClass} min-h-24 py-2`,
											value: node.config.source ?? "",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												source: event.target.value
											} })
										})
									})] }) : null,
									[
										"openai",
										"gemini",
										"claude",
										"deepseek",
										"mistral"
									].includes(node.kind) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Model id from that provider",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: inputClass,
											value: node.config.model ?? "",
											placeholder: "Required. None is guessed.",
											onChange: (event) => patchNode(node.id, { config: {
												...node.config,
												model: event.target.value
											} })
										})
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "ghost",
											onClick: () => duplicateNode(node.id),
											children: "Duplicate"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "danger",
											onClick: () => removeNode(node.id),
											children: "Delete"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-sm text-muted",
										onClick: () => commit({
											...graph,
											edges: graph.edges.filter((edge) => edge.from !== node.id && edge.to !== node.id)
										}),
										children: "Disconnect this node"
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted",
								children: "Select a node to configure it."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium",
							children: "Security"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-1 text-sm",
							children: review.findings.map((finding, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: finding.severity === "critical" || finding.severity === "high" ? "danger" : finding.severity === "medium" ? "warn" : "neutral",
									children: finding.severity
								}),
								" ",
								finding.message
							] }, `${finding.code}-${index}`))
						})] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: `mt-3 ${panel === "run" ? "" : "hidden lg:block"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium",
						children: "Execution console"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted",
						children: "Cost is not invented. Token counts appear only when the provider returns them. A blocked node never calls a model."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_280px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Sample input",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: `${inputClass} min-h-24 py-2`,
								value: prompt,
								onChange: (event) => setPrompt(event.target.value)
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap content-start gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									disabled: busy || review.blocked,
									onClick: () => run(null),
									children: review.blocked ? "Run blocked" : "Run"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									disabled: busy,
									onClick: () => {
										setBusy(true);
										runDueVisual().then((result) => setMessage(result.note)).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Due schedules did not run.")).finally(() => setBusy(false));
									},
									children: "Run due"
								}),
								paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: "ghost",
									disabled: busy,
									onClick: () => run(paused.node_id),
									children: ["Approve ", paused.node_id]
								}) : null,
								detail?.runs[0] && (detail.runs[0].status === "paused" || detail.runs[0].status === "running") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "danger",
									disabled: busy,
									onClick: () => stopVisualRun({ data: detail.runs[0].id }).then(async (result) => {
										setMessage(result.ok ? "Stopped. Later steps were not called." : result.error);
										if (workflowId) await load(workflowId);
									}),
									children: "Stop"
								}) : null,
								workflowId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									disabled: busy,
									onClick: () => saveVisualCase({ data: {
										workflowId,
										name: "Sample",
										prompt
									} }).then(async (result) => {
										setMessage(result.ok ? "Test case saved." : result.error);
										await load(workflowId);
									}),
									children: "Save test"
								}) : null
							]
						})]
					}),
					detail?.runs[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: detail.runs[0].status === "completed" ? "ok" : detail.runs[0].status === "failed" ? "danger" : "warn",
										children: detail.runs[0].status
									}),
									" version ",
									detail.workflow.version
								]
							}),
							detail.runs[0].output ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 whitespace-pre-wrap text-sm",
								children: detail.runs[0].output
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 space-y-2 text-sm",
								children: detail.steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-lg bg-surface-2/70 px-3 py-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-primary",
											children: step.node_id
										}),
										" · ",
										step.status,
										step.provider ? ` · ${step.provider}/${step.model ?? "unspecified"}` : "",
										step.latency_ms != null ? ` · ${step.latency_ms} ms` : "",
										step.prompt_tokens != null ? ` · prompt tokens ${step.prompt_tokens}` : "",
										step.completion_tokens != null ? ` · completion tokens ${step.completion_tokens}` : "",
										step.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1 block text-danger",
											children: step.error
										}) : null,
										step.output ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1 block whitespace-pre-wrap text-muted",
											children: step.output
										}) : null
									]
								}, `${step.node_id}-${index}`))
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "No run yet. Saving the canvas does not count as a completed workflow."
					}),
					detail?.tests.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: detail.tests.map((test) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-lg glass px-3 text-sm",
							onClick: () => setPrompt(test.prompt),
							children: test.name
						}, test.id))
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `mt-3 grid gap-3 lg:grid-cols-2 ${panel === "team" ? "" : "hidden lg:grid"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium",
						children: "Publish"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "A submission stays pending until an administrator publishes it. Verified stays false. Secrets in the graph are rejected."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Public slug",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: slug,
								onChange: (event) => setSlug(event.target.value.toLowerCase()),
								placeholder: "my-assistant"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Category",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: category,
								onChange: (event) => setCategory(event.target.value)
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						className: "mt-3",
						variant: "ghost",
						disabled: !workflowId || busy,
						onClick: () => {
							if (!workflowId) return;
							publishMarketListing({ data: {
								workflowId,
								slug,
								category
							} }).then((result) => setMessage(result.ok ? result.note : result.error));
						},
						children: "Submit for review"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						className: "mt-3 ml-2",
						variant: "ghost",
						disabled: !workflowId || busy,
						onClick: () => {
							if (!workflowId) return;
							deployVisualWorkflow({ data: workflowId }).then(async (result) => {
								setMessage(result.ok ? result.detail : result.error);
								await load(workflowId);
							});
						},
						children: "Request deploy"
					}),
					detail?.deploys[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-warn",
						children: [
							detail.deploys[0].status,
							": ",
							detail.deploys[0].detail
						]
					}) : null,
					workflowId && detail?.installed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						className: "mt-3",
						variant: "danger",
						onClick: () => uninstallVisualCopy({ data: workflowId }).then((result) => setMessage(result.ok ? result.note : result.error)),
						children: "Uninstall this copy"
					}) : null
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium",
						children: "People and versions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted",
						children: [
							"Access is ",
							detail?.access ?? "owner after save",
							". A reviewer cannot edit. Viewers cannot comment."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Account id to invite",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: memberId,
								onChange: (event) => setMemberId(event.target.value)
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Role",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: inputClass,
								value: memberRole,
								onChange: (event) => setMemberRole(event.target.value),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "editor",
										children: "Editor"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "reviewer",
										children: "Reviewer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "viewer",
										children: "Viewer"
									})
								]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						className: "mt-3",
						variant: "ghost",
						disabled: !workflowId,
						onClick: () => {
							if (!workflowId) return;
							inviteVisualMember({ data: {
								workflowId,
								memberId,
								role: memberRole
							} }).then(async (result) => {
								setMessage(result.ok ? "Role saved." : result.error);
								if (result.ok) await load(workflowId);
							});
						},
						children: "Save role"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 text-sm",
						children: detail?.collaborators.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							person.role,
							" · ",
							person.user_id
						] }, person.user_id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Comment on the selected node",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: inputClass,
							value: comment,
							onChange: (event) => setComment(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						className: "mt-3",
						variant: "ghost",
						disabled: !workflowId || !node,
						onClick: () => {
							if (!workflowId || !node) return;
							commentVisualNode({ data: {
								workflowId,
								nodeId: node.id,
								body: comment
							} }).then(async (result) => {
								setMessage(result.ok ? "Comment stored." : result.error);
								if (result.ok) {
									setComment("");
									await load(workflowId);
								}
							});
						},
						children: "Comment"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-1 text-sm text-muted",
						children: detail?.comments.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							item.node_id,
							": ",
							item.body
						] }, item.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: detail?.versions.map((version) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "min-h-11 rounded-lg glass px-3 text-sm",
							onClick: () => {
								if (!workflowId) return;
								restoreVisualVersion({ data: {
									workflowId,
									version: version.version
								} }).then(async (result) => {
									setMessage(result.ok ? `Restored as version ${result.version}.` : result.error);
									if (result.ok) await load(workflowId);
								});
							},
							children: ["v", version.version]
						}, version.version))
					}),
					detail && detail.versions.length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						className: "mt-3",
						variant: "ghost",
						onClick: () => compareVisualVersions({ data: {
							workflowId: detail.workflow.id,
							left: detail.versions[1].version,
							right: detail.versions[0].version
						} }).then((result) => {
							setMessage(result.ok ? `Only in older: ${result.onlyLeft.join(", ") || "none"}. Only in newer: ${result.onlyRight.join(", ") || "none"}.` : result.error);
						}),
						children: "Compare last two versions"
					}) : null
				] })]
			})
		]
	});
}
var SplitComponent = function VisualRoute() {
	const { flow } = Route$9.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualStudioPage, { initialId: flow });
};
//#endregion
export { SplitComponent as component };
