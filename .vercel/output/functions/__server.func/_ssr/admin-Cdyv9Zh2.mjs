import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { $t as pingProvider, B as getAdminCourses, E as decideUpdate, H as getAdminHome, K as getAudit, Lt as getUpdates, Pn as saveCourse, T as decideSubmission, Tt as getReviewQueue, U as getAdminUsers, Xn as saveUserAccess, Y as getCertificateAdmin, bt as getPassportOps, hr as syncSource, n as Shell, v as confirmPlanOrder, w as decideCertificate, z as getAdminCourse, zn as saveLesson } from "./shell-Bqys7W9v.mjs";
import { c as Skeleton, l as inputClass, n as Button, o as PageHeader, r as Card } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-BK20tt53.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-Cdyv9Zh2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LINKS = [
	["Overview", "/admin"],
	["Users", "/admin/users"],
	["Courses", "/admin/courses"],
	["Reviews", "/admin/reviews"],
	["Certificates", "/admin/certificates"],
	["Updates", "/admin/updates"],
	["Audit", "/admin/audit"],
	["XP", "/admin/xp"],
	["Engineering", "/admin/engineering"]
];
function AdminFrame({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "glass mb-4 flex gap-2 overflow-x-auto rounded-lg p-2 text-sm",
		"aria-label": "Administration",
		children: LINKS.map(([label, to]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to,
			className: "inline-flex min-h-11 items-center rounded-md bg-elev px-3 whitespace-nowrap",
			children: label
		}, to))
	}), children] }) });
}
function AdminHomePage() {
	const [data, setData] = (0, import_react.useState)(null);
	const [passport, setPassport] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getAdminHome().then(setData).catch((reason) => setError(reason instanceof Error ? reason.message : "Not allowed."));
		getPassportOps().then(setPassport).catch(() => setPassport(null));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Administration",
			lede: "Operational counts. AI currency cost is not invented. A paid plan stays unchanged until an administrator confirms the order. No card is collected here."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		!data && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : null,
		data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
			children: [
				[
					["Registered users", data.users],
					["Active in 7 days", data.activeWeek],
					["Enrollments", data.enrollments],
					["Exam passes", data.examPasses],
					["Certificates", data.certificates],
					["AI calls logged", data.aiCalls],
					["Failed jobs", data.failedJobs],
					["Updates awaiting review", data.pendingUpdates]
				].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-sm text-muted",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "font-display text-3xl tabular-nums",
					children: value
				})] }, label)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "sm:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-sm text-muted",
						children: "Payments"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: "text-sm",
						children: [
							data.payment,
							". ",
							data.costNote
						]
					})]
				}),
				passport ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-sm text-muted",
						children: "Skill checks stored"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-display text-3xl tabular-nums",
						children: passport.skillChecks
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-sm text-muted",
						children: "Career profiles"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-display text-3xl tabular-nums",
						children: passport.careerProfiles
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-sm text-muted",
						children: "Portfolio entries"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-display text-3xl tabular-nums",
						children: passport.portfolioEntries
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-sm text-muted",
							children: "Passport"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "text-sm",
							children: [
								passport.publicEntries,
								" public entries. ",
								passport.note
							]
						})]
					})
				] }) : null
			]
		}) : null,
		data?.pendingOrders?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 space-y-2",
			children: data.pendingOrders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm",
				children: [
					"Order ",
					order.id,
					" · ",
					order.plan_key,
					" · ",
					order.user_id
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-2",
				variant: "ghost",
				onClick: () => confirmPlanOrder({ data: order.id }).then(() => getAdminHome().then(setData)).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not confirm.")),
				children: "Confirm plan"
			})] }) }, order.id))
		}) : null
	] });
}
function AdminUsersPage() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	function reload() {
		return getAdminUsers().then(setRows);
	}
	(0, import_react.useEffect)(() => {
		reload().catch((reason) => setError(reason instanceof Error ? reason.message : "Not allowed."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Users",
			lede: "Roles are stored on the server. The browser cannot grant itself access."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-3",
			children: (rows ?? []).map((user) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm",
					children: [
						user.name,
						" · ",
						user.email
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-faint",
					children: [
						user.role ?? "no profile",
						" · ",
						user.plan_key ?? "—",
						" · ",
						user.xp ?? 0,
						" XP"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-2 flex flex-wrap gap-2",
					onSubmit: (event) => {
						event.preventDefault();
						const form = new FormData(event.currentTarget);
						saveUserAccess({ data: {
							id: user.id,
							role: String(form.get("role")),
							plan: String(form.get("plan"))
						} }).then(() => reload()).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not save."));
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							name: "role",
							defaultValue: user.role ?? "student",
							className: inputClass,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "student" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "instructor" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "editor" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "moderator" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "admin" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "superadmin" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							name: "plan",
							defaultValue: user.plan_key ?? "free",
							className: inputClass,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "free" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "pro" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "professional" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "enterprise" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							variant: "ghost",
							children: "Save access"
						})
					]
				})
			] }) }, user.id))
		})
	] });
}
function AdminCoursesPage() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getAdminCourses().then(setRows).catch((reason) => setError(reason instanceof Error ? reason.message : "Not allowed."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Courses",
			lede: "Editors and administrators can open a course to revise lesson text."
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-2",
			children: (rows ?? []).map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/admin/courses/$slug",
				params: { slug: course.slug },
				className: "block rounded-lg bg-surface px-4 py-3 text-sm shadow-card",
				children: [
					course.title,
					" · ",
					course.published ? "published" : "hidden",
					" · ",
					course.tier
				]
			}) }, course.slug))
		})
	] });
}
function AdminCoursePage({ slug }) {
	const [data, setData] = (0, import_react.useState)(null);
	const [message, setMessage] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getAdminCourse({ data: slug }).then(setData).catch(() => setData(null));
	}, [slug]);
	if (!data?.course) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) });
	const course = data.course;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, { title: course.title }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-3",
			onSubmit: (event) => {
				event.preventDefault();
				const form = new FormData(event.currentTarget);
				saveCourse({ data: {
					slug,
					title: String(form.get("title")),
					summary: String(form.get("summary")),
					published: form.get("published") === "on",
					confirm: String(form.get("confirm") ?? "")
				} }).then((result) => setMessage(result.ok ? "Course saved." : result.error));
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "title",
					className: inputClass,
					defaultValue: course.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					name: "summary",
					className: inputClass,
					defaultValue: course.summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						name: "published",
						defaultChecked: course.published
					}), " Published"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "confirm",
					className: inputClass,
					placeholder: "Type the slug to unpublish"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					variant: "ghost",
					children: "Save course"
				})
			]
		}),
		message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm",
			children: message
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 space-y-4",
			children: data.lessons.map((lesson) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "grid gap-2 rounded-lg bg-surface p-4",
				onSubmit: (event) => {
					event.preventDefault();
					const form = new FormData(event.currentTarget);
					saveLesson({ data: {
						id: lesson.id,
						title: String(form.get("title")),
						body: String(form.get("body")),
						videoUrl: String(form.get("video") ?? "")
					} }).then((result) => setMessage(result.ok ? `Saved ${lesson.slug}. Video: ${result.media}.` : result.error));
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "title",
						className: inputClass,
						defaultValue: lesson.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "video",
						className: inputClass,
						defaultValue: lesson.video_url,
						placeholder: "https video link, or leave empty"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						name: "body",
						className: `${inputClass} min-h-40`,
						defaultValue: lesson.body
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						variant: "quiet",
						children: "Save lesson"
					})
				]
			}, lesson.id))
		})
	] });
}
function AdminReviewsPage() {
	const [rows, setRows] = (0, import_react.useState)(null);
	function reload() {
		return getReviewQueue().then(setRows);
	}
	(0, import_react.useEffect)(() => {
		reload().catch(() => setRows([]));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminFrame, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Submission review",
		lede: "Practicals that missed the automated phrase check wait here."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-3",
		children: (rows ?? []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm",
				children: row.challenge_slug
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm whitespace-pre-wrap",
				children: row.body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => decideSubmission({ data: {
						id: row.id,
						approve: true
					} }).then(() => reload()),
					children: "Approve"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "danger",
					onClick: () => decideSubmission({ data: {
						id: row.id,
						approve: false
					} }).then(() => reload()),
					children: "Return"
				})]
			})
		] }) }, row.id))
	})] });
}
function AdminCertificatesPage() {
	const [rows, setRows] = (0, import_react.useState)(null);
	function reload() {
		return getCertificateAdmin().then(setRows);
	}
	(0, import_react.useEffect)(() => {
		reload().catch(() => setRows([]));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminFrame, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Certificates",
		lede: "Issue a pending master certificate or revoke one. Revocation is recorded."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-2",
		children: (rows ?? []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "rounded-lg bg-surface px-4 py-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				row.display_name,
				" · ",
				row.title,
				" · ",
				row.status,
				" · ",
				row.number
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => decideCertificate({ data: {
						id: row.id,
						status: "issued"
					} }).then(() => reload()),
					children: "Issue"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "danger",
					onClick: () => {
						if (confirm(`Revoke ${row.number}?`)) return decideCertificate({ data: {
							id: row.id,
							status: "revoked"
						} }).then(() => reload());
					},
					children: "Revoke"
				})]
			})]
		}, row.id))
	})] });
}
function AdminUpdatesPage() {
	const [data, setData] = (0, import_react.useState)(null);
	const [message, setMessage] = (0, import_react.useState)(null);
	function reload() {
		return getUpdates().then(setData);
	}
	(0, import_react.useEffect)(() => {
		reload().catch(() => setData(null));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Update engine",
			lede: "Fetches one allow-listed documentation URL, stores an excerpt, and waits. It never rewrites a course by itself."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => pingProvider().then((result) => setMessage(`xAI health: ${result.status}`)),
				children: "Check xAI health"
			}), (data?.presets ?? []).map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "quiet",
				onClick: () => syncSource({ data: preset.key }).then((result) => {
					setMessage(result.ok ? result.note : result.error);
					return reload();
				}),
				children: ["Fetch ", preset.label]
			}, preset.key))]
		}),
		message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm",
			children: message
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-3",
			children: (data?.updates ?? []).map((update) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-accent",
					children: update.status
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: update.source_url
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: update.summary
				}),
				update.status === "needs_review" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => decideUpdate({ data: {
							id: update.id,
							publish: true
						} }).then(() => reload()),
						children: "Publish note"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => decideUpdate({ data: {
							id: update.id,
							publish: false
						} }).then(() => reload()),
						children: "Reject"
					})]
				}) : null
			] }) }, update.id))
		})
	] });
}
function AdminAuditPage() {
	const [rows, setRows] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getAudit().then(setRows).catch(() => setRows([]));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminFrame, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, { title: "Audit log" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-2 text-sm",
		children: (rows ?? []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "rounded-md bg-surface px-3 py-2",
			children: [
				row.created_at,
				" · ",
				row.action,
				" · ",
				row.target,
				" · ",
				row.detail
			]
		}, row.id))
	})] });
}
//#endregion
export { AdminFrame as a, AdminUpdatesPage as c, AdminCoursesPage as i, AdminUsersPage as l, AdminCertificatesPage as n, AdminHomePage as o, AdminCoursePage as r, AdminReviewsPage as s, AdminAuditPage as t };
