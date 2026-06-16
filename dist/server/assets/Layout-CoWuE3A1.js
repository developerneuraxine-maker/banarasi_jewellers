import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { Instagram, Mail, MapPin, Menu, Phone, X } from "lucide-react";
//#region src/components/site/Header.tsx
var links = [
	{
		label: "Home",
		href: "/#home"
	},
	{
		label: "About",
		href: "/#about"
	},
	{
		label: "Collections",
		href: "/#collections"
	},
	{
		label: "Gallery",
		href: "/#gallery"
	},
	{
		label: "Why Us",
		href: "/#why"
	},
	{
		label: "Contact",
		href: "/contact"
	}
];
function Header() {
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);
	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ jsxs("header", {
		className: `fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? "glass-dark py-3" : "bg-transparent py-5"}`,
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-10",
			children: [
				/* @__PURE__ */ jsxs(Link, {
					to: "/",
					className: "flex items-center gap-3 group",
					children: [/* @__PURE__ */ jsx("div", {
						className: "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-gradient text-ink font-display text-xl font-semibold shadow-luxe",
						children: "B"
					}), /* @__PURE__ */ jsxs("div", {
						className: "min-w-0 leading-tight",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "font-display text-lg sm:text-xl text-ivory tracking-wide",
							children: ["Banarasi ", /* @__PURE__ */ jsx("span", {
								className: "text-gold-gradient",
								children: "Jewellers"
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "text-[10px] uppercase tracking-[0.25em] text-gold-soft/80",
							children: "Your Trust, Our Tradition"
						})]
					})]
				}),
				/* @__PURE__ */ jsxs("nav", {
					className: "hidden lg:flex items-center gap-8",
					children: [links.map((l) => /* @__PURE__ */ jsx("a", {
						href: l.href,
						className: "text-sm uppercase tracking-[0.18em] text-ivory/85 hover:text-gold transition-colors",
						children: l.label
					}, l.href)), /* @__PURE__ */ jsx("a", {
						href: "tel:+917985092225",
						className: "rounded-full bg-gold-gradient px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-ink font-medium shadow-luxe hover:brightness-110 transition",
						children: "Call Now"
					})]
				}),
				/* @__PURE__ */ jsx("button", {
					"aria-label": "Toggle menu",
					onClick: () => setOpen((v) => !v),
					className: "lg:hidden grid h-10 w-10 place-items-center rounded-full glass-dark text-ivory",
					children: open ? /* @__PURE__ */ jsx(X, { size: 20 }) : /* @__PURE__ */ jsx(Menu, { size: 20 })
				})
			]
		}), open && /* @__PURE__ */ jsx("div", {
			className: "lg:hidden mx-5 mt-3 rounded-2xl glass-dark p-6 animate-rise",
			children: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-4",
				children: [links.map((l) => /* @__PURE__ */ jsx("a", {
					href: l.href,
					onClick: () => setOpen(false),
					className: "text-sm uppercase tracking-[0.2em] text-ivory/90 hover:text-gold",
					children: l.label
				}, l.href)), /* @__PURE__ */ jsx("a", {
					href: "tel:+917985092225",
					className: "mt-2 rounded-full bg-gold-gradient px-5 py-3 text-center text-xs uppercase tracking-[0.2em] text-ink font-medium",
					children: "Call +91 79850 92225"
				})]
			})
		})]
	});
}
//#endregion
//#region src/components/site/Footer.tsx
function Footer() {
	return /* @__PURE__ */ jsxs("footer", {
		className: "relative bg-ink text-ivory pt-20 pb-10 overflow-hidden",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 top-0 h-px bg-gold-gradient opacity-70" }),
			/* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-7xl px-5 lg:px-10 grid gap-12 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("div", {
							className: "grid h-12 w-12 place-items-center rounded-full bg-gold-gradient text-ink font-display text-2xl",
							children: "B"
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
							className: "font-display text-2xl",
							children: ["Banarasi ", /* @__PURE__ */ jsx("span", {
								className: "text-gold-gradient",
								children: "Jewellers"
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "text-[10px] uppercase tracking-[0.25em] text-gold-soft/80",
							children: "Your Trust, Our Tradition"
						})] })]
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-5 text-sm text-ivory/65 leading-relaxed max-w-xs",
						children: "Crafting timeless gold, diamond and bridal jewellery in the heart of Ballia for generations of families."
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
						className: "text-sm uppercase tracking-[0.25em] text-gold mb-5",
						children: "Explore"
					}), /* @__PURE__ */ jsxs("ul", {
						className: "space-y-3 text-sm text-ivory/75",
						children: [
							/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
								href: "/#home",
								className: "hover:text-gold transition",
								children: "Home"
							}) }),
							/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
								href: "/#about",
								className: "hover:text-gold transition",
								children: "About Us"
							}) }),
							/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
								href: "/#collections",
								className: "hover:text-gold transition",
								children: "Collections"
							}) }),
							/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
								href: "/#gallery",
								className: "hover:text-gold transition",
								children: "Gallery"
							}) }),
							/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
								href: "/contact",
								className: "hover:text-gold transition",
								children: "Contact"
							}) })
						]
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
						className: "text-sm uppercase tracking-[0.25em] text-gold mb-5",
						children: "Visit Us"
					}), /* @__PURE__ */ jsxs("ul", {
						className: "space-y-3 text-sm text-ivory/75",
						children: [
							/* @__PURE__ */ jsxs("li", {
								className: "flex gap-3",
								children: [/* @__PURE__ */ jsx(MapPin, {
									size: 16,
									className: "text-gold mt-0.5 shrink-0"
								}), " NCC Tiraha, Ballia, Uttar Pradesh, India"]
							}),
							/* @__PURE__ */ jsxs("li", {
								className: "flex gap-3",
								children: [
									/* @__PURE__ */ jsx(Phone, {
										size: 16,
										className: "text-gold mt-0.5 shrink-0"
									}),
									" ",
									/* @__PURE__ */ jsx("a", {
										href: "tel:+917985092225",
										className: "hover:text-gold",
										children: "+91 79850 92225"
									})
								]
							}),
							/* @__PURE__ */ jsxs("li", {
								className: "flex gap-3",
								children: [
									/* @__PURE__ */ jsx(Mail, {
										size: 16,
										className: "text-gold mt-0.5 shrink-0"
									}),
									" ",
									/* @__PURE__ */ jsx("a", {
										href: "mailto:26abhisheksoni@gmail.com",
										className: "hover:text-gold break-all",
										children: "26abhisheksoni@gmail.com"
									})
								]
							})
						]
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("h4", {
							className: "text-sm uppercase tracking-[0.25em] text-gold mb-5",
							children: "Follow"
						}),
						/* @__PURE__ */ jsxs("a", {
							href: "https://www.instagram.com/banarasi_jewellers_ballia/",
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-sm text-ivory hover:bg-gold hover:text-ink transition",
							children: [/* @__PURE__ */ jsx(Instagram, { size: 16 }), " @banarasi_jewellers_ballia"]
						}),
						/* @__PURE__ */ jsx("a", {
							href: "https://wa.me/917985092225",
							target: "_blank",
							rel: "noreferrer",
							className: "mt-3 inline-flex items-center gap-2 rounded-full bg-gold-gradient text-ink px-5 py-2.5 text-sm font-medium",
							children: "Chat on WhatsApp"
						})
					] })
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "mt-16 border-t border-ivory/10 pt-6 text-center text-xs tracking-[0.2em] uppercase text-ivory/45",
				children: "© 2026 Banarasi Jewellers · All Rights Reserved"
			})
		]
	});
}
//#endregion
//#region src/components/site/FloatingButtons.tsx
function FloatingButtons() {
	return /* @__PURE__ */ jsxs("div", {
		className: "fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3",
		children: [/* @__PURE__ */ jsx("a", {
			href: "tel:+917985092225",
			"aria-label": "Call Banarasi Jewellers",
			className: "group grid h-13 w-13 place-items-center rounded-full bg-gold-gradient text-ink shadow-luxe animate-pulse-gold",
			style: {
				height: 52,
				width: 52
			},
			children: /* @__PURE__ */ jsx(Phone, { size: 22 })
		}), /* @__PURE__ */ jsxs("a", {
			href: "https://wa.me/917985092225",
			target: "_blank",
			rel: "noreferrer",
			"aria-label": "Chat with Banarasi Jewellers on WhatsApp",
			className: "group relative grid place-items-center rounded-full text-white shadow-luxe animate-pulse-whatsapp",
			style: {
				height: 56,
				width: 56,
				background: "#25D366"
			},
			children: [/* @__PURE__ */ jsx("svg", {
				viewBox: "0 0 32 32",
				width: "28",
				height: "28",
				fill: "currentColor",
				"aria-hidden": true,
				children: /* @__PURE__ */ jsx("path", { d: "M19.11 17.27c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35zM16.03 5.33c-5.91 0-10.7 4.78-10.7 10.67 0 1.88.49 3.71 1.43 5.32L5 27.33l6.16-1.62a10.7 10.7 0 0 0 4.87 1.17h.01c5.9 0 10.69-4.78 10.69-10.67 0-2.85-1.11-5.53-3.13-7.54a10.65 10.65 0 0 0-7.57-3.13zm0 19.55h-.01a8.88 8.88 0 0 1-4.52-1.23l-.32-.19-3.66.96.97-3.57-.21-.34a8.86 8.86 0 0 1-1.36-4.72c0-4.9 4-8.88 8.92-8.88 2.38 0 4.62.93 6.3 2.6a8.83 8.83 0 0 1 2.61 6.28c0 4.9-4 8.89-8.92 8.89z" })
			}), /* @__PURE__ */ jsx("span", {
				className: "pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs text-ivory opacity-0 group-hover:opacity-100 transition",
				children: "Chat with Banarasi Jewellers"
			})]
		})]
	});
}
//#endregion
//#region src/components/site/Layout.tsx
function Layout({ children }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen flex flex-col bg-background",
		children: [
			/* @__PURE__ */ jsx(Header, {}),
			/* @__PURE__ */ jsx("main", {
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ jsx(Footer, {}),
			/* @__PURE__ */ jsx(FloatingButtons, {})
		]
	});
}
//#endregion
export { Layout as t };
