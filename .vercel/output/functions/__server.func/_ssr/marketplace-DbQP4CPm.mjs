import { o as __toESM } from "../_runtime.mjs";
import { C as useNavigate, Q as require_react, T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { Gt as installMarketListing, bn as reviewMarketListing, en as previewMarketListing, ht as getMarketplace, on as rateMarketListing } from "./shell-BNoT7QNI.mjs";
import { a as Field, i as Empty, l as inputClass, n as Button, o as PageHeader, r as Card, t as Badge } from "./ui-BnkscX1v.mjs";
import { c as Frame } from "./engineering-CBM0igZA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/marketplace-DbQP4CPm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MarketplacePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketDesk, {}) });
}
function MarketDesk() {
	const navigate = useNavigate();
	const [category, setCategory] = (0, import_react.useState)("");
	const [level, setLevel] = (0, import_react.useState)("");
	const [q, setQ] = (0, import_react.useState)("");
	const [verifiedOnly, setVerifiedOnly] = (0, import_react.useState)(false);
	const [paidOnly, setPaidOnly] = (0, import_react.useState)(false);
	const [data, setData] = (0, import_react.useState)(null);
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [message, setMessage] = (0, import_react.useState)(null);
	const [rating, setRating] = (0, import_react.useState)(5);
	const [body, setBody] = (0, import_react.useState)("");
	function load(next) {
		const filter = {
			category,
			level,
			q,
			verifiedOnly,
			paidOnly,
			...next
		};
		getMarketplace({ data: filter }).then(setData).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Could not load the marketplace."));
	}
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Agent marketplace",
			title: "Install a private copy.",
			lede: "Official templates are free and not marked verified. Paid marketplace listings stay off. Plan changes are confirmation orders, not card charges."
		}),
		message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-muted",
			children: message
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 md:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Search",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: q,
								onChange: (event) => setQ(event.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Category",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: category,
								onChange: (event) => setCategory(event.target.value),
								placeholder: "Research Agents"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Level",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: inputClass,
								value: level,
								onChange: (event) => setLevel(event.target.value),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Any"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "beginner",
										children: "Beginner"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "advanced",
										children: "Advanced"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex min-h-11 items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: verifiedOnly,
								onChange: (event) => setVerifiedOnly(event.target.checked)
							}), " Verified only"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex min-h-11 items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: paidOnly,
								onChange: (event) => setPaidOnly(event.target.checked)
							}), " Paid only"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					className: "mt-3",
					variant: "ghost",
					onClick: () => load(),
					children: "Apply filters"
				}),
				data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted",
					children: [
						data.paid,
						" ",
						data.ratings
					]
				}) : null
			]
		}),
		data?.paidOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "No paid catalog",
			body: "Marketplace listings stay free. A paid listing is not offered, and no price is invented."
		}) : null,
		data && !data.paidOnly && data.listings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "No listings match",
			body: verifiedOnly ? "No listing is verified yet, so this filter is empty on purpose." : "Try another category or clear the search."
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 md:grid-cols-2",
			children: data?.listings.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				tone: "cyan",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								tone: "accent",
								children: item.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: item.level }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								tone: item.verified ? "ok" : "warn",
								children: item.verified ? "Verified" : "Not verified"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "Free" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-lg",
						children: item.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: item.description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm",
						children: [
							"Installs: ",
							item.installs,
							". ",
							item.reviews > 0 && item.average != null ? `Rating ${item.average.toFixed(1)} from ${item.reviews} review${item.reviews === 1 ? "" : "s"}.` : "No reviews yet."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: item.limitations
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted",
						children: item.permissions
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							onClick: () => previewMarketListing({ data: item.slug }).then((row) => setPreview(row)),
							children: "Preview"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: () => installMarketListing({ data: item.slug }).then((result) => {
								if (!result.ok) return setMessage(result.error);
								setMessage(result.note);
								navigate({
									to: "/academy/ai-agents/visual",
									search: { flow: result.workflowId }
								});
							}).catch((reason) => setMessage(reason instanceof Error ? reason.message : "Sign in to install a private copy.")),
							children: "Install"
						})]
					})
				]
			}, item.slug))
		}),
		preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4",
			tone: "violet",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: preview.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: preview.limitations
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm",
					children: [
						"Security: ",
						preview.review.blocked ? "blocked" : "no critical or high findings",
						". Verified: ",
						preview.verified ? "yes" : "no",
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-2 list-decimal space-y-1 pl-5 text-sm",
					children: preview.graph.nodes.map((node) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						node.title,
						" · ",
						node.kind
					] }, node.id))
				})
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg",
					children: "Review a listing you installed"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "The server rejects a review until an install row exists for your account."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid gap-3 md:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Slug",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								id: "review-slug"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Rating 1–5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								type: "number",
								min: 1,
								max: 5,
								value: rating,
								onChange: (event) => setRating(Number(event.target.value))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "What happened",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: body,
								onChange: (event) => setBody(event.target.value)
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					className: "mt-3",
					variant: "ghost",
					onClick: () => {
						const slug = document.getElementById("review-slug")?.value ?? "";
						rateMarketListing({ data: {
							slug,
							rating,
							body
						} }).then((result) => {
							setMessage(result.ok ? "Review stored." : result.error);
							if (result.ok) load();
						});
					},
					children: "Save review"
				})
			]
		}),
		data?.pending.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4",
			tone: "orange",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: "Pending review"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 space-y-2 text-sm",
				children: data.pending.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							item.name,
							" · ",
							item.slug
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: () => reviewMarketListing({ data: {
								slug: item.slug,
								decision: "published"
							} }).then((result) => {
								setMessage(result.ok ? "Published. It is still not verified." : result.error);
								load();
							}),
							children: "Publish"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "danger",
							onClick: () => reviewMarketListing({ data: {
								slug: item.slug,
								decision: "rejected"
							} }).then((result) => {
								setMessage(result.ok ? "Rejected." : result.error);
								load();
							}),
							children: "Reject"
						})
					]
				}, item.slug))
			})]
		}) : null,
		data?.mine.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg",
				children: "Your submissions"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 text-sm",
				children: data.mine.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					item.name,
					" · ",
					item.status
				] }, item.slug))
			})]
		}) : null
	] });
}
var SplitComponent = MarketplacePage;
//#endregion
export { SplitComponent as component };
