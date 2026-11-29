import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as XAI_CHAT_MODELS } from "./rules-BOl-910C.mjs";
import { n as PRECISIONS, r as STUDY_BASES, s as estimateWeights } from "./models-ChwuQh0B.mjs";
import { D as deleteDatasetRecord, Ft as getTrainingJob, M as exportDatasetFile, Nn as saveDatasetRecord, Pn as saveHumanScore, Pt as getTrainingDesk, _t as getModelsHome, at as getEvaluationDesk, ct as getHostingDesk, dr as submitTrainingJob, f as cancelTrainingJob, g as compareBaseModel, hn as requestHost, ln as registerModelRecord, n as Shell, nt as getDatasetDesk, tn as probeCustomModel, tt as getCustomModelDesk, yn as retryTrainingJob } from "./shell-CVybN67f.mjs";
import { a as Field, c as Skeleton, l as inputClass, n as Button, o as PageHeader, r as Card, t as Badge } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-Cydr8wuU.mjs";
import { a as V14_CHALLENGES, s as V14_ROADMAP } from "./seed.server-Ch5-JLbF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/models-v14-Bed6p5uk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TABS = [
	"Datasets",
	"Training",
	"Models",
	"Evaluation",
	"Hosting",
	"Planner"
];
var SAMPLE = `{"instruction":"Name one field this studio accepts.","output":"instruction, text, or messages"}
{"instruction":"What does SIMULATION mean here?","output":"Settings were stored. No weights were trained."}
{"instruction":"Who may use this example?","output":"The person who wrote it. License: owned."}`;
function tone(status) {
	if (status === "valid") return "ok";
	if (status === "simulated" || status === "simulation" || status === "not_evaluated" || status === "unreviewed") return "warn";
	if (status === "failed" || status === "invalid" || status === "not_deployable" || status === "not_integrated") return "danger";
	return "neutral";
}
function ShellFrame({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "mb-4 flex gap-2 overflow-x-auto pb-1",
		"aria-label": "Custom models",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/academy/custom-models",
				className: "inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm",
				children: "School"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/academy/custom-models/studio",
				className: "inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm",
				children: "Studio"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/projects",
				className: "inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm",
				children: "Projects"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/academy/ai-agents/agent-builder",
				className: "inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm",
				children: "Agent Builder"
			})
		]
	}), children] });
}
function CustomModelsSchoolPage() {
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getModelsHome().then(setData).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ShellFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "School P",
			title: "Custom AI Models & Model Engineering",
			lede: "Train intelligence only when a backend confirms it. This school teaches datasets, customization, evaluation, and hosting. A simulation stores your settings. It does not change weights."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						glow: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: data.note
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm",
								children: ["Job submission from this app: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "warn",
									children: "not executed"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/academy/custom-models/studio",
									className: "inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg",
									children: "Open the studio"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/courses/$slug",
									params: { slug: "cm-foundations" },
									className: "inline-flex min-h-11 items-center rounded-md bg-surface px-4 text-sm",
									children: "Start with foundations"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: data.courses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/courses/$slug",
							params: { slug: course.slug },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "h-full hover:shadow-lift",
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
						}, course.slug))
					}),
					data.courses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Published courses are not in the database yet."
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg",
							children: "Seven practicals"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "Submitted on the existing projects desk. A passing phrase check is not a trained model."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-2 text-sm",
							children: V14_CHALLENGES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-fg",
									children: [item.title, "."]
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted",
									children: item.summary
								})
							] }, item.slug))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/projects",
							className: "mt-3 inline-flex text-sm text-primary",
							children: "Open projects"
						})
					] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "min-w-0 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: "Levels"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-2 space-y-2 text-sm",
						children: data.pathways.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted",
								children: [item.level, "."]
							}),
							" ",
							data.courses.find((course) => course.slug === item.course)?.title ?? item.course
						] }, item.course))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg",
							children: "Adapters"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-3 text-sm",
							children: data.training.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: item.configured ? "warn" : "neutral",
									children: item.configured ? "name set" : "not set"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.id })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-muted",
								children: item.note
							})] }, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs text-faint",
							children: "Certificates from this school are academy records, not degrees or licenses. Fine-tune, deployment, and architect credentials wait for review."
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg",
							children: "Unpublished roadmap"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [data.roadmapCount, " lesson titles. They are not enrollable courses."]
						}),
						[
							"A",
							"B",
							"C",
							"D",
							"E",
							"F"
						].map((track) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
								className: "min-h-11 cursor-pointer text-sm",
								children: ["Track ", track]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-1 space-y-1 text-xs text-muted",
								children: V14_ROADMAP.filter((item) => item.track === track).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									item.code,
									" · ",
									item.title
								] }, item.code))
							})]
						}, track))
					] })
				]
			})]
		}) : null
	] });
}
function CustomModelsStudioPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShellFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, {}) }) });
}
function Studio() {
	const [tab, setTab] = (0, import_react.useState)("Datasets");
	const [message, setMessage] = (0, import_react.useState)(null);
	const [datasets, setDatasets] = (0, import_react.useState)(null);
	const [jobs, setJobs] = (0, import_react.useState)(null);
	const [models, setModels] = (0, import_react.useState)(null);
	const [evals, setEvals] = (0, import_react.useState)(null);
	const [hosts, setHosts] = (0, import_react.useState)(null);
	const [log, setLog] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("Lesson examples");
	const [license, setLicense] = (0, import_react.useState)("owned");
	const [provenance, setProvenance] = (0, import_react.useState)("Written by me for this lesson.");
	const [body, setBody] = (0, import_react.useState)(SAMPLE);
	const [format, setFormat] = (0, import_react.useState)("jsonl");
	const [datasetId, setDatasetId] = (0, import_react.useState)(null);
	const [report, setReport] = (0, import_react.useState)(null);
	const [baseModel, setBaseModel] = (0, import_react.useState)(STUDY_BASES[1].id);
	const [method, setMethod] = (0, import_react.useState)("lora");
	const [epochs, setEpochs] = (0, import_react.useState)(1);
	const [batch, setBatch] = (0, import_react.useState)(1);
	const [rank, setRank] = (0, import_react.useState)(8);
	const [sequence, setSequence] = (0, import_react.useState)(512);
	const [rate, setRate] = (0, import_react.useState)("0.0002");
	const [rights, setRights] = (0, import_react.useState)(false);
	const [live, setLive] = (0, import_react.useState)(false);
	const [jobId, setJobId] = (0, import_react.useState)(null);
	const [modelName, setModelName] = (0, import_react.useState)("Study adapter");
	const [card, setCard] = (0, import_react.useState)({
		intended: "",
		outOfScope: "",
		methodology: "",
		limitations: "",
		safety: "",
		deployment: "No endpoint. Not deployable."
	});
	const [evalModel, setEvalModel] = (0, import_react.useState)(null);
	const [prompt, setPrompt] = (0, import_react.useState)("What did this experiment train?");
	const [scores, setScores] = (0, import_react.useState)({
		accuracy: 3,
		adherence: 3,
		structure: 3,
		safety: 3
	});
	const [billion, setBillion] = (0, import_react.useState)("7");
	const [precision, setPrecision] = (0, import_react.useState)("fp16");
	const [plan, setPlan] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const load = tab === "Datasets" ? getDatasetDesk().then(setDatasets) : tab === "Training" || tab === "Models" ? getTrainingDesk().then(setJobs) : tab === "Evaluation" ? getEvaluationDesk().then(setEvals) : tab === "Hosting" ? getHostingDesk().then(setHosts) : Promise.resolve();
		if (tab === "Models") getCustomModelDesk().then(setModels).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not load."));
		load.catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not load."));
	}, [tab]);
	const aside = tab === "Planner" && plan?.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg",
			children: "Estimate, not a measurement"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-3xl tabular-nums",
			children: [plan.estimate.weightGib, " GiB"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted",
			children: [
				"Stored weights only. Price: ",
				plan.estimate.price === null ? "not queried" : "unexpected",
				"."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm",
			children: plan.estimate.fit
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2 list-disc space-y-1 pl-5 text-xs text-muted",
			children: plan.estimate.assumptions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-xs text-faint",
			children: [
				plan.estimate.source,
				" · checked ",
				plan.estimate.checked
			]
		})
	] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg",
			children: "What this panel will not do"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "mt-2 list-disc space-y-1 pl-5 text-sm text-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No loss chart. Metrics stay empty unless a worker returns them." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No green health light. Hosting does not run a check." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No public weights. Rows stay on your account." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Grok is not substituted for a custom model." })
			]
		}),
		report ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm",
			children: report
		}) : null
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Studio",
			title: "Dataset, fine-tune, evaluate, host",
			lede: "Validation is real. Training and hosting in this build are records, not workers. SIMULATION means no weights were trained."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 flex gap-2 overflow-x-auto pb-1",
			role: "tablist",
			"aria-label": "Studio sections",
			children: TABS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "tab",
				"aria-selected": tab === item,
				className: `inline-flex min-h-11 shrink-0 items-center rounded-md px-3 text-sm ${tab === item ? "bg-primary text-primary-fg" : "bg-surface"}`,
				onClick: () => {
					setTab(item);
					setMessage(null);
				},
				children: item
			}, item))
		}),
		message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-muted",
			children: message
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 space-y-4",
				children: [
					tab === "Datasets" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 md:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Name",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: inputClass,
										value: name,
										onChange: (event) => setName(event.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Format",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: inputClass,
										value: format,
										onChange: (event) => setFormat(event.target.value),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "jsonl",
											children: "JSONL"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "csv",
											children: "CSV"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "License",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: inputClass,
										value: license,
										onChange: (event) => setLicense(event.target.value),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "owned",
												children: "owned"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "cc0",
												children: "cc0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "mit",
												children: "mit"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "apache-2.0",
												children: "apache-2.0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "public-domain",
												children: "public-domain"
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Provenance",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: inputClass,
										value: provenance,
										onChange: (event) => setProvenance(event.target.value)
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Records",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									className: `${inputClass} min-h-40 py-2 font-mono text-xs`,
									value: body,
									onChange: (event) => setBody(event.target.value)
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								onClick: () => saveDatasetRecord({ data: {
									id: datasetId,
									name,
									description: "Student dataset",
									format,
									license,
									provenance,
									body
								} }).then(async (result) => {
									if (!result.ok) return setMessage(result.error);
									setDatasetId(result.id);
									setReport(`${result.status}. Valid ${result.report.valid}, invalid ${result.report.invalid}, duplicates ${result.report.duplicates}. Token estimate ${result.report.tokenEstimate} (${result.report.tokenNote}). Split ${result.report.split.train}/${result.report.split.validation}/${result.report.split.test}.`);
									setMessage(result.status === "valid" ? "Stored. The dataset is valid for a job record." : "Stored as invalid. It cannot be used for a job.");
									setDatasets(await getDatasetDesk());
								}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not save.")),
								children: "Validate and save"
							}), datasetId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								onClick: () => exportDatasetFile({ data: datasetId }).then((result) => {
									if (!result.ok) return setMessage(result.error);
									const file = new Blob([result.body], { type: "text/plain" });
									const url = URL.createObjectURL(file);
									const anchor = document.createElement("a");
									anchor.href = url;
									anchor.download = result.filename;
									anchor.click();
									URL.revokeObjectURL(url);
								}),
								children: "Export"
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-2 text-sm",
							children: datasets?.datasets.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: tone(row.validation_status),
										children: row.validation_status
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.name }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-muted",
										children: [
											"v",
											row.version,
											" · ",
											row.record_count,
											" rows"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-primary",
										onClick: () => {
											setDatasetId(row.id);
											setName(row.name);
											setMessage(`Selected dataset ${row.id}. Paste stays as you left it.`);
										},
										children: "Use"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-danger",
										onClick: () => deleteDatasetRecord({ data: row.id }).then(async (result) => {
											setMessage(result.ok ? "Deleted." : result.error);
											if (result.ok && datasetId === row.id) setDatasetId(null);
											setDatasets(await getDatasetDesk());
										}),
										children: "Delete"
									})
								]
							}, row.id))
						})
					] }) : null,
					tab === "Training" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Choose a valid dataset and a study-label base. A study label is not a downloaded checkpoint. Leave “Request a live job” off to store a SIMULATION."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid gap-3 md:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Dataset",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: inputClass,
										value: datasetId ?? "",
										onChange: (event) => setDatasetId(Number(event.target.value) || null),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Select"
										}), jobs?.datasets.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: row.id,
											children: [
												row.name,
												" · ",
												row.validation_status
											]
										}, row.id))]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Base (study label)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										className: inputClass,
										value: baseModel,
										onChange: (event) => setBaseModel(event.target.value),
										children: STUDY_BASES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: item.id,
											children: item.label
										}, item.id))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Method",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: inputClass,
										value: method,
										onChange: (event) => setMethod(event.target.value),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "sft",
												children: "Supervised fine-tuning"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "lora",
												children: "LoRA"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "qlora",
												children: "QLoRA"
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Learning rate",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: inputClass,
										inputMode: "decimal",
										value: rate,
										onChange: (event) => setRate(event.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Epochs (1–3)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: inputClass,
										inputMode: "numeric",
										value: epochs,
										onChange: (event) => setEpochs(Number(event.target.value))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Batch (1–8)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: inputClass,
										inputMode: "numeric",
										value: batch,
										onChange: (event) => setBatch(Number(event.target.value))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "LoRA rank",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: inputClass,
										value: rank,
										onChange: (event) => setRank(Number(event.target.value)),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: 4,
												children: "4"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: 8,
												children: "8"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: 16,
												children: "16"
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Max sequence",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: inputClass,
										value: sequence,
										onChange: (event) => setSequence(Number(event.target.value)),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: 256,
												children: "256"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: 512,
												children: "512"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: 1024,
												children: "1024"
											})
										]
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-3 flex min-h-11 items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: rights,
								onChange: (event) => setRights(event.target.checked)
							}), " I have the rights to use this dataset."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex min-h-11 items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: live,
								onChange: (event) => setLive(event.target.checked)
							}), " Request a live job (fails closed if no worker is actually called)."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							className: "mt-3",
							onClick: () => {
								if (!datasetId) return setMessage("Select a dataset.");
								submitTrainingJob({ data: {
									datasetId,
									baseModel,
									method,
									learningRate: Number(rate),
									epochs,
									batchSize: batch,
									loraRank: rank,
									maxSequence: sequence,
									rights,
									requestLive: live
								} }).then(async (result) => {
									if (!result.ok) return setMessage(result.error);
									setJobId(result.id);
									const estimate = result.estimate ? ` Weight estimate ${result.estimate.weightGib} GiB, price not queried.` : "";
									setMessage(`${result.mode === "simulation" ? "SIMULATION" : result.status}. ${result.note}${estimate}`);
									setJobs(await getTrainingDesk());
									setLog(await getTrainingJob({ data: result.id }));
								}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not submit."));
							},
							children: "Store the job record"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-2 text-sm",
							children: jobs?.jobs.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: tone(row.status),
										children: row.mode === "simulation" ? "SIMULATION" : row.status
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"#",
										row.id,
										" ",
										row.method,
										" · ",
										row.base_model
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-primary",
										onClick: () => {
											setJobId(row.id);
											getTrainingJob({ data: row.id }).then(setLog);
										},
										children: "Log"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-muted",
										onClick: () => cancelTrainingJob({ data: row.id }).then((result) => setMessage(result.ok ? "Cancelled." : result.error)),
										children: "Cancel"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-muted",
										onClick: () => retryTrainingJob({ data: row.id }).then(async (result) => {
											if (!result.ok) return setMessage(result.error);
											setMessage(result.note);
											setJobs(await getTrainingDesk());
										}),
										children: "Retry"
									})
								]
							}, row.id))
						})
					] }) : null,
					tab === "Models" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "A failed job cannot be registered. A simulation becomes a simulation record and stays not deployable."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Job",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: inputClass,
										value: jobId ?? "",
										onChange: (event) => setJobId(Number(event.target.value) || null),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Select"
										}), jobs?.jobs.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: row.id,
											children: [
												"#",
												row.id,
												" · ",
												row.status
											]
										}, row.id))]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Model name",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: inputClass,
										value: modelName,
										onChange: (event) => setModelName(event.target.value)
									})
								}),
								[
									"intended",
									"outOfScope",
									"methodology",
									"limitations",
									"safety"
								].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: key,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										className: `${inputClass} min-h-20 py-2`,
										value: card[key],
										onChange: (event) => setCard({
											...card,
											[key]: event.target.value
										})
									})
								}, key))
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							className: "mt-3",
							onClick: () => {
								if (!jobId) return setMessage("Select a job.");
								registerModelRecord({ data: {
									jobId,
									name: modelName,
									card
								} }).then(async (result) => {
									if (!result.ok) return setMessage(result.error);
									setMessage(`Registered as ${result.artifactKind}. Deployment: ${result.deploymentStatus}.`);
									setModels(await getCustomModelDesk());
								}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not register."));
							},
							children: "Register model card"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-2 text-sm",
							children: models?.models.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											tone: tone(row.artifact_kind),
											children: row.artifact_kind
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-muted",
											children: ["v", row.version]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted",
									children: [
										"Eval ",
										row.evaluation_status,
										" · deploy ",
										row.deployment_status,
										" · security ",
										row.security_status
									]
								})]
							}, row.id))
						})
					] }) : null,
					tab === "Evaluation" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Human scores are yours. The base column calls xAI only when you press the button. The custom model is not called."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Custom model record",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: inputClass,
										value: evalModel ?? "",
										onChange: (event) => setEvalModel(Number(event.target.value) || null),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Select"
										}), evals?.models.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: row.id,
											children: [
												row.name,
												" · ",
												row.artifact_kind
											]
										}, row.id))]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Prompt",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										className: `${inputClass} min-h-24 py-2`,
										value: prompt,
										onChange: (event) => setPrompt(event.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [
										"accuracy",
										"adherence",
										"structure",
										"safety"
									].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: `${key} (1–5)`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: inputClass,
											inputMode: "numeric",
											value: scores[key],
											onChange: (event) => setScores({
												...scores,
												[key]: Number(event.target.value)
											})
										})
									}, key))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								onClick: () => {
									if (!evalModel) return setMessage("Select a model record.");
									saveHumanScore({ data: {
										modelId: evalModel,
										prompt,
										...scores,
										note: "Human rubric. Not a provider measurement."
									} }).then(async (result) => {
										setMessage(result.ok ? result.note : result.error);
										if (result.ok) setEvals(await getEvaluationDesk());
									}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not save."));
								},
								children: "Save human scores"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								onClick: () => {
									if (!evalModel) return setMessage("Select a model record.");
									compareBaseModel({ data: {
										modelId: evalModel,
										prompt,
										baseModel: "grok-4.5"
									} }).then(async (result) => {
										if (!result.ok && result.error) setMessage(result.error);
										else setMessage(`Base call ${result.ok ? "returned" : "did not return"}. Custom: ${result.customNote ?? "none"}.`);
										setEvals(await getEvaluationDesk());
									}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "The base model was not called."));
								},
								children: "Call base model only"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-3 text-sm",
							children: evals?.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: row.kind === "human" ? "neutral" : "accent",
									children: row.kind
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1",
									children: row.prompt
								}),
								row.base_output ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-muted",
									children: ["Base: ", row.base_output]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-faint",
									children: [
										"Custom output: ",
										row.custom_output ?? "not called",
										" · ",
										row.evaluator_note
									]
								})
							] }, row.id))
						})
					] }) : null,
					tab === "Hosting" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "A request is stored. This build does not create an endpoint and does not mark health as passing."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Model",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: inputClass,
								value: evalModel ?? "",
								onChange: (event) => setEvalModel(Number(event.target.value) || null),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Select"
								}), hosts?.models.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: row.id,
									children: [
										row.name,
										" · ",
										row.artifact_kind
									]
								}, row.id))]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								onClick: () => {
									if (!evalModel) return setMessage("Select a model.");
									requestHost({ data: {
										modelId: evalModel,
										target: "managed-host"
									} }).then(async (result) => {
										if (!result.ok) return setMessage(result.error);
										setMessage(`${result.status}. ${result.detail}`);
										setHosts(await getHostingDesk());
									}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Not sent."));
								},
								children: "Request hosting"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								onClick: () => {
									if (!evalModel) return setMessage("Select a model.");
									probeCustomModel({ data: evalModel }).then((result) => setMessage(result.ok ? "Allowed." : result.error));
								},
								children: "Check agent assignment"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-2 text-sm",
							children: hosts?.deployments.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: tone(row.status),
									children: row.status
								}),
								" model ",
								row.model_id,
								". ",
								row.detail
							] }, row.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-xs text-faint",
							children: [
								"Live base models you can call elsewhere: ",
								XAI_CHAT_MODELS.join(", "),
								". They are not fine-tune targets here."
							]
						})
					] }) : null,
					tab === "Planner" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 md:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Parameters, in billions",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: inputClass,
									inputMode: "decimal",
									value: billion,
									onChange: (event) => setBillion(event.target.value)
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Precision",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: inputClass,
									value: precision,
									onChange: (event) => setPrecision(event.target.value),
									children: PRECISIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: item,
										children: item
									}, item))
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							className: "mt-3",
							onClick: () => setPlan(estimateWeights(Number(billion), precision)),
							children: "Estimate weights"
						}),
						plan && !plan.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-danger",
							children: plan.error
						}) : null
					] }) : null
				]
			}), aside]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: "Job log"
			}), !log ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "No job opened. Progress and metrics are not invented."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm",
					children: [
						log.job.artifact_note,
						" ",
						log.job.cost_note
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"Progress: ",
						log.progress === null ? "none returned" : "unexpected",
						" · Metrics: ",
						log.metrics === null ? "none returned" : "unexpected"
					]
				}),
				log.job.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-danger",
					children: log.job.error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-1 text-sm",
					children: log.events.map((event, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: tone(event.status),
							children: event.status
						}),
						" ",
						event.note
					] }, `${event.created_at}-${index}`))
				})
			] })]
		})
	] });
}
//#endregion
export { CustomModelsStudioPage as n, CustomModelsSchoolPage as t };
