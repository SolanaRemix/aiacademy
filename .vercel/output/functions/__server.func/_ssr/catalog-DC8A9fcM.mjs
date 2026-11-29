import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as enrollCourse, J as getCatalog, et as getCourse, i as SignedOut, jt as getSchool, n as Shell, r as SignedIn } from "./shell-BNoT7QNI.mjs";
import { c as Skeleton, i as Empty, o as PageHeader, r as Card, t as Badge } from "./ui-BnkscX1v.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/catalog-DC8A9fcM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function UniversitiesPage() {
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getCatalog().then(setData).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Curriculum",
			title: data ? `${data.schools.length} schools` : "Schools",
			lede: "Schools are grouped into colleges. School O is AI Agents and Model Engineering. Every published course has its own lessons, checks, and examination. Nothing here is a completion statistic."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-8 grid gap-3 md:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-accent uppercase",
						children: "College 1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-lg",
						children: "Foundations and prompting"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Schools A and B. Foundations is free."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-accent uppercase",
						children: "College 2"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-lg",
						children: "Models and tools"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Schools C through I. Each product stays separate."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-accent uppercase",
						children: "College 3"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-lg",
						children: "Applications and agents"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Schools J through N, including a first AI service."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-accent uppercase",
						children: "College 4"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-lg",
						children: "Agents and model engineering"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "School O. Live calls use only a configured provider."
					})
				] })
			]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-8",
			children: data?.schools.map((school) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent",
							children: school.code
						}),
						" ",
						school.title
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/universities/$slug",
					params: { slug: school.slug },
					className: "text-sm text-primary",
					children: "School page"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 md:grid-cols-2",
				children: data.courses.filter((course) => course.school_slug === school.slug && course.published).map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/courses/$slug",
					params: { slug: course.slug },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "h-full hover:shadow-lift",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: course.tier }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "accent",
									children: course.difficulty
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 text-lg",
								children: course.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: course.summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-xs text-faint tabular-nums",
								children: [course.minutes, " minutes"]
							})
						]
					})
				}, course.slug))
			})] }, school.slug))
		})
	] });
}
function SchoolPage({ slug }) {
	const [data, setData] = (0, import_react.useState)(void 0);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getSchool({ data: slug }).then(setData).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load."));
	}, [slug]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "School not found",
			body: "That school is not in the catalog."
		}) : null,
		data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: `School ${data.school.code}`,
			title: data.school.title,
			lede: data.school.summary
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3",
			children: data.courses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/courses/$slug",
				params: { slug: course.slug },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "hover:shadow-lift",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: course.tier }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: course.difficulty })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-lg",
							children: course.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: course.summary
						})
					]
				})
			}, course.slug))
		})] }) : null
	] });
}
function CoursePage({ slug }) {
	const [data, setData] = (0, import_react.useState)(void 0);
	const [message, setMessage] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getCourse({ data: slug }).then(setData).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load."));
	}, [slug]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "Course unavailable",
			body: "This course is unpublished or does not exist."
		}) : null,
		data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				kicker: data.course.difficulty,
				title: data.course.title,
				lede: data.course.summary
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, { children: [data.course.tier, " plan"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						tone: "accent",
						children: [data.course.minutes, " min"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, { children: [
						"Pass ",
						data.course.pass_percent,
						"%"
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, { children: ["Curriculum ", data.course.version] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "lg:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg",
							children: "Objectives"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: data.course.objectives
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 text-lg",
							children: "Prerequisites"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: data.course.prerequisites
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: data.allowed ? "Your plan includes this course." : "This course needs a higher plan. Request it in Settings. That request does not charge a card."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedIn, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg",
						onClick: () => {
							enrollCourse({ data: slug }).then((result) => {
								setMessage(result.ok ? "Enrolled." : result.error);
								if (result.ok) return getCourse({ data: slug }).then(setData);
							}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not enroll."));
						},
						children: data.enrolled ? "Enrolled" : "Enroll"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedOut, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/login",
						className: "mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-fg",
						children: "Sign in to enroll"
					}) }),
					message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: message
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/exams/$slug",
						params: { slug },
						className: "mt-3 block text-sm text-primary",
						children: "Examination"
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 text-xl",
				children: "Learning modules"
			}),
			data.enrolled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted tabular-nums",
				children: [
					data.lessons.filter((lesson) => lesson.complete).length,
					"/",
					data.lessons.length,
					" lessons complete on your account"
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-3 space-y-2",
				children: data.lessons.map((lesson, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/lessons/$courseSlug/$lessonSlug",
					params: {
						courseSlug: slug,
						lessonSlug: lesson.slug
					},
					className: "glass flex items-center justify-between gap-3 rounded-lg px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mr-3 text-faint tabular-nums",
						children: String(index + 1).padStart(2, "0")
					}), lesson.title] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: lesson.complete ? "Complete" : `${lesson.minutes} min`
					})]
				}) }, lesson.id))
			})
		] }) : null
	] });
}
//#endregion
export { SchoolPage as n, UniversitiesPage as r, CoursePage as t };
