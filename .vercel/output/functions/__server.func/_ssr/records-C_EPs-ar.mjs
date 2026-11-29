import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { L as getAchievements, Mn as saveCareerProfile, Mt as getSkillPaper, St as getProjects, Vn as savePortfolioEntry, X as getCertificates, c as askCoach, fr as submitSkillCheck, k as downloadCertificate, mn as requestCertificate, n as Shell, yt as getPassportDesk } from "./shell-Bqys7W9v.mjs";
import { a as Field, c as Skeleton, l as inputClass, n as Button, o as PageHeader, r as Card, t as Badge } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-BK20tt53.mjs";
import { s as SocialPanel } from "./v11-DNKtHngL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/records-C_EPs-ar.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TABS = [
	{
		id: "overview",
		label: "Overview"
	},
	{
		id: "skills",
		label: "Skills"
	},
	{
		id: "learning",
		label: "Learning"
	},
	{
		id: "projects",
		label: "Projects"
	},
	{
		id: "credentials",
		label: "Credentials"
	},
	{
		id: "activity",
		label: "Activity"
	},
	{
		id: "career",
		label: "Career"
	},
	{
		id: "privacy",
		label: "Privacy"
	}
];
function PassportPage() {
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [tab, setTab] = (0, import_react.useState)("overview");
	function reload() {
		return getPassportDesk().then((desk) => {
			setData(desk);
			return desk;
		});
	}
	(0, import_react.useEffect)(() => {
		reload().catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load the passport."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Skill passport",
			title: data && data.ok ? data.name || "Profile" : "Profile",
			lede: "Levels come from enrollments, exams, practicals, and certificates stored for you. A course completion is Foundation, not Professional."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-4 text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data && !data.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: data.error
		}) : null,
		data && data.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-4 flex gap-2 overflow-x-auto pb-1",
				role: "tablist",
				"aria-label": "Passport",
				children: TABS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": tab === item.id,
					className: `inline-flex min-h-11 shrink-0 items-center rounded-lg px-3 text-sm ${tab === item.id ? "bg-primary text-primary-fg" : "glass"}`,
					onClick: () => setTab(item.id),
					children: item.label
				}, item.id))
			}),
			tab === "overview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overview, { desk: data }) : null,
			tab === "skills" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skills, { desk: data }) : null,
			tab === "learning" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Learning, {
				desk: data,
				onDone: () => reload()
			}) : null,
			tab === "projects" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Projects, {
				desk: data,
				onDone: () => reload()
			}) : null,
			tab === "credentials" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Credentials, { desk: data }) : null,
			tab === "activity" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { desk: data }) : null,
			tab === "career" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Career, {
				desk: data,
				onDone: () => reload()
			}) : null,
			tab === "privacy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Privacy, {}) : null
		] }) : null
	] });
}
function Overview({ desk }) {
	const open = desk.skills.filter((skill) => skill.level === 0).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				glow: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: desk.headline || "No headline yet."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm",
						children: [
							desk.plan,
							" plan · ",
							desk.xp,
							" XP · ",
							desk.streak,
							" day visit streak"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: desk.bio || "No bio yet. Edit it under Privacy or Settings."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm",
						children: [open, " skills have no evidence. Empty is shown as Not assessed."]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-accent uppercase",
					children: "Next action"
				}),
				desk.continueLesson ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-xl",
						children: desk.continueLesson.lesson_title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [desk.continueLesson.course_title, ". This lesson is enrolled and not marked complete."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/lessons/$courseSlug/$lessonSlug",
						params: {
							courseSlug: desk.continueLesson.course_slug,
							lessonSlug: desk.continueLesson.lesson_slug
						},
						className: "btn-neon mt-3 inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm text-primary-fg",
						children: "Resume lesson"
					})
				] }) : desk.next.course ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-xl",
						children: desk.next.course.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: desk.next.course.why
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/courses/$slug",
						params: { slug: desk.next.course.slug },
						className: "mt-3 inline-flex min-h-11 items-center text-sm text-primary",
						children: "Open course"
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "No further published course is open on this plan."
				}),
				desk.next.exam ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm",
					children: [
						"Exam: ",
						desk.next.exam.title,
						". ",
						desk.next.exam.why
					]
				}) : null,
				desk.next.skill ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm",
					children: [
						"Skill: ",
						desk.next.skill.name,
						". ",
						desk.next.skill.why
					]
				}) : null
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tutor, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/academy/saas-factory",
						className: "glass rounded-lg px-4 py-3 text-sm",
						children: "SaaS Factory"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/academy/ai-agents",
						className: "glass rounded-lg px-4 py-3 text-sm",
						children: "Agent builder"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/academy/custom-models",
						className: "glass rounded-lg px-4 py-3 text-sm",
						children: "Custom models"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/sandbox",
						className: "glass rounded-lg px-4 py-3 text-sm",
						children: "Playground and lab"
					})
				]
			})
		]
	});
}
function Skills({ desk }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-3",
		children: desk.skills.map((skill) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: skill.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					tone: skill.level >= 3 ? "ok" : "warn",
					children: skill.levelLabel
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs tracking-widest text-muted uppercase",
				children: skill.category
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: skill.description
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm",
				children: [
					"Evidence items: ",
					skill.evidenceCount,
					". Confidence: ",
					skill.confidence,
					". Course completion alone cannot reach Professional."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-xs text-faint",
				children: [
					"Learned ",
					skill.stages.learned ? "yes" : "no",
					" · Practiced ",
					skill.stages.practiced ? "yes" : "no",
					" · Assessed ",
					skill.stages.assessed ? "yes" : "no",
					" · Demonstrated ",
					skill.stages.demonstrated ? "yes" : "no",
					" · Verified ",
					skill.stages.verified ? "yes" : "no"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm",
				children: skill.next
			})
		] }, skill.id))
	});
}
function Learning({ desk, onDone }) {
	const [key, setKey] = (0, import_react.useState)(desk.checks[0]?.key ?? "fundamentals");
	const [paper, setPaper] = (0, import_react.useState)(null);
	const [answers, setAnswers] = (0, import_react.useState)([]);
	const [result, setResult] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setAnswers([]);
		setResult(null);
		getSkillPaper({ data: key }).then(setPaper).catch(() => setPaper(null));
	}, [key]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: "Skill check"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Scored on the server after you submit. Passing marks the skill assessed. It does not issue a certificate or a professional level."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: desk.checks.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: key === item.key ? "primary" : "ghost",
					onClick: () => setKey(item.key),
					children: item.title
				}, item.key))
			}),
			paper ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 space-y-4",
				onSubmit: (event) => {
					event.preventDefault();
					if (answers.length !== paper.questions.length || answers.some((value) => value === void 0)) {
						setResult("Answer every question.");
						return;
					}
					submitSkillCheck({ data: {
						key,
						answers
					} }).then((scored) => {
						if (!scored.ok) {
							setResult(scored.error);
							return;
						}
						const lines = scored.detail.map((item, index) => `${index + 1}. ${item.right ? "Correct" : "Incorrect"}. ${item.explanation}`);
						setResult(`${scored.note} Score ${scored.score}. ${scored.correct}/${scored.total}.\n${lines.join("\n")}`);
						return onDone();
					}).catch((reason) => setResult(reason instanceof Error ? reason.message : "Could not score."));
				},
				children: [paper.questions.map((question, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
						className: "text-sm",
						children: [
							index + 1,
							". ",
							question.prompt
						]
					}), question.choices.map((choice, choiceIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-h-11 items-start gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: `q-${index}`,
							className: "mt-1",
							checked: answers[index] === choiceIndex,
							onChange: () => setAnswers((current) => {
								const next = [...current];
								next[index] = choiceIndex;
								return next;
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: choice })]
					}, choice))]
				}, question.prompt)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "Submit check"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}),
			result ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 whitespace-pre-wrap text-sm",
				children: result
			}) : null
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg",
			children: "Recent checks"
		}), desk.attempts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: "No check is stored yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2 space-y-1 text-sm",
			children: desk.attempts.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
				item.assessment_key,
				" · ",
				item.score,
				" · ",
				item.passed ? "passed" : "not passed"
			] }, `${item.assessment_key}-${item.created_at}`))
		})] })]
	});
}
function Projects({ desk, onDone }) {
	const [message, setMessage] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: "Factory projects"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Titles only. Source files stay in the factory and are not copied onto a public page."
			}),
			desk.projects.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "No factory project yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 space-y-2 text-sm",
				children: desk.projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						project.name,
						" · ",
						project.template_key,
						" · ",
						project.status
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => savePortfolioEntry({ data: {
							title: project.name,
							summary: "Linked from the SaaS Factory. Not a deployment.",
							category: "saas",
							requested: "in_progress",
							visibility: "private",
							sourceKind: "saas",
							sourceRef: String(project.id),
							license: ""
						} }).then((result) => {
							setMessage(result.ok ? "Added as a private portfolio entry." : result.error);
							return onDone();
						}),
						children: "Add private entry"
					})]
				}, project.id))
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: "Portfolio"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Private until you confirm a public listing. Verified is refused unless a passed practical is the source."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-3 grid gap-3",
				onSubmit: (event) => {
					event.preventDefault();
					const form = event.currentTarget;
					const data = new FormData(form);
					savePortfolioEntry({ data: {
						title: String(data.get("title") ?? ""),
						summary: String(data.get("summary") ?? ""),
						category: String(data.get("category") ?? ""),
						requested: String(data.get("requested") ?? "idea"),
						visibility: data.get("confirmPublic") === "on" ? "public" : "private",
						confirmPublic: data.get("confirmPublic") === "on",
						sourceKind: "independent",
						license: String(data.get("license") ?? "")
					} }).then((result) => {
						setMessage(result.ok ? `Saved ${result.status}, ${result.visibility}.` : result.error);
						if (result.ok) form.reset();
						return onDone();
					}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not save."));
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "title",
							className: inputClass,
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "What it demonstrates",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							name: "summary",
							className: inputClass
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Category",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "category",
							className: inputClass,
							placeholder: "agent, saas, course practical"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Status",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							name: "requested",
							className: inputClass,
							defaultValue: "idea",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "idea",
									children: "Idea"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "in_progress",
									children: "In progress"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "completed",
									children: "Completed"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "License, optional",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "license",
							className: inputClass
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-h-11 items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							name: "confirmPublic"
						}), " I confirm this text is safe to show publicly. No keys or private source."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "Save entry"
					})
				]
			}),
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm",
				children: message
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-2 text-sm",
				children: desk.portfolio.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-muted",
					children: "No portfolio entry yet."
				}) : desk.portfolio.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-md bg-surface px-3 py-2",
					children: [
						item.title,
						" · ",
						item.status,
						" · ",
						item.visibility,
						item.source_kind !== "independent" ? ` · ${item.source_kind}` : ""
					]
				}, item.id))
			})
		] })]
	});
}
function Credentials({ desk }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg",
			children: "Academy credentials"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: "Issued by this academy after its own checks. Not a degree, license, or blockchain credential."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 space-y-2 text-sm",
			children: desk.certificates.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "text-muted",
				children: "No certificate row yet. Eligibility stays on the certificate page."
			}) : desk.certificates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/verify/$number",
					params: { number: item.number },
					className: "text-primary",
					children: item.title
				}),
				" · ",
				item.status,
				" · ",
				item.number
			] }, item.number))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/certificates",
			className: "mt-3 inline-flex min-h-11 items-center text-sm text-primary",
			children: "Review eligibility"
		})
	] });
}
function Activity({ desk }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-lg",
		children: "Activity"
	}), desk.activity.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-2 text-sm text-muted",
		children: "No activity event is stored."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-2 space-y-1 text-sm",
		children: desk.activity.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
			item.title,
			" · ",
			item.activity
		] }, `${item.created_at}-${item.title}`))
	})] });
}
function Career({ desk, onDone }) {
	const [message, setMessage] = (0, import_react.useState)(null);
	const career = desk.career;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: "Career profile"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "A roadmap uses courses that exist. The readiness percent is the formula below. It does not predict employment."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-3 grid gap-3",
				onSubmit: (event) => {
					event.preventDefault();
					const form = new FormData(event.currentTarget);
					saveCareerProfile({ data: {
						objective: String(form.get("objective") ?? ""),
						industry: String(form.get("industry") ?? ""),
						roleKey: String(form.get("roleKey") ?? ""),
						experience: String(form.get("experience") ?? ""),
						interests: String(form.get("interests") ?? ""),
						workType: String(form.get("workType") ?? "")
					} }).then((result) => {
						setMessage(result.ok ? "Saved. The roadmap reads this role back." : result.error);
						return onDone();
					}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not save."));
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Role",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							name: "roleKey",
							className: inputClass,
							defaultValue: career?.role_key ?? "",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "No role yet"
							}), desk.tracks.map((track) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: track,
								children: track
							}, track))]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Objective",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "objective",
							className: inputClass,
							defaultValue: career?.objective ?? ""
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Industry",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "industry",
							className: inputClass,
							defaultValue: career?.industry ?? ""
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Experience you will stand behind",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							name: "experience",
							className: inputClass,
							defaultValue: career?.experience ?? ""
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Interests",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "interests",
							className: inputClass,
							defaultValue: career?.interests ?? ""
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Work type",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "workType",
							className: inputClass,
							defaultValue: career?.work_type ?? "",
							placeholder: "study, freelance, employed"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "Save career profile"
					})
				]
			}),
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm",
				children: message
			}) : null
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: desk.roadmap.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: desk.roadmap.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-display text-3xl tabular-nums",
				children: desk.roadmap.percent
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					desk.roadmap.met,
					" of ",
					desk.roadmap.total,
					" shares. ",
					desk.roadmap.workload
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm",
				children: desk.roadmap.formula
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-1 text-sm",
				children: desk.roadmap.shares.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					item.met ? "Met" : "Missing",
					" · ",
					item.label
				] }, item.label))
			})
		] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: desk.roadmap.error
		}) })]
	});
}
function Privacy() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm",
			children: "Portfolio entries stay private unless you check the public confirmation. A public profile still hides private entries. Settings stores the display name and the plan."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/settings",
			className: "mt-3 inline-flex min-h-11 items-center text-sm text-primary",
			children: "Open settings and connections"
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialPanel, {})]
	});
}
function Tutor() {
	const [mode, setMode] = (0, import_react.useState)("learn");
	const [question, setQuestion] = (0, import_react.useState)("");
	const [reply, setReply] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		tone: "violet",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-widest text-accent uppercase",
				children: "Tutor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Nothing is sent until you press Ask. The reply is the provider text, or the error if the provider is not configured. Hints on a practical do not include the answer."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Mode",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: inputClass,
							value: mode,
							onChange: (event) => setMode(event.target.value),
							children: [
								"learn",
								"explain",
								"practice",
								"debug",
								"build",
								"challenge",
								"career"
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item,
								children: item
							}, item))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Question",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: inputClass,
							value: question,
							onChange: (event) => setQuestion(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: pending || question.trim().length < 3,
						onClick: () => {
							setPending(true);
							askCoach({ data: {
								mode,
								question
							} }).then((result) => {
								setReply(result.ok ? result.text : result.error);
							}).catch((reason) => setReply(reason instanceof Error ? reason.message : "Could not ask.")).finally(() => setPending(false));
						},
						children: pending ? "Waiting" : "Ask"
					}),
					reply ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "whitespace-pre-wrap text-sm",
						children: reply
					}) : null
				]
			})
		]
	});
}
function AchievementsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Achievements, {}) });
}
function Achievements() {
	const [data, setData] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getAchievements().then(setData).catch(() => setData(null));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		kicker: data?.level.title,
		title: "Achievements",
		lede: "Awarded only from server-side events. Refreshing the page cannot add points."
	}), !data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-4 text-sm text-muted tabular-nums",
			children: [
				data.profile.xp,
				" XP ",
				data.level.nextAt ? `· next level at ${data.level.nextAt}` : "· highest level"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 md:grid-cols-2",
			children: data.achievements.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: item.title
				}), item.awardedAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					tone: "ok",
					children: "Earned"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "Locked" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: item.summary
			})] }, item.key))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-8 text-xl",
			children: "Lifetime board"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: "This is the profile balance for public students. Period ranks are on the leaderboard. Movement is not shown."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-3 space-y-2",
			children: data.leaders.map((leader) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between rounded-md bg-surface px-3 py-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/profile/$username",
					params: { username: leader.username },
					children: leader.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "tabular-nums text-muted",
					children: [
						leader.xp,
						" · ",
						leader.level
					]
				})]
			}, leader.username))
		})
	] })] });
}
function CertificatesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Certificates, {}) });
}
function Certificates() {
	const [data, setData] = (0, import_react.useState)(null);
	const [message, setMessage] = (0, import_react.useState)(null);
	function reload() {
		return getCertificates().then(setData);
	}
	(0, import_react.useEffect)(() => {
		reload().catch(() => setData(null));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Certificates",
		lede: "Issued only after the server confirms lessons, the practical, the exam, and the plan. Master certification waits for an administrator."
	}), !data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [data.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: item.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					"Minimum plan: ",
					item.minPlan,
					item.needsApproval ? " · administrator approval" : ""
				]
			}),
			item.record ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm",
				children: [
					"Status ",
					item.record.status,
					" · ",
					item.record.number
				]
			}) : null,
			item.gaps.length && item.record?.status !== "issued" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 list-disc pl-5 text-sm text-muted",
				children: item.gaps.map((gap) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: gap }, gap))
			}) : null,
			item.record?.status !== "issued" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-3",
				variant: "ghost",
				onClick: () => requestCertificate({ data: item.key }).then((result) => {
					setMessage(result.ok ? `${result.status} ${result.number}` : result.error);
					return reload();
				}),
				children: "Request certificate"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-3 text-sm text-primary",
				onClick: () => downloadCertificate({ data: item.record?.number ?? "" }).then((file) => {
					if (!file.ok) {
						setMessage(file.error);
						return;
					}
					const bytes = Uint8Array.from(atob(file.base64), (char) => char.charCodeAt(0));
					const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
					const anchor = document.createElement("a");
					anchor.href = url;
					anchor.download = file.filename;
					anchor.click();
					URL.revokeObjectURL(url);
				}),
				children: "Download PDF"
			}),
			item.record ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/verify/$number",
					params: { number: item.record.number },
					className: "text-primary",
					children: "Verification page"
				})
			}) : null
		] }, item.key)), message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm",
			children: message
		}) : null]
	})] });
}
function ProjectsPage() {
	const [data, setData] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getProjects().then(setData).catch(() => setData(null));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "AI projects",
			lede: "Your submissions stay private until you publish one that passed. The showcase shows only those."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mb-6",
			glow: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-accent uppercase",
					children: "Build your first AI business"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 text-xl",
					children: "A guided service, not a fake company"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "School M teaches disclosure, pricing, and what you must not promise. The workflow practical requires a human approval before an irreversible step. The professional plan is required for that school."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/courses/$slug",
						params: { slug: "ai-business" },
						className: "text-primary",
						children: "Open the business course"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/studio/$slug",
						params: { slug: "workflow-design" },
						className: "text-primary",
						children: "Open the approval practical"
					})]
				})
			]
		}),
		!data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: "Mine"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 space-y-2 text-sm",
				children: data.mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-muted",
					children: "Sign in and submit a practical to see it here."
				}) : data.mine.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-md bg-surface px-3 py-2",
					children: [
						item.challenge_slug,
						" · ",
						item.status,
						item.published ? " · public" : ""
					]
				}, item.id))
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: "Showcase"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 space-y-2 text-sm",
				children: data.showcase.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-md bg-surface px-3 py-2",
					children: [
						item.author,
						" · ",
						item.challenge_slug
					]
				}, item.id))
			})] })]
		})
	] });
}
function ProfilePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PassportPage, {}) });
}
//#endregion
export { ProjectsPage as i, CertificatesPage as n, ProfilePage as r, AchievementsPage as t };
