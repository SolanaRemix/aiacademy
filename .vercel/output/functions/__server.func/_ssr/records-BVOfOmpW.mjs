import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { I as getAchievements, O as downloadCertificate, Y as getCertificates, _t as getPassport, ln as requestCertificate, n as Shell, yt as getProjects } from "./shell-D5CwQKQl.mjs";
import { c as Skeleton, n as Button, o as PageHeader, r as Card, t as Badge } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-R1rUgBhH.mjs";
import { s as SocialPanel } from "./v11-Ds64U_sG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/records-BVOfOmpW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Profile, {}) });
}
function Profile() {
	const [data, setData] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getPassport().then(setData).catch(() => setData(null));
	}, []);
	const share = data ? [
		`${data.name || "Student"} · ${data.level.title}`,
		`${data.xp} XP · ${data.streak} day streak · ${data.lessons} lessons completed`,
		data.earned.length ? `Badges: ${data.earned.map((item) => item.title).join(", ")}` : "Badges: none yet",
		data.certs.length ? `Certificates: ${data.certs.map((item) => item.number).join(", ")}` : "Certificates: none issued",
		"GODS AI Academy record. Not an accredited degree."
	].join("\n") : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		kicker: "AI Career Passport",
		title: data?.name || "Profile",
		lede: data?.headline || "Set a headline in Settings. This page shows only records stored for you."
	}), !data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			glow: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: data.bio || "No bio yet."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm",
					children: [
						data.level.title,
						" · ",
						data.plan,
						" plan · ",
						data.xp,
						" lifetime XP · ",
						data.streak,
						" day visit streak"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm tabular-nums",
					children: [data.lessons, " lessons marked complete"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: data.earned.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "No badges yet" }) : data.earned.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						tone: "ok",
						children: item.title
					}, item.achievement_key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 space-y-1 text-sm",
					children: data.certs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted",
						children: "No issued certificate yet."
					}) : data.certs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/verify/$number",
						params: { number: item.number },
						className: "text-primary",
						children: [
							item.title,
							" · ",
							item.number
						]
					}) }, item.number))
				}),
				data.assessment ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted",
					children: [
						"Assessment recommendation: ",
						data.assessment.course_slug,
						". ",
						data.assessment.reason
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => {
							navigator.clipboard.writeText(share).then(() => setCopied("Copied a text passport. It contains no email address.")).catch(() => setCopied("Copy was blocked by the browser."));
						},
						children: "Copy share text"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/settings",
						className: "inline-flex min-h-11 items-center text-sm text-primary",
						children: "Edit profile"
					})]
				}),
				copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: copied
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialPanel, {})]
	})] });
}
//#endregion
export { ProjectsPage as i, CertificatesPage as n, ProfilePage as r, AchievementsPage as t };
