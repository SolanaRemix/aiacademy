import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { I as promptStructure } from "./rules-BOl-910C.mjs";
import { $n as scoreTemplate, cr as storePrompt, dt as getLab, j as executePrompt, n as Shell, x as copyTemplate } from "./shell-CVybN67f.mjs";
import { a as Field, c as Skeleton, l as inputClass, n as Button, o as PageHeader, r as Card, t as Badge } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-Cydr8wuU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lab-DzVz3xLX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MODES = [
	"beginner",
	"professional",
	"expert",
	"developer",
	"agent"
];
function LabPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {}) });
}
function Body() {
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("All");
	const [mode, setMode] = (0, import_react.useState)("professional");
	const [role, setRole] = (0, import_react.useState)("Staff advisor");
	const [objective, setObjective] = (0, import_react.useState)("");
	const [context, setContext] = (0, import_react.useState)("");
	const [input, setInput] = (0, import_react.useState)("");
	const [constraints, setConstraints] = (0, import_react.useState)("Use only the supplied material. Say unknown when it is silent.");
	const [output, setOutput] = (0, import_react.useState)("");
	const [examples, setExamples] = (0, import_react.useState)("");
	const [evaluation, setEvaluation] = (0, import_react.useState)("");
	const [safety, setSafety] = (0, import_react.useState)("Do not request secrets. Do not claim this prompt works on every model.");
	const [title, setTitle] = (0, import_react.useState)("Untitled prompt");
	const [savedId, setSavedId] = (0, import_react.useState)(void 0);
	const [note, setNote] = (0, import_react.useState)(null);
	const [run, setRun] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [approachA, setApproachA] = (0, import_react.useState)("Role: reviewer. Output: a short brief. If a number is not in the source, write unknown.");
	const [approachB, setApproachB] = (0, import_react.useState)("Write something smart about AI.");
	const scoreA = (0, import_react.useMemo)(() => promptStructure(approachA), [approachA]);
	const scoreB = (0, import_react.useMemo)(() => promptStructure(approachB), [approachB]);
	function reload() {
		return getLab().then(setData);
	}
	(0, import_react.useEffect)(() => {
		reload().catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	const composed = (0, import_react.useMemo)(() => {
		return [
			`Mode: ${mode}`,
			`Role: ${role}`,
			`Objective: ${objective}`,
			`Context: ${context}`,
			`Input: ${input}`,
			`Constraints: ${constraints}`,
			`Required output: ${output}`,
			examples ? `Examples: ${examples}` : "",
			evaluation ? `Evaluation: ${evaluation}` : "",
			`Safety: ${safety}`
		].filter(Boolean).join("\n");
	}, [
		mode,
		role,
		objective,
		context,
		input,
		constraints,
		output,
		examples,
		evaluation,
		safety
	]);
	const categories = ["All", ...new Set(data?.templates.map((template) => template.category) ?? [])];
	const templates = (data?.templates ?? []).filter((template) => (category === "All" || template.category === category) && `${template.name} ${template.purpose}`.toLowerCase().includes(query.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Practice lab",
			title: "Prompt laboratory",
			lede: "Build a prompt, compare two approaches on structure, and run only the configured xAI model. Other providers are listed so you can see they are not simulated."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mb-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm",
				children: "The side-by-side studio runs the same prompt on up to four panels. Only a configured provider returns a live answer."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/sandbox",
				className: "mt-3 inline-flex min-h-11 items-center text-sm text-primary",
				children: "Open the prompt and code studio"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "mb-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Model for a live run",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: inputClass,
						value: "grok-4.5",
						onChange: () => void 0,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "grok-4.5",
							children: "grok-4.5 — academy runner"
						})
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "pb-2 text-sm text-muted",
					children: "OpenAI, Gemini, Claude, DeepSeek, and Copilot stay in the model center as source links. This lab will not invent their replies."
				})]
			})
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: MODES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: `min-h-11 rounded-md px-3 text-sm ${mode === item ? "bg-primary text-primary-fg" : "bg-surface-2 text-muted"}`,
					onClick: () => setMode(item),
					children: item
				}, item))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-3",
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
						label: "Role",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: inputClass,
							value: role,
							onChange: (event) => setRole(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Objective",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: inputClass,
							value: objective,
							onChange: (event) => setObjective(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Context",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: inputClass,
							value: context,
							onChange: (event) => setContext(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Input",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: inputClass,
							value: input,
							onChange: (event) => setInput(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Constraints",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: inputClass,
							value: constraints,
							onChange: (event) => setConstraints(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Required output",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: inputClass,
							value: output,
							onChange: (event) => setOutput(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Examples",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: inputClass,
							value: examples,
							onChange: (event) => setExamples(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Evaluation criteria",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: inputClass,
							value: evaluation,
							onChange: (event) => setEvaluation(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Safety rules",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: inputClass,
							value: safety,
							onChange: (event) => setSafety(event.target.value)
						})
					})
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: "Composed prompt"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "mt-3 overflow-x-auto whitespace-pre-wrap text-sm text-muted",
						children: composed
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: busy || composed.length < 8,
							onClick: () => {
								setBusy(true);
								storePrompt({ data: {
									id: savedId,
									title,
									body: composed,
									mode
								} }).then((result) => {
									if (result.ok) {
										setSavedId(result.id);
										setNote(`Saved as version ${result.version}.`);
										return reload();
									}
									setNote(result.error);
								}).catch((reason) => setNote(reason instanceof Error ? reason.message : "Save failed.")).finally(() => setBusy(false));
							},
							children: "Save private prompt"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							disabled: busy || composed.length < 8,
							onClick: () => {
								setBusy(true);
								setRun(null);
								executePrompt({ data: composed }).then((result) => setRun(result.ok ? `xAI · ${result.model}\n\n${result.text}` : result.error)).catch((reason) => setRun(reason instanceof Error ? reason.message : "Run failed.")).finally(() => setBusy(false));
							},
							children: "Run with Grok"
						})]
					}),
					note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: note
					}) : null,
					run ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm whitespace-pre-wrap",
						children: run
					}) : null
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Recent runs"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-2 text-sm text-muted",
					children: (data?.runs ?? []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						item.provider,
						" · ",
						item.model,
						": ",
						item.error ?? item.output?.slice(0, 140)
					] }, item.id))
				})] })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl",
					children: "Prompt Battle Arena"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Same task for both drafts: explain a model limit without inventing a context window. The score is a structural checklist, not a judgment of which answer a model would prefer."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid gap-3 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-lg",
							children: [
								"Approach A · ",
								scoreA.points,
								"/",
								scoreA.max
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${inputClass} mt-3 min-h-32`,
							value: approachA,
							onChange: (event) => setApproachA(event.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-1 text-sm",
							children: scoreA.checks.map((check) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: check.ok ? "text-ok" : "text-warn",
								children: [
									check.ok ? "Met" : "Missing",
									" · ",
									check.label
								]
							}, check.key))
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-lg",
							children: [
								"Approach B · ",
								scoreB.points,
								"/",
								scoreB.max
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${inputClass} mt-3 min-h-32`,
							value: approachB,
							onChange: (event) => setApproachB(event.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-1 text-sm",
							children: scoreB.checks.map((check) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: check.ok ? "text-ok" : "text-warn",
								children: [
									check.ok ? "Met" : "Missing",
									" · ",
									check.label
								]
							}, check.key))
						})
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: scoreA.points === scoreB.points ? "Structural tie. Neither draft wins." : scoreA.points > scoreB.points ? "Approach A meets more structural checks." : "Approach B meets more structural checks."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl",
				children: "Coding and build assignments"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid gap-3 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/studio/$slug",
					params: { slug: "json-result" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg",
						children: "Specify a JSON result"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "A practical that requires a validation step. Feedback comes from the server check."
					})] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/studio/$slug",
					params: { slug: "builder-review" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg",
						children: "Builder production review"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Name one builder and its authorization limits. Requires the professional plan."
					})] })
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl",
					children: "Template dictionary"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: `${inputClass} max-w-xs`,
						placeholder: "Search",
						value: query,
						onChange: (event) => setQuery(event.target.value)
					}), categories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md bg-surface-2 px-3 text-sm",
						onClick: () => setCategory(item),
						children: item
					}, item))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-3 md:grid-cols-2",
					children: templates.map((template) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: template.category }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								tone: "accent",
								children: template.skill_level
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 text-lg",
							children: template.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: template.purpose
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm",
							children: template.instructions
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs text-faint",
							children: ["Inputs: ", template.required_inputs]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-faint",
							children: ["Output: ", template.expected_output]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs text-muted",
							children: ["Compatible: ", template.compatible]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-faint",
							children: [
								"v",
								template.version,
								" · ",
								template.author_name,
								" · reviewed ",
								template.reviewed_on ?? "—",
								" · ",
								template.rating_count ? `${(template.rating_sum / template.rating_count).toFixed(1)} / 5` : "unrated"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									onClick: () => {
										setTitle(template.name);
										setObjective(template.purpose);
										setOutput(template.expected_output);
										setConstraints(template.instructions);
									},
									children: "Load into builder"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "quiet",
									onClick: () => copyTemplate({ data: template.id }).then(() => reload()),
									children: "Duplicate"
								}),
								[
									1,
									2,
									3,
									4,
									5
								].map((stars) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-11 px-2 text-sm text-muted",
									onClick: () => scoreTemplate({ data: {
										id: template.id,
										stars
									} }).then(() => reload()),
									children: stars
								}, stars))
							]
						})
					] }, template.id))
				})
			]
		})
	] });
}
var SplitComponent = LabPage;
//#endregion
export { SplitComponent as component };
