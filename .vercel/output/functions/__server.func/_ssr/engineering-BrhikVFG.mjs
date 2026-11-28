import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { An as saveKnowledgeDocument, B as getAdminEngineering, Bn as saveTuningPlan, Cn as saveAgentConfig, Ft as getWorkflow, It as getWorkflowDesk, Qn as startTeam, Qt as proposeCurriculumUpdate, Sn as runWorkflowGraph, U as getAgent, W as getAgentDesk, Wn as saveWorkflowGraph, _n as runAgentTest, an as removeKnowledge, c as askKnowledgeCollection, ct as getKnowledgeDesk, er as stopWorkflowRun, jt as getTuningDesk, kn as saveKnowledgeCollection, mt as getModelOps, n as Shell, rt as getEngineeringHome, s as approveWorkflowNode, v as copyAgent } from "./shell-D5CwQKQl.mjs";
import { a as Field, c as Skeleton, i as Empty, l as inputClass, n as Button, o as PageHeader, r as Card, t as Badge } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-R1rUgBhH.mjs";
import { a as AdminFrame } from "./admin-BHpadGAs.mjs";
import { r as AGENT_TEMPLATES } from "./agents.server-pCLf-vjG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/engineering-BrhikVFG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LINKS = [
	["/academy/ai-agents", "School"],
	["/academy/ai-agents/curriculum", "Curriculum"],
	["/academy/ai-agents/classroom", "Classroom"],
	["/academy/ai-agents/projects", "Projects"],
	["/academy/ai-agents/agent-builder", "Agent Builder"],
	["/academy/ai-agents/visual", "Visual"],
	["/academy/ai-agents/marketplace", "Marketplace"],
	["/academy/ai-agents/workflows", "Multi-Agent"],
	["/academy/ai-agents/model-engineering", "Model Lab"],
	["/academy/ai-agents/model-playground", "Playground"],
	["/academy/ai-agents/knowledge-studio", "Knowledge"],
	["/academy/ai-agents/deployment-lab", "Deployment"]
];
function Frame({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "mb-4 flex gap-2 overflow-x-auto pb-1",
		"aria-label": "Agents school",
		children: LINKS.map(([to, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to,
			className: "inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm text-fg",
			children: label
		}, to))
	}), children] });
}
function useHome() {
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getEngineeringHome().then(setData).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	return {
		data,
		error
	};
}
function AgentsSchoolPage() {
	const { data, error } = useHome();
	const next = data?.progress.find((row) => row.enrolled && row.done < row.total) ?? data?.progress.find((row) => row.done < row.total);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "School O",
			title: "AI Agents & Model Engineering",
			lede: "Learn AI. Build agents. Engineer intelligence. Live model calls use only a configured provider. Unpublished catalog codes are listed as a roadmap, not as courses."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data?.school ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap gap-2",
				children: [
					next ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/courses/$slug",
						params: { slug: next.slug },
						className: "inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg",
						children: "Continue learning"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/courses/$slug",
						params: { slug: "agent-development" },
						className: "inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg",
						children: "Start learning"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/academy/ai-agents/agent-builder",
						className: "inline-flex min-h-11 items-center rounded-md bg-surface px-4 text-sm",
						children: "Open Agent Builder"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/academy/ai-agents/visual",
						search: { flow: 0 },
						className: "inline-flex min-h-11 items-center rounded-md bg-surface px-4 text-sm",
						children: "Visual builder"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Outcomes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-2 list-disc space-y-1 pl-5 text-sm text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Tell a product, an API identifier, and an open-weight file apart." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Save a private agent, version the instructions, and read a real trace." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Run a sequential team that pauses for approval." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Retrieve from your own notes. The ranker is local-hash-embed-v1, not a neural embedding." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Write a production review that does not invent cost or a deployment." })
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: "Time and prerequisites"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							"Published lessons in this school are about ",
							data.minutes,
							" minutes, plus the examinations. Foundations or equivalent experience is assumed. Higher courses ask for the professional plan. Request it in Settings. That click does not charge a card."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [data.roadmapCount, " additional track codes stay unpublished."]
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 text-xl",
				children: "Pathways"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid gap-3 md:grid-cols-2",
				children: data.pathways.map((path) => {
					const course = data.courses.find((item) => item.slug === path.course);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/courses/$slug",
						params: { slug: path.course },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "h-full hover:shadow-lift",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "accent",
									children: path.level
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-lg",
									children: course?.title ?? path.course
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted",
									children: path.note
								})
							]
						})
					}, path.level);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 text-xl",
				children: "Courses"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid gap-3 md:grid-cols-2",
				children: data.courses.map((course) => {
					const row = data.progress.find((item) => item.slug === course.slug);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/courses/$slug",
						params: { slug: course.slug },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "h-full hover:shadow-lift",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: course.tier }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: course.difficulty })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-lg",
									children: course.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted",
									children: course.summary
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-xs text-faint",
									children: [
										course.minutes,
										" min",
										row ? ` · ${row.done}/${row.total} lessons` : ""
									]
								})
							]
						})
					}, course.slug);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 text-xl",
				children: "Projects and certificates"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Practicals use the existing challenge reviewer. Certificates are Academy records, not degrees or licenses. The architect credential waits for an administrator."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid gap-3 md:grid-cols-2",
				children: data.certificates.map((cert) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base",
					children: cert.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						cert.courses.join(", "),
						cert.challenge ? ` · ${cert.challenge}` : "",
						cert.needsApproval ? " · administrator approval" : ""
					]
				})] }, cert.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-1 text-sm text-muted",
				children: data.blockers.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
			})
		] }) : data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "School not seeded",
			body: "The agents school is not in the catalog yet."
		}) : null
	] });
}
function AgentsCurriculumPage() {
	const { data, error } = useHome();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Curriculum",
			title: "Six published courses",
			lede: "Each published course has lessons, a knowledge check, and an examination. The codes below are a roadmap. They are not enrollable and they are not finished lessons."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3",
				children: data.courses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: course.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: course.prerequisites
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/courses/$slug",
						params: { slug: course.slug },
						className: "mt-2 inline-block text-sm text-primary",
						children: "Open course"
					})
				] }, course.slug))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 text-xl",
				children: "Unpublished roadmap"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 grid gap-2 sm:grid-cols-2",
				children: data.roadmap.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "glass rounded-lg px-3 py-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent",
							children: item.code
						}),
						" ",
						item.title,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-xs text-faint",
							children: "unpublished"
						})
					]
				}, item.code))
			})
		] }) : null
	] });
}
function AgentsClassroomPage() {
	const { data, error } = useHome();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Classroom",
			title: "Lessons",
			lede: "Lessons, checks, and exams use the same learning engine as the rest of the academy. The tutor still refuses to sit an in-progress exam."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3",
			children: data?.courses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/courses/$slug",
				params: { slug: course.slug },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "hover:shadow-lift",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: course.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: course.summary
					})]
				})
			}, course.slug))
		})
	] });
}
function AgentsProjectsPage() {
	const { data, error } = useHome();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Projects",
			title: "Practical submissions",
			lede: "These practicals are graded by the existing structural check, then an instructor if you send them for review. A passing check is not a live provider test."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3",
			children: (data?.projects ?? []).map((slug) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/studio/$slug",
				params: { slug },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "hover:shadow-lift",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: slug
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Open the practical, write the required language, and submit."
					})]
				})
			}, slug))
		})
	] });
}
var EMPTY_AGENT = {
	id: null,
	name: "",
	description: "",
	instructions: "",
	tools: "none",
	memoryNote: "No extra memory. The test uses this message only.",
	requireApproval: false,
	templateKey: "",
	provider: "xai",
	model: "grok-4.5"
};
function AgentBuilderPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Builder, {}) }) });
}
function Builder() {
	const [desk, setDesk] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(EMPTY_AGENT);
	const [prompt, setPrompt] = (0, import_react.useState)("Summarize the limit of this agent in two sentences.");
	const [collectionId, setCollectionId] = (0, import_react.useState)(null);
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)(null);
	const [trace, setTrace] = (0, import_react.useState)("");
	const [versions, setVersions] = (0, import_react.useState)(0);
	const [customModelId, setCustomModelId] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		getAgentDesk().then(setDesk).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	function applyTemplate(key) {
		const template = AGENT_TEMPLATES.find((item) => item.key === key);
		if (!template) return;
		setForm({
			id: null,
			name: template.name,
			description: template.description,
			instructions: template.instructions,
			tools: template.tools,
			memoryNote: "Template starting point. Not a completed test.",
			requireApproval: template.requireApproval,
			templateKey: template.key,
			provider: "xai",
			model: "grok-4.5"
		});
		setVersions(0);
	}
	async function load(id) {
		const row = await getAgent({ data: id });
		if (!row) return;
		setForm({
			id: row.agent.id,
			name: row.agent.name,
			description: row.agent.description,
			instructions: row.agent.instructions,
			tools: row.agent.tools,
			memoryNote: row.agent.memory_note,
			requireApproval: row.agent.require_approval,
			templateKey: row.agent.template_key,
			provider: row.agent.provider,
			model: row.agent.model
		});
		setVersions(row.versions.length);
		setTrace(row.executions[0] ? `${row.executions[0].status} · ${row.executions[0].output || row.executions[0].error || ""}` : "");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Agent Builder",
			title: "Build a private agent",
			lede: "Templates are starting text. A test uses the model you saved, and only after you press Test. A custom model is refused unless it has a live endpoint. This deployment has no trained artifact, so custom ids are not called."
		}),
		message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-muted",
			children: message
		}) : null,
		!desk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		desk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-[220px_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm text-muted",
				children: "Your agents"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-2 space-y-2",
				children: [desk.agents.map((agent) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "w-full rounded-md px-2 py-2 text-left text-sm hover:bg-surface-2",
					onClick: () => load(agent.id).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not open.")),
					children: agent.name
				}) }, agent.id)), desk.agents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-sm text-faint",
					children: "None yet."
				}) : null]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: "Templates"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: desk.templates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md bg-surface px-3 text-sm",
							onClick: () => applyTemplate(item.key),
							children: item.name
						}, item.key))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 md:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Name",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: inputClass,
										value: form.name,
										onChange: (event) => setForm({
											...form,
											name: event.target.value
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Model",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: inputClass,
										value: `${form.provider}:${form.model}`,
										onChange: (event) => {
											const [provider, model] = event.target.value.split(":");
											setForm({
												...form,
												provider: provider || "xai",
												model: model || "grok-4.5"
											});
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "xai:grok-4.5",
												children: "xAI · grok-4.5 (configured when the server key exists)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "openai:not-configured",
												children: "OpenAI · not configured"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "google:not-configured",
												children: "Google · not configured"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "anthropic:not-configured",
												children: "Anthropic · not configured"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "deepseek:not-configured",
												children: "DeepSeek · not configured"
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Tools",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: inputClass,
										value: form.tools,
										onChange: (event) => setForm({
											...form,
											tools: event.target.value
										}),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "none",
											children: "None"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "knowledge_search",
											children: "Knowledge search (your chunks, keyword only)"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Memory note",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: inputClass,
										value: form.memoryNote,
										onChange: (event) => setForm({
											...form,
											memoryNote: event.target.value
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Custom model id",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: inputClass,
										inputMode: "numeric",
										placeholder: "Studio id. Refused without a live endpoint.",
										value: customModelId,
										onChange: (event) => setCustomModelId(event.target.value)
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "What this agent is for",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: inputClass,
									value: form.description,
									onChange: (event) => setForm({
										...form,
										description: event.target.value
									})
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Instructions",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									className: `${inputClass} min-h-36 py-2`,
									value: form.instructions,
									onChange: (event) => setForm({
										...form,
										instructions: event.target.value
									})
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-3 flex min-h-11 items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: form.requireApproval,
								onChange: (event) => setForm({
									...form,
									requireApproval: event.target.checked
								})
							}), " Require confirmation before the model call"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs text-faint",
							children: [
								versions ? `${versions} saved version${versions === 1 ? "" : "s"}. ` : "",
								desk.costNote,
								" Daily cap ",
								desk.dailyCap,
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									onClick: () => {
										saveAgentConfig({ data: form }).then(async (result) => {
											if (!result.ok) return setMessage(result.error);
											setMessage("Saved.");
											setForm({
												...form,
												id: result.id
											});
											setDesk(await getAgentDesk());
											if (result.id) await load(result.id);
										}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not save."));
									},
									children: "Save"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									onClick: () => {
										const id = customModelId.trim();
										if (!/^\d+$/.test(id)) return setMessage("Enter the numeric id from your model record. Nothing was saved.");
										saveAgentConfig({ data: {
											...form,
											provider: "custom",
											model: `custom:${id}`
										} }).then((result) => {
											setMessage(result.ok ? "Saved on the agent. This build still has no client that calls it." : result.error);
										}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Not assigned."));
									},
									children: "Try custom model"
								}),
								form.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									onClick: () => copyAgent({ data: form.id }).then(async (result) => {
										if (!result.ok) return setMessage(result.error);
										setMessage("Duplicated.");
										setDesk(await getAgentDesk());
										await load(result.id);
									}),
									children: "Duplicate"
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									onClick: () => {
										const blob = new Blob([JSON.stringify({
											...form,
											secretNote: "No API key is stored on this agent."
										}, null, 2)], { type: "application/json" });
										const url = URL.createObjectURL(blob);
										const anchor = document.createElement("a");
										anchor.href = url;
										anchor.download = `${form.name || "agent"}.json`;
										anchor.click();
										URL.revokeObjectURL(url);
									},
									children: "Export"
								})
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg",
							children: "Test"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${inputClass} mt-3 min-h-24 py-2`,
							value: prompt,
							onChange: (event) => setPrompt(event.target.value)
						}),
						form.tools === "knowledge_search" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Collection",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: inputClass,
								value: collectionId ?? "",
								onChange: (event) => setCollectionId(event.target.value ? Number(event.target.value) : null),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Choose a collection"
								}), desk.collections.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: item.id,
									children: [
										item.name,
										" · ",
										item.embedding_status
									]
								}, item.id))]
							})
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-3 flex min-h-11 items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: confirm,
								onChange: (event) => setConfirm(event.target.checked)
							}), " I confirm this exact input"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							className: "mt-3",
							disabled: !form.id,
							onClick: () => {
								if (!form.id) return;
								runAgentTest({ data: {
									agentId: form.id,
									prompt,
									confirm,
									collectionId
								} }).then((result) => {
									if (!result.ok) return setMessage(result.error);
									setTrace(`${result.status}${result.latencyMs ? ` · ${result.latencyMs} ms` : ""}${result.promptTokens != null ? ` · tokens ${result.promptTokens}/${result.completionTokens ?? "?"}` : ""}\n${result.output || result.error || ""}`);
									setMessage(result.status === "live_ok" ? "Live response stored." : result.status);
								}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Test failed."));
							},
							children: "Test agent"
						}),
						trace ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "mt-3 max-h-80 overflow-auto whitespace-pre-wrap text-sm text-muted",
							children: trace
						}) : null
					] })
				]
			})]
		}) : null
	] });
}
function WorkflowStudioPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflows, {}) }) });
}
function Workflows() {
	const [desk, setDesk] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("Sequential review");
	const [workflowId, setWorkflowId] = (0, import_react.useState)(null);
	const [nodes, setNodes] = (0, import_react.useState)([
		{
			kind: "agent",
			title: "Drafter",
			agentId: null,
			approved: false
		},
		{
			kind: "approval",
			title: "Human approval",
			agentId: null,
			approved: false
		},
		{
			kind: "output",
			title: "Result",
			agentId: null,
			approved: false
		}
	]);
	const [prompt, setPrompt] = (0, import_react.useState)("List two risks of an agent that can send email, and say what a person must approve.");
	const [detail, setDetail] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getWorkflowDesk().then(setDesk).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	async function open(id) {
		const row = await getWorkflow({ data: id });
		if (!row) return;
		setWorkflowId(row.workflow.id);
		setName(row.workflow.name);
		setNodes(row.nodes.map((node) => ({
			kind: node.kind === "approval" || node.kind === "output" ? node.kind : "agent",
			title: node.title,
			agentId: node.agent_id,
			approved: node.approved
		})));
		setDetail(row.steps.map((step) => `${step.sort_order}. ${step.status} ${step.output || step.error || ""}`).join("\n"));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Multi-agent",
			title: "Sequential workflows",
			lede: "Nodes run on the server in order. An unapproved approval node pauses the run. The model budget is four calls. This is not a drag canvas and it does not fan out in parallel."
		}),
		message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-muted",
			children: message
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 flex flex-wrap gap-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "ghost",
				onClick: () => startTeam().then(async (result) => {
					if (!result.ok) return setMessage(result.error);
					setMessage("Team saved. No model was called.");
					setDesk(await getWorkflowDesk());
					await open(result.id);
				}),
				children: "Create five-agent team"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-[220px_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm text-muted",
					children: "Workflows"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-2",
					children: desk?.workflows.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "w-full rounded-md px-2 py-2 text-left text-sm hover:bg-surface-2",
						onClick: () => open(item.id).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not open.")),
						children: item.name
					}) }, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs text-faint",
					children: desk?.budget
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: inputClass,
							value: name,
							onChange: (event) => setName(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-4 space-y-3",
						children: nodes.map((node, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-lg border border-line p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-accent",
									children: ["Node ", index + 1]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 grid gap-2 md:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: inputClass,
											value: node.kind,
											onChange: (event) => setNodes(nodes.map((item, itemIndex) => itemIndex === index ? {
												...item,
												kind: event.target.value
											} : item)),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "agent",
													children: "Agent"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "approval",
													children: "Approval"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "output",
													children: "Output"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: inputClass,
											value: node.title,
											onChange: (event) => setNodes(nodes.map((item, itemIndex) => itemIndex === index ? {
												...item,
												title: event.target.value
											} : item))
										}),
										node.kind === "agent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: inputClass,
											value: node.agentId ?? "",
											onChange: (event) => setNodes(nodes.map((item, itemIndex) => itemIndex === index ? {
												...item,
												agentId: event.target.value ? Number(event.target.value) : null
											} : item)),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Choose your agent"
											}), desk?.agents.map((agent) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: agent.id,
												children: agent.name
											}, agent.id))]
										}) : null
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "quiet",
										onClick: () => index > 0 && setNodes(nodes.map((item, itemIndex) => itemIndex === index - 1 ? node : itemIndex === index ? nodes[index - 1] : item)),
										children: "Up"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "quiet",
										onClick: () => setNodes(nodes.filter((_, itemIndex) => itemIndex !== index)),
										children: "Remove"
									})]
								})
							]
						}, `${node.kind}-${index}`))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						className: "mt-3",
						variant: "ghost",
						onClick: () => nodes.length < 8 && setNodes([...nodes, {
							kind: "agent",
							title: "Next",
							agentId: null,
							approved: false
						}]),
						children: "Add node"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: () => saveWorkflowGraph({ data: {
								id: workflowId,
								name,
								nodes
							} }).then(async (result) => {
								if (!result.ok) return setMessage(result.error);
								setWorkflowId(result.id);
								setMessage("Workflow saved.");
								setDesk(await getWorkflowDesk());
							}),
							children: "Save workflow"
						})
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Task",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${inputClass} min-h-24 py-2`,
							value: prompt,
							onChange: (event) => setPrompt(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							disabled: !workflowId,
							onClick: () => workflowId && runWorkflowGraph({ data: {
								workflowId,
								prompt
							} }).then(async (result) => {
								if (!result.ok) return setMessage(result.error);
								setMessage(result.note);
								await open(workflowId);
							}),
							children: "Run"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							onClick: () => {
								const run = desk?.runs.find((item) => item.workflow_id === workflowId && (item.status === "paused" || item.status === "running"));
								if (!run) return setMessage("No paused run to stop.");
								stopWorkflowRun({ data: run.id }).then(async (result) => {
									setMessage(result.ok ? "Stopped." : result.error);
									if (workflowId) await open(workflowId);
									setDesk(await getWorkflowDesk());
								});
							},
							children: "Stop"
						})]
					}),
					detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "mt-3 whitespace-pre-wrap text-sm text-muted",
						children: detail
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkflowApprovals, {
						workflowId,
						onDone: () => workflowId && open(workflowId)
					})
				] })]
			})]
		})
	] });
}
function WorkflowApprovals({ workflowId, onDone }) {
	const [nodes, setNodes] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (!workflowId) return;
		getWorkflow({ data: workflowId }).then((row) => setNodes(row?.nodes ?? [])).catch(() => setNodes([]));
	}, [workflowId]);
	const pending = nodes.filter((node) => node.kind === "approval" && !node.approved);
	if (!pending.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-3 space-y-2",
		children: pending.map((node) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			type: "button",
			variant: "ghost",
			onClick: () => approveWorkflowNode({ data: node.id }).then(() => onDone()),
			children: ["Approve: ", node.title]
		}, node.id))
	});
}
function ModelEngineeringPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModelLab, {}) }) });
}
function ModelLab() {
	const [data, setData] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getTuningDesk().then(setData).catch(() => setData(null));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Model engineering",
			title: "Registry, usage, and comparison",
			lede: "The model catalog and the comparison studio already exist. This page does not add a second playground or invent prices."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-3 md:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/models",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "h-full hover:shadow-lift",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg",
							children: "Model registry"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "Official links. Unknown specifications stay unknown."
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/sandbox",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "h-full hover:shadow-lift",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg",
							children: "Comparison studio"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "A comparison is multi-model only when two different live models both return."
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/lab",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "h-full hover:shadow-lift",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg",
							children: "Prompt laboratory"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "The existing tutor and prompt lab. Not a new provider."
						})]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Your recent usage"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Counts of logged calls in the last seven days. Cost is not on this list."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 space-y-1 text-sm",
					children: [data?.usage.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						row.purpose,
						": ",
						row.n,
						" ",
						row.ok ? "ok" : "not ok"
					] }, `${row.purpose}-${row.ok}`)), data && data.usage.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-faint",
						children: "No calls logged this week."
					}) : null]
				})
			]
		})
	] });
}
function ModelPlaygroundPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Playground",
			title: "Use the existing studio",
			lede: "A second playground would split history and quotas. Comparison, simulated panels, and the blocked code runner stay in the Developer Sandbox."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/sandbox",
			className: "inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg",
			children: "Open Developer Sandbox"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 max-w-2xl text-sm text-muted",
			children: "OpenAI, Google, Anthropic, and DeepSeek are not configured. A simulated panel is labeled simulated and is not a successful comparison."
		})
	] });
}
function KnowledgeStudioPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knowledge, {}) }) });
}
function Knowledge() {
	const [desk, setDesk] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("Course notes");
	const [collectionId, setCollectionId] = (0, import_react.useState)(null);
	const [title, setTitle] = (0, import_react.useState)("Refund note");
	const [body, setBody] = (0, import_react.useState)("");
	const [question, setQuestion] = (0, import_react.useState)("");
	const [answer, setAnswer] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)(null);
	async function reload() {
		setDesk(await getKnowledgeDesk());
	}
	(0, import_react.useEffect)(() => {
		reload().catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Knowledge studio",
			title: "Notes you can search",
			lede: desk?.method || "Keyword retrieval only."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-warn-fg",
			children: "Vectors on this page are local-hash-embed-v1. They are not a neural embedding and not an xAI or OpenAI embedding model."
		}),
		message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-muted",
			children: message
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "New collection",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputClass,
						value: name,
						onChange: (event) => setName(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					className: "mt-3",
					onClick: () => saveKnowledgeCollection({ data: name }).then(async (result) => {
						if (!result.ok) return setMessage("Could not save.");
						setMessage(`Collection saved. Embedding status: ${result.embeddingStatus}.`);
						setCollectionId(result.id);
						await reload();
					}),
					children: "Create collection"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-2 text-sm",
					children: desk?.collections.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-left",
							onClick: () => setCollectionId(item.id),
							children: item.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-faint",
							children: item.embedding_status
						})]
					}, item.id))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Document title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputClass,
						value: title,
						onChange: (event) => setTitle(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Plain text",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: `${inputClass} min-h-32 py-2`,
						value: body,
						onChange: (event) => setBody(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "mt-2 block w-full text-sm",
					type: "file",
					accept: "text/plain,.txt,.md",
					onChange: (event) => {
						const file = event.target.files?.[0];
						if (!file) return;
						if (file.size > 2e4) return setMessage("That file is over 20 KB. Paste a shorter note.");
						file.text().then(setBody).catch(() => setMessage("Could not read that file as text."));
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-faint",
					children: "Plain text only. Binary uploads and malware scanning are not configured."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					className: "mt-3",
					disabled: !collectionId,
					onClick: () => collectionId && saveKnowledgeDocument({ data: {
						collectionId,
						title,
						body
					} }).then(async (result) => {
						if (!result.ok) return setMessage(result.error);
						setMessage(result.indexed ? `Indexed ${result.chunks} chunk${result.chunks === 1 ? "" : "s"}. Embeddings: ${result.embeddingStatus}.` : "Not indexed.");
						await reload();
					}),
					children: "Store and chunk"
				}),
				collectionId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					className: "mt-3 ml-2",
					variant: "danger",
					onClick: () => removeKnowledge({ data: {
						kind: "collection",
						id: collectionId
					} }).then(async (result) => {
						setMessage(result.ok ? "Collection deleted." : result.error);
						setCollectionId(null);
						await reload();
					}),
					children: "Delete collection"
				}) : null
			] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Question",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: `${inputClass} min-h-20 py-2`,
						value: question,
						onChange: (event) => setQuestion(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					className: "mt-3",
					disabled: !collectionId,
					onClick: () => collectionId && askKnowledgeCollection({ data: {
						collectionId,
						question
					} }).then((result) => {
						if (!result.ok) return setMessage(result.error);
						const sources = result.sources.map((source) => `#${source.id}`).join(", ") || "none";
						setAnswer(`${result.status} · embeddings ${result.embeddingStatus} · sources ${sources}\n${result.output || result.error || ""}`);
					}),
					children: "Ask with sources"
				}),
				answer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-3 whitespace-pre-wrap text-sm text-muted",
					children: answer
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 text-sm text-muted",
					children: desk?.documents.filter((doc) => doc.collection_id === collectionId).map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-2 py-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: doc.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-danger",
							onClick: () => removeKnowledge({ data: {
								kind: "document",
								id: doc.id
							} }).then(() => reload()),
							children: "Delete"
						})]
					}, doc.id))
				})
			]
		})
	] });
}
function DeploymentLabPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Deployment, {}) }) });
}
function Deployment() {
	const [data, setData] = (0, import_react.useState)(null);
	const [title, setTitle] = (0, import_react.useState)("Support tone experiment");
	const [datasetNote, setDatasetNote] = (0, import_react.useState)("");
	const [methodNote, setMethodNote] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getTuningDesk().then(setData).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Deployment lab",
			title: "Plans, not weights",
			lede: "JavaScript runs in QuickJS from the studio. This form stores a fine-tune plan with status not trained. No host is connected, so deploy does not claim a running service."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "mb-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm",
				children: data?.banner
			})
		}),
		message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-muted",
			children: message
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Plan title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: inputClass,
							value: title,
							onChange: (event) => setTitle(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Dataset you would need",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${inputClass} min-h-20 py-2`,
							value: datasetNote,
							onChange: (event) => setDatasetNote(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Method you would study",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${inputClass} min-h-20 py-2`,
							value: methodNote,
							onChange: (event) => setMethodNote(event.target.value)
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				className: "mt-3",
				onClick: () => saveTuningPlan({ data: {
					title,
					datasetNote,
					methodNote
				} }).then(async (result) => {
					if (!result.ok) return setMessage("Could not save.");
					setMessage(`Saved. Status: ${result.status}. No weights were trained.`);
					setData(await getTuningDesk());
				}),
				children: "Save plan"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-2 text-sm",
				children: data?.notes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-accent",
						children: note.status
					}),
					" · ",
					note.title
				] }, note.id))
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap gap-3 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/sandbox",
					className: "text-primary",
					children: "Open the blocked code sandbox"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/academy/ai-agents/visual",
					search: { flow: 0 },
					className: "text-primary",
					children: "Visual deployment center"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/courses/$slug",
					params: { slug: "production-ai-business" },
					className: "text-primary",
					children: "Production course"
				})
			]
		})
	] });
}
function AdminEngineeringPage() {
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [sourceUrl, setSourceUrl] = (0, import_react.useState)("https://docs.x.ai/");
	const [course, setCourse] = (0, import_react.useState)("model-provider-engineering");
	const [change, setChange] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)(null);
	const [ops, setOps] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getAdminEngineering().then(setData).catch((reason) => setError(reason instanceof Error ? reason.message : "Not allowed."));
		getModelOps().then(setOps).catch(() => setOps(null));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Administration",
			title: "Engineering activity",
			lede: "Counts of student agents and runs. Curriculum proposals wait for review and do not rewrite lessons."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data && !data.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: data.error
		}) : null,
		data && data.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
				children: [
					["Agents", data.agents],
					["Agent runs", data.runs],
					["Workflow runs", data.flows],
					["Collections", data.collections],
					["Fine-tune notes", data.notes]
				].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-sm text-muted",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "font-display text-3xl tabular-nums",
					children: value
				})] }, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: "Propose a documentation change"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Source URL",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: inputClass,
									value: sourceUrl,
									onChange: (event) => setSourceUrl(event.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Affected course slug",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: inputClass,
									value: course,
									onChange: (event) => setCourse(event.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Proposed change",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									className: `${inputClass} min-h-24 py-2`,
									value: change,
									onChange: (event) => setChange(event.target.value)
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						className: "mt-3",
						onClick: () => proposeCurriculumUpdate({ data: {
							sourceUrl,
							course,
							change
						} }).then((result) => setMessage(result.ok ? `Stored as ${result.status}. Courses were not edited.` : result.error)),
						children: "Submit for review"
					}),
					message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: message
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/academy/ai-agents/marketplace",
						className: "text-primary",
						children: "Review marketplace submissions"
					}),
					". Only an administrator can publish or reject a pending listing. Verified stays false until a live run of that exact listing is recorded. ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/academy/custom-models",
						className: "text-primary",
						children: "Custom model school"
					}),
					" stores datasets and simulation jobs. It does not train weights."
				]
			}),
			ops && ops.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg",
						children: "Custom model studio"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [ops.secrets, " Counts are not GPU usage."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-3 grid gap-3 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-sm text-muted",
								children: "Datasets"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-2xl tabular-nums",
								children: ops.datasets
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-sm text-muted",
								children: "Jobs"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-2xl tabular-nums",
								children: ops.jobs
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-sm text-muted",
								children: "Simulations"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-2xl tabular-nums",
								children: ops.simulated
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-sm text-muted",
								children: "Model records"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-2xl tabular-nums",
								children: ops.models
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-1 text-sm",
						children: ops.training.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							item.id,
							": ",
							item.configured ? "credential name set, not called" : "not set"
						] }, item.id))
					})
				]
			}) : null
		] }) : null
	] });
}
//#endregion
export { AgentsProjectsPage as a, Frame as c, ModelPlaygroundPage as d, WorkflowStudioPage as f, AgentsCurriculumPage as i, KnowledgeStudioPage as l, AgentBuilderPage as n, AgentsSchoolPage as o, AgentsClassroomPage as r, DeploymentLabPage as s, AdminEngineeringPage as t, ModelEngineeringPage as u };
