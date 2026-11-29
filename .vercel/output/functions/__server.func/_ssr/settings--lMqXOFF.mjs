import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as authClient } from "./client-IWHfIGH2.mjs";
import { Bn as saveProfile, I as foundOrg, lt as getIntegrationBoard, n as Shell, p as checkoutPlan, pt as getLearning, xt as getPlans } from "./shell-BNoT7QNI.mjs";
import { a as Field, c as Skeleton, l as inputClass, n as Button, o as PageHeader, r as Card } from "./ui-BnkscX1v.mjs";
import { t as Gate } from "./gate-DMFyHraX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings--lMqXOFF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SettingsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {}) });
}
function Body() {
	const [profile, setProfile] = (0, import_react.useState)(null);
	const [plans, setPlans] = (0, import_react.useState)([]);
	const [message, setMessage] = (0, import_react.useState)(null);
	const [currentPassword, setCurrentPassword] = (0, import_react.useState)("");
	const [newPassword, setNewPassword] = (0, import_react.useState)("");
	const [org, setOrg] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		getLearning().then(setProfile).catch(() => setProfile(null));
		getPlans().then(setPlans).catch(() => setPlans([]));
	}, []);
	if (!profile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {}) });
	const p = profile.profile;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Settings",
			lede: "Preferences, plan, and password. Reset-by-inbox is unavailable because no mail transport is configured. A paid plan request does not charge a card."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Connections, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-3",
			onSubmit: (event) => {
				event.preventDefault();
				const form = new FormData(event.currentTarget);
				saveProfile({ data: {
					displayName: String(form.get("displayName") ?? ""),
					headline: String(form.get("headline") ?? ""),
					bio: String(form.get("bio") ?? ""),
					language: String(form.get("language") ?? "en"),
					theme: String(form.get("theme") ?? "dark"),
					notifyLessons: form.get("notifyLessons") === "on",
					notifyExams: form.get("notifyExams") === "on",
					notifyCerts: form.get("notifyCerts") === "on",
					notifyAchievements: form.get("notifyAchievements") === "on",
					notifyUpdates: form.get("notifyUpdates") === "on"
				} }).then(() => {
					const theme = String(form.get("theme") ?? "dark");
					document.documentElement.dataset.theme = theme;
					localStorage.setItem("gaa-theme", theme);
					setMessage("Saved.");
				}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not save."));
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Display name",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "displayName",
						className: inputClass,
						defaultValue: p.display_name
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Headline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "headline",
						className: inputClass,
						defaultValue: p.headline
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Bio",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						name: "bio",
						className: inputClass,
						defaultValue: p.bio
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Language",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "language",
						className: inputClass,
						defaultValue: p.language
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Theme",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						name: "theme",
						className: inputClass,
						defaultValue: p.theme,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "dark",
							children: "Dark"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "light",
							children: "Light"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						name: "notifyLessons",
						defaultChecked: p.notify_lessons
					}), " Lesson notices"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						name: "notifyExams",
						defaultChecked: p.notify_exams
					}), " Exam notices"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						name: "notifyCerts",
						defaultChecked: p.notify_certs
					}), " Certificate notices"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						name: "notifyAchievements",
						defaultChecked: p.notify_achievements
					}), " Achievement notices"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						name: "notifyUpdates",
						defaultChecked: p.notify_updates
					}), " Update notices"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "Save settings"
				})
			]
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-8 text-xl",
			children: "Plans"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 grid gap-3 md:grid-cols-2",
			children: plans.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "text-lg",
					children: [plan.name, p.plan_key === plan.key ? " · current" : ""]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: plan.summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-faint",
					children: plan.price_label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-3",
					variant: "ghost",
					disabled: p.plan_key === plan.key,
					onClick: () => checkoutPlan({ data: plan.key }).then((result) => setMessage(result.detail || result.error || result.status)),
					children: p.plan_key === plan.key ? "Current plan" : plan.key === "free" ? "Use free" : "Request plan"
				})
			] }, plan.key))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Organization"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Available on the enterprise plan only."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputClass,
						value: org,
						onChange: (event) => setOrg(event.target.value),
						placeholder: "Organization name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => foundOrg({ data: org }).then((result) => setMessage(result.ok ? "Organization created." : result.error)),
						children: "Create"
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: "Password"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Current password",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							className: inputClass,
							value: currentPassword,
							onChange: (event) => setCurrentPassword(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "New password",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							className: inputClass,
							value: newPassword,
							onChange: (event) => setNewPassword(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => {
							authClient.changePassword({
								currentPassword,
								newPassword,
								revokeOtherSessions: true
							}).then((result) => {
								setMessage(result.error ? result.error.message ?? "Could not change password." : "Password updated.");
							});
						},
						children: "Update password"
					})
				]
			})]
		}),
		message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm",
			children: message
		}) : null
	] });
}
function Connections() {
	const [rows, setRows] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		getIntegrationBoard().then(setRows).catch(() => setRows([]));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "mb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: "Connections"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Configured means a server secret is present. It does not mean a test call succeeded. Nothing on this list connects an account by itself."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-2",
				children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-md bg-surface px-3 py-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs tracking-widest text-muted uppercase",
							children: row.group
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-1 block",
							children: [
								row.name,
								" · ",
								row.status
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-muted",
							children: row.note
						})
					]
				}, row.id))
			})
		]
	});
}
var SplitComponent = SettingsPage;
//#endregion
export { SplitComponent as component };
