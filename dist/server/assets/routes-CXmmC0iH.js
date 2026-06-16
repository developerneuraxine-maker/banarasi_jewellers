import { t as Layout } from "./Layout-CoWuE3A1.js";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, Award, ChevronLeft, ChevronRight, Crown, Gem, HeartHandshake, Instagram, Quote, ShieldCheck, Sparkles, X } from "lucide-react";
//#region src/assets/hero.jpg
var hero_default = "/assets/hero-BxSRxzAe.jpg";
//#endregion
//#region src/assets/gold.jpg
var gold_default = "/assets/gold-CV-jnjar.jpg";
//#endregion
//#region src/assets/diamond.jpg
var diamond_default = "/assets/diamond-DQd00m62.jpg";
//#endregion
//#region src/assets/bridal.jpg
var bridal_default = "/assets/bridal-DzdE-p5x.jpg";
//#endregion
//#region src/assets/traditional.jpg
var traditional_default = "/assets/traditional-w2A6mhlg.jpg";
//#endregion
//#region src/assets/g1.jpg
var g1_default = "/assets/g1-OcgBMpOx.jpg";
//#endregion
//#region src/assets/g2.jpg
var g2_default = "/assets/g2-IcwQUqN4.jpg";
//#endregion
//#region src/assets/g3.jpg
var g3_default = "/assets/g3-Davj8t6l.jpg";
//#endregion
//#region src/assets/g4.jpg
var g4_default = "/assets/g4-BqX-pDDn.jpg";
//#endregion
//#region src/assets/g5.jpg
var g5_default = "/assets/g5-B_QUAIoa.jpg";
//#endregion
//#region src/assets/g6.jpg
var g6_default = "/assets/g6-Dvdu0yhY.jpg";
//#endregion
//#region src/routes/index.tsx?tsr-split=component
var collections = [
	{
		title: "Gold Collection",
		desc: "Necklaces, Chains, Bangles & Earrings",
		img: gold_default,
		tag: "Heritage"
	},
	{
		title: "Diamond Collection",
		desc: "Luxury Diamond Jewellery",
		img: diamond_default,
		tag: "Brilliance"
	},
	{
		title: "Bridal Collection",
		desc: "Wedding Sets & Bridal Necklaces",
		img: bridal_default,
		tag: "Wedding"
	},
	{
		title: "Traditional Collection",
		desc: "Heritage & Temple Designs",
		img: traditional_default,
		tag: "Legacy"
	}
];
var reasons = [
	{
		icon: ShieldCheck,
		title: "Trusted Jewellery Store",
		desc: "Generations of families across Ballia trust us."
	},
	{
		icon: Award,
		title: "100% Transparency",
		desc: "Certified purity and honest pricing, every time."
	},
	{
		icon: Gem,
		title: "Premium Craftsmanship",
		desc: "Hand-finished pieces by master artisans."
	},
	{
		icon: Crown,
		title: "Bridal Specialists",
		desc: "Complete bridal sets tailored for your day."
	},
	{
		icon: Sparkles,
		title: "Elegant Collections",
		desc: "Curated designs blending tradition and modernity."
	},
	{
		icon: HeartHandshake,
		title: "Customer First",
		desc: "A relationship that lasts beyond the purchase."
	}
];
var galleryItems = [
	{
		src: g1_default,
		cat: "Gold",
		h: "tall"
	},
	{
		src: g2_default,
		cat: "Diamond",
		h: "short"
	},
	{
		src: g3_default,
		cat: "Gold",
		h: "tall"
	},
	{
		src: g4_default,
		cat: "Bridal",
		h: "short"
	},
	{
		src: g5_default,
		cat: "Traditional",
		h: "short"
	},
	{
		src: g6_default,
		cat: "Diamond",
		h: "tall"
	},
	{
		src: bridal_default,
		cat: "Bridal",
		h: "tall"
	},
	{
		src: traditional_default,
		cat: "Traditional",
		h: "short"
	}
];
var testimonials = [
	{
		name: "Priya Sharma",
		text: "Beautiful designs and excellent service. The bridal set was exactly what I dreamed of."
	},
	{
		name: "Rohit Verma",
		text: "Best jewellery shop in Ballia. Pure quality and absolutely transparent dealings."
	},
	{
		name: "Anjali Singh",
		text: "Trusted shop for wedding jewellery. The craftsmanship is breathtaking."
	}
];
function Home() {
	return /* @__PURE__ */ jsxs(Layout, { children: [
		/* @__PURE__ */ jsx(Hero, {}),
		/* @__PURE__ */ jsx(About, {}),
		/* @__PURE__ */ jsx(Collections, {}),
		/* @__PURE__ */ jsx(WhyUs, {}),
		/* @__PURE__ */ jsx(Gallery, {}),
		/* @__PURE__ */ jsx(Testimonials, {}),
		/* @__PURE__ */ jsx(InstagramSection, {}),
		/* @__PURE__ */ jsx(CTA, {})
	] });
}
function Hero() {
	return /* @__PURE__ */ jsxs("section", {
		id: "home",
		className: "relative min-h-screen overflow-hidden bg-ink",
		children: [
			/* @__PURE__ */ jsx("img", {
				src: hero_default,
				alt: "Luxury gold and diamond necklace by Banarasi Jewellers Ballia",
				className: "absolute inset-0 h-full w-full object-cover opacity-70 animate-slow-zoom",
				width: 1920,
				height: 1280
			}),
			/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/45 to-ink" }),
			/* @__PURE__ */ jsx("div", {
				className: "absolute inset-0 opacity-40",
				children: /* @__PURE__ */ jsx("div", { className: "animate-shimmer absolute inset-x-0 top-1/3 h-px" })
			}),
			/* @__PURE__ */ jsx("div", {
				className: "relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 lg:px-10 pt-32 pb-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-3xl animate-rise",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-gold",
							children: [/* @__PURE__ */ jsx(Sparkles, { size: 12 }), " Est. Ballia · Since Generations"]
						}),
						/* @__PURE__ */ jsxs("h1", {
							className: "mt-6 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-ivory",
							children: [
								"Timeless Elegance,",
								/* @__PURE__ */ jsx("br", {}),
								/* @__PURE__ */ jsx("span", {
									className: "text-gold-gradient italic",
									children: "Crafted for"
								}),
								" Generations"
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-7 max-w-xl text-lg text-ivory/75 leading-relaxed",
							children: "Discover exquisite gold and diamond jewellery designed to celebrate life's most precious moments — handcrafted with purity, trust and tradition at Banarasi Jewellers, Ballia."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-10 flex flex-wrap gap-4",
							children: [/* @__PURE__ */ jsxs("a", {
								href: "#collections",
								className: "group inline-flex items-center gap-3 rounded-full bg-gold-gradient px-7 py-4 text-sm uppercase tracking-[0.2em] text-ink font-medium shadow-luxe hover:brightness-110 transition",
								children: ["View Collection ", /* @__PURE__ */ jsx(ArrowRight, {
									size: 16,
									className: "transition group-hover:translate-x-1"
								})]
							}), /* @__PURE__ */ jsx(Link, {
								to: "/contact",
								className: "inline-flex items-center gap-3 rounded-full border border-gold/50 px-7 py-4 text-sm uppercase tracking-[0.2em] text-ivory hover:bg-gold hover:text-ink transition",
								children: "Contact Us"
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-14 grid grid-cols-3 gap-6 max-w-lg",
							children: [
								{
									n: "100%",
									l: "Certified Purity"
								},
								{
									n: "25+",
									l: "Years of Trust"
								},
								{
									n: "10K+",
									l: "Happy Families"
								}
							].map((s) => /* @__PURE__ */ jsxs("div", {
								className: "border-l border-gold/40 pl-4",
								children: [/* @__PURE__ */ jsx("div", {
									className: "font-display text-3xl text-gold-gradient",
									children: s.n
								}), /* @__PURE__ */ jsx("div", {
									className: "mt-1 text-[10px] uppercase tracking-[0.2em] text-ivory/60",
									children: s.l
								})]
							}, s.l))
						})
					]
				})
			})
		]
	});
}
function SectionHeading({ eyebrow, title, sub }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "text-center max-w-2xl mx-auto mb-14",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "text-[11px] uppercase tracking-[0.35em] text-gold",
				children: eyebrow
			}),
			/* @__PURE__ */ jsx("h2", {
				className: "mt-4 font-display text-4xl sm:text-5xl text-foreground",
				children: title
			}),
			sub && /* @__PURE__ */ jsx("p", {
				className: "mt-5 text-muted-foreground leading-relaxed",
				children: sub
			}),
			/* @__PURE__ */ jsx("div", { className: "mx-auto mt-6 h-px w-24 bg-gold-gradient" })
		]
	});
}
function About() {
	return /* @__PURE__ */ jsx("section", {
		id: "about",
		className: "py-28 bg-background relative overflow-hidden",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-5 lg:px-10 grid lg:grid-cols-2 gap-16 items-center",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ jsx("div", { className: "absolute -inset-6 rounded-3xl bg-gold-gradient opacity-20 blur-2xl" }),
					/* @__PURE__ */ jsx("img", {
						src: bridal_default,
						alt: "Heritage Indian jewellery craftsmanship",
						className: "relative rounded-3xl shadow-luxe object-cover w-full aspect-[4/5]",
						loading: "lazy",
						width: 1024,
						height: 1280
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "absolute -bottom-6 -right-4 sm:-right-6 glass rounded-2xl p-5 max-w-[220px] shadow-luxe",
						children: [/* @__PURE__ */ jsx("div", {
							className: "font-display text-2xl text-foreground",
							children: "Since Generations"
						}), /* @__PURE__ */ jsx("div", {
							className: "text-xs text-muted-foreground mt-1",
							children: "Trusted by families of Ballia"
						})]
					})
				]
			}), /* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("div", {
					className: "text-[11px] uppercase tracking-[0.35em] text-gold",
					children: "About Us"
				}),
				/* @__PURE__ */ jsxs("h2", {
					className: "mt-4 font-display text-4xl sm:text-5xl leading-tight",
					children: [
						"Where every ornament becomes a ",
						/* @__PURE__ */ jsx("span", {
							className: "text-gold-gradient italic",
							children: "family heirloom"
						}),
						"."
					]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-6 text-muted-foreground leading-relaxed",
					children: "Banarasi Jewellers has earned the trust of families in Ballia through quality craftsmanship, purity, transparency, and exceptional customer service. We believe every piece of jewellery tells a story and becomes a cherished part of your family's legacy."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-10 grid sm:grid-cols-2 gap-4",
					children: [
						{
							t: "Trusted Local Jeweller",
							d: "A familiar name in Ballia."
						},
						{
							t: "Certified Purity",
							d: "Hallmarked & assured."
						},
						{
							t: "Elegant Designs",
							d: "Tradition meets modernity."
						},
						{
							t: "Customer Satisfaction",
							d: "Service beyond the sale."
						}
					].map((f) => /* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-border bg-card p-5 hover:border-gold/60 transition",
						children: [/* @__PURE__ */ jsx("div", {
							className: "font-display text-lg",
							children: f.t
						}), /* @__PURE__ */ jsx("div", {
							className: "mt-1 text-sm text-muted-foreground",
							children: f.d
						})]
					}, f.t))
				})
			] })]
		})
	});
}
function Collections() {
	return /* @__PURE__ */ jsx("section", {
		id: "collections",
		className: "py-28 bg-gradient-to-b from-background to-secondary/40",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-5 lg:px-10",
			children: [/* @__PURE__ */ jsx(SectionHeading, {
				eyebrow: "Our Collections",
				title: /* @__PURE__ */ jsxs(Fragment, { children: ["Curated for ", /* @__PURE__ */ jsx("span", {
					className: "text-gold-gradient italic",
					children: "every occasion"
				})] }),
				sub: "From everyday elegance to bridal grandeur, every piece is crafted to be treasured."
			}), /* @__PURE__ */ jsx("div", {
				className: "grid gap-6 md:grid-cols-2 lg:grid-cols-4",
				children: collections.map((c) => /* @__PURE__ */ jsxs("a", {
					href: "#gallery",
					className: "group relative overflow-hidden rounded-3xl bg-ink aspect-[3/4] shadow-soft hover:shadow-luxe transition-all duration-500",
					children: [
						/* @__PURE__ */ jsx("img", {
							src: c.img,
							alt: c.title,
							loading: "lazy",
							className: "absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-[1200ms] group-hover:scale-110"
						}),
						/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" }),
						/* @__PURE__ */ jsx("div", {
							className: "absolute top-5 left-5",
							children: /* @__PURE__ */ jsx("span", {
								className: "rounded-full glass-dark px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-gold",
								children: c.tag
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "absolute bottom-0 inset-x-0 p-6",
							children: [
								/* @__PURE__ */ jsx("h3", {
									className: "font-display text-2xl text-ivory",
									children: c.title
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-sm text-ivory/70",
									children: c.desc
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold",
									children: ["Explore ", /* @__PURE__ */ jsx(ArrowRight, {
										size: 14,
										className: "transition group-hover:translate-x-1"
									})]
								})
							]
						})
					]
				}, c.title))
			})]
		})
	});
}
function WhyUs() {
	return /* @__PURE__ */ jsxs("section", {
		id: "why",
		className: "py-28 bg-ink text-ivory relative overflow-hidden",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 top-0 h-px bg-gold-gradient opacity-60" }),
			/* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_30%,rgba(212,175,55,0.25),transparent_60%),radial-gradient(circle_at_80%_70%,rgba(212,175,55,0.18),transparent_60%)]" }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative mx-auto max-w-7xl px-5 lg:px-10",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-center max-w-2xl mx-auto mb-14",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "text-[11px] uppercase tracking-[0.35em] text-gold",
							children: "Why Choose Us"
						}),
						/* @__PURE__ */ jsxs("h2", {
							className: "mt-4 font-display text-4xl sm:text-5xl text-ivory",
							children: [
								"A promise of ",
								/* @__PURE__ */ jsx("span", {
									className: "text-gold-gradient italic",
									children: "purity"
								}),
								" and trust"
							]
						}),
						/* @__PURE__ */ jsx("div", { className: "mx-auto mt-6 h-px w-24 bg-gold-gradient" })
					]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
					children: reasons.map((r) => /* @__PURE__ */ jsxs("div", {
						className: "glass-dark rounded-2xl p-7 hover:-translate-y-1 hover:border-gold/60 transition",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "grid h-12 w-12 place-items-center rounded-full bg-gold-gradient text-ink",
								children: /* @__PURE__ */ jsx(r.icon, { size: 20 })
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "mt-5 font-display text-xl text-ivory",
								children: r.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 text-sm text-ivory/65 leading-relaxed",
								children: r.desc
							})
						]
					}, r.title))
				})]
			})
		]
	});
}
var filters = [
	"All",
	"Gold",
	"Diamond",
	"Bridal",
	"Traditional"
];
function Gallery() {
	const [filter, setFilter] = useState("All");
	const [lightbox, setLightbox] = useState(null);
	const items = galleryItems.filter((i) => filter === "All" || i.cat === filter);
	useEffect(() => {
		if (lightbox === null) return;
		const onKey = (e) => {
			if (e.key === "Escape") setLightbox(null);
			if (e.key === "ArrowRight") setLightbox((n) => n === null ? n : (n + 1) % items.length);
			if (e.key === "ArrowLeft") setLightbox((n) => n === null ? n : (n - 1 + items.length) % items.length);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [lightbox, items.length]);
	return /* @__PURE__ */ jsxs("section", {
		id: "gallery",
		className: "py-28 bg-background",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-5 lg:px-10",
			children: [
				/* @__PURE__ */ jsx(SectionHeading, {
					eyebrow: "Gallery",
					title: /* @__PURE__ */ jsxs(Fragment, { children: ["A glimpse of our ", /* @__PURE__ */ jsx("span", {
						className: "text-gold-gradient italic",
						children: "artistry"
					})] })
				}),
				/* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap justify-center gap-3 mb-10",
					children: filters.map((f) => /* @__PURE__ */ jsx("button", {
						onClick: () => setFilter(f),
						className: `rounded-full px-5 py-2 text-xs uppercase tracking-[0.2em] transition ${filter === f ? "bg-gold-gradient text-ink shadow-luxe" : "border border-border text-muted-foreground hover:border-gold hover:text-foreground"}`,
						children: f
					}, f))
				}),
				/* @__PURE__ */ jsx("div", {
					className: "columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]",
					children: items.map((it, i) => /* @__PURE__ */ jsxs("button", {
						onClick: () => setLightbox(i),
						className: "mb-4 block w-full overflow-hidden rounded-2xl group relative",
						children: [
							/* @__PURE__ */ jsx("img", {
								src: it.src,
								alt: `${it.cat} jewellery`,
								loading: "lazy",
								className: `w-full object-cover transition-transform duration-700 group-hover:scale-105 ${it.h === "tall" ? "aspect-[3/4]" : "aspect-square"}`
							}),
							/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition" }),
							/* @__PURE__ */ jsx("div", {
								className: "absolute bottom-3 left-3 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-foreground opacity-0 group-hover:opacity-100 transition",
								children: it.cat
							})
						]
					}, i))
				})
			]
		}), lightbox !== null && /* @__PURE__ */ jsxs("div", {
			className: "fixed inset-0 z-50 grid place-items-center bg-ink/95 backdrop-blur p-4 animate-rise",
			onClick: () => setLightbox(null),
			children: [
				/* @__PURE__ */ jsx("button", {
					"aria-label": "Close",
					className: "absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full glass-dark text-ivory",
					onClick: () => setLightbox(null),
					children: /* @__PURE__ */ jsx(X, { size: 20 })
				}),
				/* @__PURE__ */ jsx("button", {
					"aria-label": "Previous",
					onClick: (e) => {
						e.stopPropagation();
						setLightbox((n) => n === null ? n : (n - 1 + items.length) % items.length);
					},
					className: "absolute left-3 sm:left-8 grid h-12 w-12 place-items-center rounded-full glass-dark text-ivory",
					children: /* @__PURE__ */ jsx(ChevronLeft, {})
				}),
				/* @__PURE__ */ jsx("img", {
					src: items[lightbox].src,
					alt: "",
					className: "max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-luxe",
					onClick: (e) => e.stopPropagation()
				}),
				/* @__PURE__ */ jsx("button", {
					"aria-label": "Next",
					onClick: (e) => {
						e.stopPropagation();
						setLightbox((n) => n === null ? n : (n + 1) % items.length);
					},
					className: "absolute right-3 sm:right-8 grid h-12 w-12 place-items-center rounded-full glass-dark text-ivory",
					children: /* @__PURE__ */ jsx(ChevronRight, {})
				})
			]
		})]
	});
}
function Testimonials() {
	const [i, setI] = useState(0);
	useEffect(() => {
		const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5500);
		return () => clearInterval(t);
	}, []);
	return /* @__PURE__ */ jsx("section", {
		className: "py-28 bg-secondary/40",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-4xl px-5 lg:px-10 text-center",
			children: [/* @__PURE__ */ jsx(SectionHeading, {
				eyebrow: "Testimonials",
				title: /* @__PURE__ */ jsxs(Fragment, { children: ["Loved by ", /* @__PURE__ */ jsx("span", {
					className: "text-gold-gradient italic",
					children: "our families"
				})] })
			}), /* @__PURE__ */ jsxs("div", {
				className: "relative glass rounded-3xl p-10 sm:p-14 shadow-luxe",
				children: [
					/* @__PURE__ */ jsx(Quote, {
						className: "mx-auto text-gold",
						size: 36
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "mt-6 font-display text-2xl sm:text-3xl leading-snug text-foreground min-h-[120px]",
						children: [
							"\"",
							testimonials[i].text,
							"\""
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-6 text-gold text-lg tracking-widest",
						children: "★★★★★"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-2 text-sm uppercase tracking-[0.25em] text-muted-foreground",
						children: ["— ", testimonials[i].name]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-8 flex justify-center gap-2",
						children: testimonials.map((_, idx) => /* @__PURE__ */ jsx("button", {
							onClick: () => setI(idx),
							"aria-label": `Show testimonial ${idx + 1}`,
							className: `h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-gold" : "w-3 bg-border"}`
						}, idx))
					})
				]
			})]
		})
	});
}
function InstagramSection() {
	return /* @__PURE__ */ jsx("section", {
		className: "py-28 bg-background",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-5 lg:px-10",
			children: [
				/* @__PURE__ */ jsx(SectionHeading, {
					eyebrow: "@banarasi_jewellers_ballia",
					title: /* @__PURE__ */ jsxs(Fragment, { children: ["Follow our ", /* @__PURE__ */ jsx("span", {
						className: "text-gold-gradient italic",
						children: "latest designs"
					})] })
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3",
					children: [
						g1_default,
						g3_default,
						g5_default,
						bridal_default,
						diamond_default,
						traditional_default
					].map((src, i) => /* @__PURE__ */ jsxs("a", {
						href: "https://www.instagram.com/banarasi_jewellers_ballia/",
						target: "_blank",
						rel: "noreferrer",
						className: "group relative aspect-square overflow-hidden rounded-2xl",
						children: [/* @__PURE__ */ jsx("img", {
							src,
							alt: "Instagram showcase",
							loading: "lazy",
							className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
						}), /* @__PURE__ */ jsx("div", {
							className: "absolute inset-0 bg-ink/0 group-hover:bg-ink/60 transition grid place-items-center",
							children: /* @__PURE__ */ jsx(Instagram, { className: "text-ivory opacity-0 group-hover:opacity-100 transition" })
						})]
					}, i))
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-10 text-center",
					children: /* @__PURE__ */ jsxs("a", {
						href: "https://www.instagram.com/banarasi_jewellers_ballia/",
						target: "_blank",
						rel: "noreferrer",
						className: "inline-flex items-center gap-3 rounded-full bg-gold-gradient px-7 py-4 text-sm uppercase tracking-[0.2em] text-ink font-medium shadow-luxe hover:brightness-110 transition",
						children: [/* @__PURE__ */ jsx(Instagram, { size: 16 }), " Visit Instagram"]
					})
				})
			]
		})
	});
}
function CTA() {
	return /* @__PURE__ */ jsxs("section", {
		className: "py-24 bg-ink relative overflow-hidden",
		children: [/* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.35),transparent_70%)]" }), /* @__PURE__ */ jsxs("div", {
			className: "relative mx-auto max-w-4xl px-5 text-center",
			children: [
				/* @__PURE__ */ jsxs("h2", {
					className: "font-display text-4xl sm:text-6xl text-ivory",
					children: [
						"Begin your ",
						/* @__PURE__ */ jsx("span", {
							className: "text-gold-gradient italic",
							children: "legacy"
						}),
						" today"
					]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-5 text-ivory/70 max-w-xl mx-auto",
					children: "Visit our showroom in Ballia or speak with us directly. Our team is ready to help you find the perfect piece."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-9 flex flex-wrap justify-center gap-4",
					children: [/* @__PURE__ */ jsx(Link, {
						to: "/contact",
						className: "rounded-full bg-gold-gradient px-7 py-4 text-sm uppercase tracking-[0.2em] text-ink font-medium shadow-luxe",
						children: "Visit Showroom"
					}), /* @__PURE__ */ jsx("a", {
						href: "https://wa.me/917985092225",
						target: "_blank",
						rel: "noreferrer",
						className: "rounded-full border border-gold/50 px-7 py-4 text-sm uppercase tracking-[0.2em] text-ivory hover:bg-gold hover:text-ink transition",
						children: "Chat on WhatsApp"
					})]
				})
			]
		})]
	});
}
//#endregion
export { Home as component };
