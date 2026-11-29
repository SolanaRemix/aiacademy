import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { P as promptStructure, p as XAI_CHAT_MODELS } from "./rules-GUzs3zQO.mjs";
import { $ as getComparisons, At as getSandbox, C as decideBattle, Cn as runComparison, Ct as getPublicPortfolio, Ht as grantXp, Kn as saveSocialProfile, Qn as saveXpPolicy, Qt as openSnippet, R as getActivity, Rn as savePanelScore, Tn as runSandbox, Ut as haltSandbox, Wt as hideActivityEvent, b as copySnippet, d as blockAuthor, dn as removeSnippet, er as sendBattle, fn as reportActivityEvent, ft as getLeaderboard, jn as saveCodeSnippet, m as commentActivity, n as Shell, pn as reportStudent, q as getBattle, r as SignedIn, sn as reactActivity, st as getGamificationAdmin, vt as getMySocial, wt as getPublicProfile, xn as reviewStudio } from "./shell-BNoT7QNI.mjs";
import { a as Field, c as Skeleton, l as inputClass, n as Button, o as PageHeader, r as Card, t as Badge } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-DMFyHraX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/v11-mplm2cDd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function registerPrompt(monaco) {
	if (monaco.languages.getLanguages().some((language) => language.id === "academy-prompt")) return;
	monaco.languages.register({ id: "academy-prompt" });
	monaco.languages.setMonarchTokensProvider("academy-prompt", { tokenizer: { root: [
		[/^(Role|Objective|Context|Input|Constraints|Output|Safety|Evaluation|Examples|Mode):/, "keyword"],
		[/\b(unknown|limitation|do not invent)\b/i, "string"],
		[/#.*$/, "comment"]
	] } });
}
function CodeEditor({ language, value, onChange, height = 320 }) {
	const host = (0, import_react.useRef)(null);
	const onChangeRef = (0, import_react.useRef)(onChange);
	const [failed, setFailed] = (0, import_react.useState)(false);
	onChangeRef.current = onChange;
	(0, import_react.useEffect)(() => {
		const node = host.current;
		if (!node || failed) return;
		let editor = null;
		let cancelled = false;
		(async () => {
			const monaco = await import("../_libs/monaco-editor.mjs").then((n) => n.t);
			const [editorWorker, tsWorker] = await Promise.all([import("./editor.worker-CbEYcBLk.mjs"), import("./ts.worker-Da0fL6Sb.mjs")]);
			globalThis.MonacoEnvironment = { getWorker(_id, label) {
				if (label === "typescript" || label === "javascript") return new tsWorker.default();
				return new editorWorker.default();
			} };
			if (cancelled) return;
			registerPrompt(monaco);
			monaco.editor.defineTheme("gaa-midnight", {
				base: "vs-dark",
				inherit: true,
				rules: [
					{
						token: "keyword",
						foreground: "B9A6FF"
					},
					{
						token: "string",
						foreground: "3DBE86"
					},
					{
						token: "comment",
						foreground: "6D7C96"
					}
				],
				colors: {
					"editor.background": "#0A101C",
					"editor.foreground": "#E7EEF8",
					"editorLineNumber.foreground": "#6D7C96",
					"editor.selectionBackground": "#243049"
				}
			});
			const created = monaco.editor.create(node, {
				value,
				language: language === "academy-prompt" ? "academy-prompt" : language,
				theme: "gaa-midnight",
				automaticLayout: true,
				minimap: { enabled: false },
				fontSize: 13,
				wordWrap: "on",
				scrollBeyondLastLine: false,
				tabSize: 2,
				padding: { top: 8 }
			});
			created.onDidChangeModelContent(() => onChangeRef.current(created.getValue()));
			editor = created;
		})().catch(() => {
			if (!cancelled) setFailed(true);
		});
		return () => {
			cancelled = true;
			editor?.dispose();
		};
	}, [language, failed]);
	if (failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm text-muted",
		children: ["Highlighter failed to load. This plain editor still saves your text. Code is not executed.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			className: "mt-2 min-h-48 w-full rounded-md border border-line bg-elev p-3 font-mono text-sm text-fg",
			style: { height },
			value,
			onChange: (event) => onChange(event.target.value)
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: host,
		className: "overflow-hidden rounded-md border border-line",
		style: { height }
	});
}
var PROVIDERS = [
	{
		provider: "xai",
		label: "xAI",
		configured: true
	},
	{
		provider: "openai",
		label: "OpenAI",
		configured: false
	},
	{
		provider: "google",
		label: "Google",
		configured: false
	},
	{
		provider: "anthropic",
		label: "Anthropic",
		configured: false
	},
	{
		provider: "deepseek",
		label: "DeepSeek",
		configured: false
	},
	{
		provider: "mistral",
		label: "Mistral",
		configured: false
	}
];
var STARTER_SLOTS = [
	{
		slot: 0,
		provider: "xai",
		model: "grok-4.5",
		mode: "live",
		enabled: true
	},
	{
		slot: 1,
		provider: "xai",
		model: "grok-4.7",
		mode: "live",
		enabled: true
	},
	{
		slot: 2,
		provider: "openai",
		model: "",
		mode: "live",
		enabled: false
	},
	{
		slot: 3,
		provider: "anthropic",
		model: "",
		mode: "live",
		enabled: false
	}
];
function StudioWorkspace() {
	const [desk, setDesk] = (0, import_react.useState)(null);
	const [history, setHistory] = (0, import_react.useState)([]);
	const [tab, setTab] = (0, import_react.useState)("compare");
	const [pane, setPane] = (0, import_react.useState)("editor");
	const [width, setWidth] = (0, import_react.useState)(52);
	const [system, setSystem] = (0, import_react.useState)("You are a careful tutor. If the prompt is silent on a fact, say unknown. Do not invent prices.");
	const [prompt, setPrompt] = (0, import_react.useState)("Role: reviewer.\nOutput: four sentences.\nIf a claim is not in the question, write unknown.");
	const [promptKey, setPromptKey] = (0, import_react.useState)(0);
	const [slots, setSlots] = (0, import_react.useState)(STARTER_SLOTS);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [verdict, setVerdict] = (0, import_react.useState)(null);
	const [panels, setPanels] = (0, import_react.useState)([]);
	const [activePanel, setActivePanel] = (0, import_react.useState)(0);
	const [review, setReview] = (0, import_react.useState)(null);
	const [source, setSource] = (0, import_react.useState)("");
	const [title, setTitle] = (0, import_react.useState)("Agent approval check");
	const [snippetId, setSnippetId] = (0, import_react.useState)(void 0);
	const [editorKey, setEditorKey] = (0, import_react.useState)(0);
	const [lastJob, setLastJob] = (0, import_react.useState)(null);
	const [runNote, setRunNote] = (0, import_react.useState)(null);
	const [runView, setRunView] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const checks = (0, import_react.useMemo)(() => promptStructure(prompt), [prompt]);
	function reload() {
		return Promise.all([getSandbox().then(setDesk), getComparisons().then(setHistory)]);
	}
	(0, import_react.useEffect)(() => {
		reload().catch(() => setDesk(null));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!desk) return;
		if (tab === "python" || tab === "javascript") setSource((current) => current || desk.starters[tab]);
	}, [desk, tab]);
	function updateSlot(slot, patch) {
		setSlots((current) => current.map((item) => item.slot === slot ? {
			...item,
			...patch
		} : item));
	}
	function insertSection(label) {
		setPrompt((current) => `${current.trim()}\n${label}: `.trim());
		setPromptKey((value) => value + 1);
	}
	async function runSlots(only) {
		const selected = slots.filter((slot) => slot.enabled && (only === void 0 || slot.slot === only));
		if (!selected.length) {
			setVerdict("Turn on at least one panel.");
			return;
		}
		setBusy(true);
		setReview(null);
		try {
			const result = await runComparison({ data: {
				title: "Studio comparison",
				system,
				prompt,
				panels: selected.map(({ slot, provider, model, mode }) => ({
					slot,
					provider,
					model,
					mode
				}))
			} });
			if (!result.ok) {
				setVerdict("The comparison did not finish.");
				return;
			}
			setVerdict(result.verdict.label);
			setPanels(result.panels);
			setActivePanel(0);
			setPane("results");
			await reload();
		} catch (error) {
			setVerdict(error instanceof Error ? error.message : "The comparison did not finish.");
		} finally {
			setBusy(false);
		}
	}
	async function saveScores(panelId, scores) {
		if (!panelId) return;
		await savePanelScore({ data: {
			panelId,
			...scores
		} });
		await reload();
	}
	const snippets = (desk?.snippets ?? []).filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		kicker: "Practice lab",
		title: "Prompt and code studio",
		lede: "A comparison counts only when two different live models both return. JavaScript runs in QuickJS. Python is stored and not executed. Simulated panels are labeled and are not live."
	}), !desk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-warn",
			children: desk.executionNote
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 flex gap-2 overflow-x-auto",
			children: [
				"compare",
				"python",
				"javascript",
				"snippets",
				"history"
			].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: tab === item ? "primary" : "ghost",
				onClick: () => {
					if ((item === "python" || item === "javascript") && desk && !source) setSource(desk.starters[item]);
					if (item === "python" || item === "javascript") setEditorKey((value) => value + 1);
					setTab(item);
				},
				children: item
			}, item))
		}),
		tab === "compare" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex gap-2 md:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: pane === "editor" ? "primary" : "ghost",
					onClick: () => setPane("editor"),
					children: "Editor"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: pane === "results" ? "primary" : "ghost",
					onClick: () => setPane("results"),
					children: "Results"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mb-3 hidden items-center gap-3 text-sm text-muted md:flex",
				children: ["Editor width", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 36,
					max: 68,
					value: width,
					onChange: (event) => setWidth(Number(event.target.value))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid",
				style: { gridTemplateColumns: void 0 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 md:[grid-template-columns:var(--studio-cols)]",
					style: { ["--studio-cols"]: `${width}% minmax(0,1fr)` },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: pane === "results" ? "hidden md:block" : "",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "System instruction",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									className: `${inputClass} min-h-20`,
									value: system,
									onChange: (event) => setSystem(event.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs text-muted",
								children: "Prompt editor · section labels are highlighted"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex flex-wrap gap-2",
								children: [
									"Role",
									"Output",
									"Constraints"
								].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "quiet",
									onClick: () => insertSection(label),
									children: label
								}, label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeEditor, {
									language: "academy-prompt",
									value: prompt,
									onChange: setPrompt,
									height: 220
								}, promptKey)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 space-y-1 text-sm",
								children: checks.checks.map((check) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: check.ok ? "text-ok" : "text-muted",
									children: [
										check.ok ? "Met" : "Missing",
										" · ",
										check.label
									]
								}, check.key))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-muted",
								children: "This checklist is structure only. It is not a model grade."
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: pane === "editor" ? "hidden md:block" : "space-y-3",
						children: [
							slots.map((slot) => {
								const catalog = PROVIDERS.find((item) => item.provider === slot.provider);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex min-h-11 items-center gap-2 text-sm",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "checkbox",
														checked: slot.enabled,
														onChange: (event) => updateSlot(slot.slot, { enabled: event.target.checked })
													}),
													"Panel ",
													slot.slot + 1
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												className: inputClass,
												value: slot.provider,
												onChange: (event) => {
													const next = PROVIDERS.find((item) => item.provider === event.target.value);
													if (!next) return;
													updateSlot(slot.slot, {
														provider: next.provider,
														model: next.provider === "xai" ? "grok-4.5" : ""
													});
												},
												children: PROVIDERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: item.provider,
													children: [item.label, item.configured ? "" : " · key required"]
												}, item.provider))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												className: inputClass,
												value: slot.mode,
												onChange: (event) => updateSlot(slot.slot, { mode: event.target.value === "simulated" ? "simulated" : "live" }),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "live",
													children: "Live"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "simulated",
													children: "SIMULATED"
												})]
											})
										]
									}),
									slot.provider === "xai" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										className: `${inputClass} mt-2`,
										value: slot.model,
										onChange: (event) => updateSlot(slot.slot, { model: event.target.value }),
										children: XAI_CHAT_MODELS.map((model) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: model,
											children: model
										}, model))
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: `${inputClass} mt-2`,
										value: slot.model,
										placeholder: "Model id from that provider. None is guessed.",
										onChange: (event) => updateSlot(slot.slot, { model: event.target.value })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-xs text-muted",
										children: catalog?.configured ? "A live xAI call uses the server credential. Nothing runs until you press Run." : "No credential for this vendor. A live call is refused and Grok is not substituted."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										className: "mt-2",
										variant: "ghost",
										disabled: busy || !slot.enabled,
										onClick: () => runSlots(slot.slot),
										children: "Run this panel"
									})
								] }, slot.slot);
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										disabled: busy,
										onClick: () => runSlots(),
										children: "Run enabled panels"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										onClick: () => {
											setPanels([]);
											setVerdict(null);
											setReview(null);
										},
										children: "Clear results"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										onClick: () => {
											const blob = new Blob([JSON.stringify({
												verdict,
												panels
											}, null, 2)], { type: "application/json" });
											const url = URL.createObjectURL(blob);
											const anchor = document.createElement("a");
											anchor.href = url;
											anchor.download = "comparison.json";
											anchor.click();
											URL.revokeObjectURL(url);
										},
										children: "Export"
									})
								]
							}),
							verdict ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-accent",
								children: verdict
							}) : null,
							panels.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "hidden gap-3 md:grid",
									children: panels.map((panel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultCard, {
										panel,
										onScore: (scores) => saveScores(panel.id, scores)
									}, panel.id || panel.slot))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex gap-2 overflow-x-auto",
										children: panels.map((panel, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: activePanel === index ? "primary" : "ghost",
											onClick: () => setActivePanel(index),
											children: panel.provider
										}, panel.id || index))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultCard, {
											panel: panels[activePanel] ?? panels[0],
											onScore: (scores) => saveScores((panels[activePanel] ?? panels[0])?.id, scores)
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									onClick: () => {
										const sessionId = history[0]?.id;
										if (!sessionId) return;
										reviewStudio({ data: sessionId }).then((result) => setReview(result.ok ? result.review : result.error));
									},
									children: "Ask grok-4.5 for an automated comment"
								}),
								review ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs tracking-widest text-warn uppercase",
									children: "Automated review · not a grade"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									className: "mt-2 whitespace-pre-wrap text-sm",
									children: review
								})] }) : null
							] }) : null
						]
					})]
				})
			})
		] }) : null,
		tab === "python" || tab === "javascript" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputClass,
						value: title,
						onChange: (event) => setTitle(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeEditor, {
						language: tab,
						value: source,
						onChange: setSource,
						height: 360
					}, `${tab}-${editorKey}`)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => runSandbox({ data: {
								language: tab,
								source
							} }).then((result) => {
								if (result.jobId) setLastJob(result.jobId);
								setRunView({
									status: result.status,
									output: result.output,
									error: result.error,
									ms: result.metrics?.ms ?? null
								});
								setRunNote(result.error);
								return reload();
							}),
							children: "Run"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => lastJob ? haltSandbox({ data: lastJob }).then((result) => setRunNote(result.error ?? "Stop did not find a running worker.")) : setRunNote("No job to stop."),
							children: "Stop"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => {
								setSource("");
								setEditorKey((value) => value + 1);
								setRunNote(null);
							},
							children: "Clear"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => saveCodeSnippet({ data: {
								id: snippetId,
								title,
								language: tab,
								source,
								visibility: "private"
							} }).then((result) => {
								if (result.ok) setSnippetId(result.id);
								setRunNote(result.ok ? `Saved snippet ${result.id}.` : result.error);
								return reload();
							}),
							children: "Save"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => {
								const blob = new Blob([source], { type: "text/plain" });
								const url = URL.createObjectURL(blob);
								const anchor = document.createElement("a");
								anchor.href = url;
								anchor.download = `${title || "snippet"}.${tab === "python" ? "py" : "js"}`;
								anchor.click();
								URL.revokeObjectURL(url);
							},
							children: "Export"
						})
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Console"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs tracking-widest text-warn uppercase",
					children: "Output"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-1 whitespace-pre-wrap text-sm",
					children: runView?.output || "No output yet."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs tracking-widest text-warn uppercase",
					children: "Errors"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm",
					children: runView?.error || runNote || "No error."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs tracking-widest text-muted uppercase",
					children: "Metrics"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: runView ? `${runView.status}${runView.ms != null ? ` · ${runView.ms} ms` : ""} · QuickJS does not report memory.` : "Nothing has run in this view."
				})
			] })]
		}) : null,
		tab === "snippets" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Search",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: inputClass,
				value: query,
				onChange: (event) => setQuery(event.target.value)
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 space-y-2",
			children: snippets.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "text-sm text-muted",
				children: "No matching snippets. They stay private to your account."
			}) : snippets.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: item.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					children: [
						item.language,
						" · ",
						item.visibility,
						" · ",
						item.versions,
						" version",
						item.versions === 1 ? "" : "s"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => openSnippet({ data: item.id }).then((row) => {
								if (!row) return;
								setTitle(row.title);
								setSource(row.source);
								setSnippetId(row.id);
								setEditorKey((value) => value + 1);
								setTab(row.language === "python" ? "python" : "javascript");
							}),
							children: "Open"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => copySnippet({ data: item.id }).then(() => reload()),
							children: "Duplicate"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "danger",
							onClick: () => removeSnippet({ data: item.id }).then(() => reload()),
							children: "Delete"
						})
					]
				})
			] }) }, item.id))
		})] }) : null,
		tab === "history" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "No saved comparisons yet."
			}) : history.map((session) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: session.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: session.verdict
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-1 text-sm",
					children: session.panels.map((panel) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						panel.provider,
						" · ",
						panel.model,
						" · ",
						panel.mode,
						" · ",
						panel.status,
						panel.latency_ms != null ? ` · ${panel.latency_ms} ms` : ""
					] }, panel.id))
				})
			] }, session.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: "Code jobs"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 space-y-2 text-sm",
				children: desk.jobs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-muted",
					children: "None."
				}) : desk.jobs.map((job) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					job.language,
					" · ",
					job.status,
					" · ",
					job.detail
				] }, job.id))
			})] })]
		}) : null
	] })] });
}
function ResultCard({ panel, onScore }) {
	const [accuracy, setAccuracy] = (0, import_react.useState)(3);
	const [completeness, setCompleteness] = (0, import_react.useState)(3);
	const [adherence, setAdherence] = (0, import_react.useState)(3);
	const [structure, setStructure] = (0, import_react.useState)(3);
	const [note, setNote] = (0, import_react.useState)("");
	if (!panel) return null;
	const live = panel.status === "live_ok";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		glow: live,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-widest text-accent uppercase",
				children: panel.mode === "simulated" ? "SIMULATED" : panel.status
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mt-1 text-lg",
				children: [
					panel.provider,
					" · ",
					panel.model
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					panel.latencyMs != null ? `Latency ${panel.latencyMs} ms measured` : "Latency not measured",
					" · ",
					"tokens ",
					panel.promptTokens ?? "not supplied",
					"/",
					panel.completionTokens ?? "not supplied",
					" · ",
					panel.costNote
				]
			}),
			panel.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-warn",
				children: panel.error
			}) : null,
			panel.output ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "mt-3 whitespace-pre-wrap text-sm",
				children: panel.output
			}) : null,
			panel.output ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-3",
				variant: "ghost",
				onClick: () => navigator.clipboard.writeText(panel.output ?? ""),
				children: "Copy output"
			}) : null,
			panel.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-2 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "sm:col-span-2 text-xs text-muted",
						children: "Your manual scores. These are not an automated grade."
					}),
					[
						[
							"Accuracy",
							accuracy,
							setAccuracy
						],
						[
							"Completeness",
							completeness,
							setCompleteness
						],
						[
							"Adherence",
							adherence,
							setAdherence
						],
						[
							"Structure",
							structure,
							setStructure
						]
					].map(([label, value, set]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm text-muted",
						children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: inputClass,
							type: "number",
							min: 1,
							max: 5,
							value,
							onChange: (event) => set(Number(event.target.value))
						})]
					}, label)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "sm:col-span-2 text-sm text-muted",
						children: ["Note", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: inputClass,
							value: note,
							onChange: (event) => setNote(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => onScore({
							accuracy,
							completeness,
							adherence,
							structure,
							note
						}),
						children: "Save my scores"
					})
				]
			}) : null
		]
	});
}
function Avatar({ name, url }) {
	if (url) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: url,
		alt: "",
		className: "size-12 rounded-full object-cover"
	});
	const letters = name.trim().slice(0, 2).toUpperCase() || "ST";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex size-12 items-center justify-center rounded-full bg-surface-2 font-display text-sm",
		children: letters
	});
}
function SocialPanel() {
	const [form, setForm] = (0, import_react.useState)(null);
	const [message, setMessage] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getMySocial().then(setForm).catch(() => setForm(null));
	}, []);
	if (!form) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {});
	function set(key, value) {
		setForm((current) => current ? {
			...current,
			[key]: value
		} : current);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg",
			children: "Public identity"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 text-sm text-muted",
			children: [
				"Username ",
				form.username,
				". Learning streak ",
				form.learningStreak,
				" days (longest ",
				form.longestStreak,
				"). Visit streak ",
				form.visitStreak,
				" is separate and does not rank."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 grid gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Display name",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputClass,
						value: form.displayName,
						onChange: (event) => set("displayName", event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Username",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputClass,
						value: form.username,
						onChange: (event) => set("username", event.target.value.toLowerCase())
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Bio",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: inputClass,
						value: form.bio,
						onChange: (event) => set("bio", event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Country, optional",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputClass,
						value: form.country,
						onChange: (event) => set("country", event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "AI specialization",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputClass,
						value: form.specialization,
						onChange: (event) => set("specialization", event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Avatar URL (https only)",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputClass,
						value: form.avatarUrl,
						onChange: (event) => set("avatarUrl", event.target.value),
						placeholder: "Leave blank for initials"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Visibility",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: inputClass,
						value: form.visibility,
						onChange: (event) => set("visibility", event.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "public",
							children: "Public"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "private",
							children: "Private"
						})]
					})
				}),
				[
					["showBadges", "Show badges"],
					["showCertificates", "Show certificates"],
					["showProjects", "Show published projects"],
					["showActivity", "Show learning activity"],
					["showLeaderboard", "Appear on leaderboards"]
				].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: Boolean(form[key]),
						onChange: (event) => set(key, event.target.checked)
					}), label]
				}, key)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => saveSocialProfile({ data: {
						displayName: form.displayName,
						bio: form.bio,
						username: form.username,
						country: form.country,
						specialization: form.specialization,
						avatarUrl: form.avatarUrl,
						visibility: form.visibility,
						showBadges: form.showBadges,
						showCertificates: form.showCertificates,
						showProjects: form.showProjects,
						showActivity: form.showActivity,
						showLeaderboard: form.showLeaderboard
					} }).then((result) => {
						if (!result.ok) {
							setMessage(result.error);
							return;
						}
						setForm(result.profile);
						setMessage("Saved. The public page reads this record back.");
					}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not save.")),
					children: "Save public profile"
				}),
				form.visibility === "public" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/profile/$username",
					params: { username: form.username },
					className: "text-sm text-primary",
					children: ["Open /profile/", form.username]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Private profiles do not publish activity or rankings."
				}),
				message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: message
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base",
					children: "XP ledger"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1 text-sm",
					children: form.history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-muted",
						children: "No ledger rows yet. Older XP remains in the balance but is not rewritten."
					}) : form.history.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums text-muted",
							children: [
								row.xp,
								" · ",
								row.activity
							]
						})]
					}, row.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "text-base",
					children: ["Qualifying days · ", form.timezone]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-wrap gap-2 text-xs",
					children: form.calendar.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-muted",
						children: "No qualifying day yet."
					}) : form.calendar.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-sm bg-surface-2 px-2 py-1 tabular-nums",
						children: [
							day.day,
							" · ",
							day.xp
						]
					}, day.day))
				})
			]
		})
	] });
}
function PublicProfilePage({ username }) {
	const [data, setData] = (0, import_react.useState)(null);
	const [portfolio, setPortfolio] = (0, import_react.useState)([]);
	const [note, setNote] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getPublicProfile({ data: username }).then(setData).catch(() => setData({ found: false }));
		getPublicPortfolio({ data: username }).then(setPortfolio).catch(() => setPortfolio([]));
	}, [username]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Student",
			title: username,
			lede: "Certificates on this page are academy records, not degrees or licenses."
		}),
		!data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data && !data.found ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No public profile uses that username." }) }) : null,
		data && data.found && data.kind === "blocked" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This profile is hidden because one of you blocked the other." }) }) : null,
		data && data.found && data.kind === "private" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [data.displayName, " keeps this profile private."] }) }) : null,
		data && data.found && data.kind === "full" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					glow: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: data.displayName,
								url: data.avatarUrl
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl",
								children: data.displayName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									"@",
									data.username,
									data.country ? ` · ${data.country}` : "",
									data.specialization ? ` · ${data.specialization}` : ""
								]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm",
							children: data.headline || data.bio || "No bio yet."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm tabular-nums",
							children: [
								data.levelTitle,
								" · ",
								data.xp,
								" lifetime XP · ",
								data.learningStreak,
								"-day learning streak · longest ",
								data.longestStreak
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								data.coursesCompleted,
								" courses fully checked. Joined ",
								data.joined ? data.joined.slice(0, 10) : "—",
								". Times are ",
								data.timezone,
								"."
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Achievements"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: data.badges.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Hidden or none yet."
					}) : data.badges.map((badge) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						tone: "ok",
						children: badge.title
					}, badge.achievement_key))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Certificates"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-1 text-sm",
					children: data.certificates.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-muted",
						children: "None issued, or hidden."
					}) : data.certificates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/verify/$number",
						params: { number: item.number },
						className: "text-primary",
						children: [
							item.title,
							" · ",
							item.number
						]
					}) }, item.number))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Learning history"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-1 text-sm",
					children: data.history.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						item.title,
						" · ",
						item.activity
					] }, `${item.created_at}-${index}`))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Projects"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-1 text-sm",
					children: data.projects.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-muted",
						children: "No published practicals."
					}) : data.projects.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item.challenge_slug }, item.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Public portfolio"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-2 text-sm",
					children: portfolio.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-muted",
						children: "No public portfolio entry. Private work stays off this page."
					}) : portfolio.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						item.title,
						" · ",
						item.status,
						item.license ? ` · ${item.license}` : "",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-muted",
							children: item.summary
						})
					] }, item.title))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: "Activity"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-1 text-sm",
						children: data.activity.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-muted",
							children: "No public activity."
						}) : data.activity.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item.title }, item.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedIn, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-muted",
							onClick: () => blockAuthor({ data: data.userId }).then(() => setNote("Blocked.")),
							children: "Block"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-muted",
							onClick: () => reportStudent({ data: {
								username: data.username,
								reason: "Needs moderator review"
							} }).then(() => setNote("Report stored.")),
							children: "Report"
						})]
					}) }),
					note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: note
					}) : null
				] })
			]
		}) : null
	] });
}
function LeaderboardPage() {
	const [period, setPeriod] = (0, import_react.useState)("week");
	const [school, setSchool] = (0, import_react.useState)("");
	const [query, setQuery] = (0, import_react.useState)("");
	const [page, setPage] = (0, import_react.useState)(1);
	const [data, setData] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getLeaderboard({ data: {
			period,
			school,
			page,
			query
		} }).then(setData).catch(() => setData(null));
	}, [
		period,
		school,
		page,
		query
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Rankings",
			title: "Leaderboard",
			lede: "Ranks come from stored XP. Nothing on this page is simulated movement."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 flex flex-wrap gap-2",
			children: [
				"day",
				"week",
				"month",
				"all"
			].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: period === item ? "primary" : "ghost",
				onClick: () => {
					setPeriod(item);
					setPage(1);
				},
				children: item
			}, item))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 grid gap-3 sm:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "School",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: inputClass,
					value: school,
					onChange: (event) => {
						setSchool(event.target.value);
						setPage(1);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Global"
					}), data?.schools.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: item.slug,
						children: item.title
					}, item.slug))]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Search this board",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: inputClass,
					value: query,
					onChange: (event) => {
						setQuery(event.target.value);
						setPage(1);
					},
					placeholder: "Name or username"
				})
			})]
		}),
		!data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-2 text-sm text-muted",
				children: [
					data.label,
					". ",
					data.note
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-4 text-sm text-muted",
				children: [
					data.liveNote,
					" ",
					data.movementNote
				]
			}),
			data.me ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-4 text-sm",
				children: [
					"Your rank on this board: ",
					data.me.rank,
					" · ",
					data.me.xp,
					" XP"
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-4 text-sm text-muted",
				children: "You are not on this board. Private profiles and zero XP in the window stay off it."
			}),
			page === 1 && !query ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-4 grid gap-3 sm:grid-cols-3",
				children: data.podium.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					glow: row.rank === 1,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-accent uppercase",
							children: row.rank === 1 ? "First" : row.rank === 2 ? "Second" : "Third"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-display text-xl",
							children: row.displayName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								"@",
								row.username,
								" · ",
								row.xp,
								" XP"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/profile/$username",
							params: { username: row.username },
							className: "mt-2 inline-flex text-sm text-primary",
							children: "Profile"
						})
					]
				}, row.username))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "space-y-2",
				children: data.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-8 font-display text-lg tabular-nums",
							children: row.rank
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: row.displayName,
							url: row.avatarUrl
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/profile/$username",
								params: { username: row.username },
								className: "font-medium",
								children: row.displayName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted",
								children: [
									"@",
									row.username,
									" · streak ",
									row.streak,
									" · ",
									row.courses,
									" courses · ",
									row.badges,
									" badges"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: row.xp
						})
					]
				}) }) }, row.username))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					disabled: page <= 1,
					onClick: () => setPage((value) => Math.max(1, value - 1)),
					children: "Previous"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					disabled: page * data.pageSize >= data.total,
					onClick: () => setPage((value) => value + 1),
					children: "Next"
				})]
			})
		] })
	] });
}
function SandboxPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudioWorkspace, {}) });
}
function BattlePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Battle, {}) });
}
function Battle() {
	const [data, setData] = (0, import_react.useState)(null);
	const [prompt, setPrompt] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)(null);
	function reload() {
		return getBattle().then(setData);
	}
	(0, import_react.useEffect)(() => {
		reload().catch(() => setData(null));
	}, []);
	const challenge = data?.challenges[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		kicker: "Arena",
		title: "Prompt battle",
		lede: "Everyone sees the same brief. Structural checks are not a grade. XP is awarded only after an instructor approves."
	}), !data || !challenge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			glow: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl",
					children: challenge.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm",
					children: challenge.brief
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						"Rubric ",
						data.rubricVersion,
						". Checks: length, role, output, and an admitted limit. Approval XP is ",
						data.xpOnApproval,
						", taken from policy at award time. ",
						data.note
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: `${inputClass} mt-3 min-h-36`,
					value: prompt,
					onChange: (event) => setPrompt(event.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-3",
					onClick: () => sendBattle({ data: {
						key: challenge.key,
						prompt
					} }).then((result) => {
						setNote(result.ok ? `${result.status}: ${result.points}/${result.max}. ${result.feedback}` : result.error);
						return reload();
					}),
					children: "Submit for review"
				}),
				note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm",
					children: note
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg",
			children: "Your submissions"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2 space-y-2 text-sm",
			children: data.mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "text-muted",
				children: "None yet."
			}) : data.mine.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
				item.status,
				" · structural ",
				item.points,
				"/",
				item.max_points,
				" · ",
				item.feedback
			] }, item.id))
		})] })]
	})] });
}
function ActivityFeed() {
	const [page, setPage] = (0, import_react.useState)(1);
	const [data, setData] = (0, import_react.useState)(null);
	const [drafts, setDrafts] = (0, import_react.useState)({});
	function reload(next = page) {
		return getActivity({ data: next }).then(setData);
	}
	(0, import_react.useEffect)(() => {
		reload(page).catch(() => setData(null));
	}, [page]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl",
				children: "Learning activity"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Only public profiles that allow activity appear. Private assignments are not posted."
			}),
			!data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-3",
				children: data.events.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-sm text-muted",
					children: "No public events yet."
				}) : data.events.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: event.displayName,
							url: event.avatarUrl
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/profile/$username",
							params: { username: event.username },
							className: "font-medium",
							children: event.displayName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted",
							children: [
								event.activity,
								" · ",
								event.createdAt.slice(0, 16).replace("T", " "),
								" UTC"
							]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm",
						children: event.title
					}),
					event.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: event.description
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SignedIn, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "text-primary",
								onClick: () => reactActivity({ data: {
									id: event.id,
									kind: "like"
								} }).then(() => reload()),
								children: ["Like ", event.likes]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "text-primary",
								onClick: () => reactActivity({ data: {
									id: event.id,
									kind: "congratulate"
								} }).then(() => reload()),
								children: ["Congratulate ", event.congratulations]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-muted",
								onClick: () => reportActivityEvent({ data: {
									id: event.id,
									reason: "Needs moderator review"
								} }),
								children: "Report"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-muted",
								onClick: () => navigator.clipboard.writeText(`${window.location.origin}/profile/${event.username}`),
								children: "Copy profile link"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: inputClass,
							value: drafts[event.id] ?? "",
							onChange: (change) => setDrafts({
								...drafts,
								[event.id]: change.target.value
							}),
							placeholder: "Comment"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => commentActivity({ data: {
								id: event.id,
								body: drafts[event.id] ?? ""
							} }).then(() => {
								setDrafts({
									...drafts,
									[event.id]: ""
								});
								return reload();
							}),
							children: "Send"
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-1 text-sm",
						children: event.comments.map((comment) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted",
							children: [comment.author, ": "]
						}), comment.body] }, comment.id))
					})
				] }) }, event.id))
			}),
			data && data.total > page * 15 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-3",
				variant: "ghost",
				onClick: () => setPage((value) => value + 1),
				children: "More"
			}) : null
		]
	});
}
function AdminXpPage() {
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [activity, setActivity] = (0, import_react.useState)("knowledge_check");
	const [xp, setXp] = (0, import_react.useState)("30");
	const [target, setTarget] = (0, import_react.useState)("");
	const [amount, setAmount] = (0, import_react.useState)("10");
	const [reason, setReason] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)(null);
	function reload() {
		return getGamificationAdmin().then(setData);
	}
	(0, import_react.useEffect)(() => {
		reload().catch((reason) => setError(reason instanceof Error ? reason.message : "Not allowed."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "XP and moderation",
			lede: "Policy changes affect future awards only. Past ledger rows stay as written."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							"Execution worker: ",
							data.worker,
							". Realtime push: ",
							data.realtime,
							". Blocked sandbox jobs: ",
							data.blockedJobs,
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-1 text-sm",
						children: data.policy.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.activity }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums",
								children: row.xp
							})]
						}, row.activity))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-2 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: activity,
								onChange: (event) => setActivity(event.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: xp,
								onChange: (event) => setXp(event.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => saveXpPolicy({ data: {
									activity,
									xp: Number(xp)
								} }).then((result) => {
									setNote(result.ok ? "Policy saved." : result.error);
									return reload();
								}),
								children: "Save policy"
							})
						]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: "Manual adjustment"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: target,
								onChange: (event) => setTarget(event.target.value),
								placeholder: "Student user id"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: amount,
								onChange: (event) => setAmount(event.target.value),
								placeholder: "Amount"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: reason,
								onChange: (event) => setReason(event.target.value),
								placeholder: "Reason, stored on the ledger"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => grantXp({ data: {
									userId: target,
									amount: Number(amount),
									reason
								} }).then((result) => {
									setNote(result.ok ? "Adjustment written." : result.error);
									return reload();
								}),
								children: "Adjust XP"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-1 text-sm",
						children: data.adjustments.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							row.user_id,
							" · ",
							row.xp,
							" · ",
							row.title
						] }, row.id))
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Prompt battles awaiting review"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-3 text-sm",
					children: data.battles.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-muted",
						children: "None."
					}) : data.battles.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Structural ",
							row.points,
							"/",
							row.max_points,
							". Not a grade."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "mt-1 whitespace-pre-wrap text-xs",
							children: row.prompt
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => decideBattle({ data: {
									id: row.id,
									approve: true
								} }).then(() => reload()),
								children: "Approve"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								onClick: () => decideBattle({ data: {
									id: row.id,
									approve: false
								} }).then(() => reload()),
								children: "Reject"
							})]
						})
					] }, row.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Reports"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-2 space-y-2 text-sm",
					children: [data.activityReports.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"Activity ",
						row.event_id,
						": ",
						row.reason,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-primary",
							onClick: () => hideActivityEvent({ data: row.event_id }).then(() => reload()),
							children: "Hide"
						})
					] }, `a${row.id}`)), data.profileReports.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"Profile ",
						row.target_user_id,
						": ",
						row.reason
					] }, `p${row.id}`))]
				})] }),
				note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: note
				}) : null
			]
		}) : null
	] });
}
//#endregion
export { PublicProfilePage as a, LeaderboardPage as i, AdminXpPage as n, SandboxPage as o, BattlePage as r, SocialPanel as s, ActivityFeed as t };
