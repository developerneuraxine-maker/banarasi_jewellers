import { t as Layout } from "./Layout-CoWuE3A1.js";
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { z } from "zod";
import { CheckCircle2, Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
//#region src/routes/contact.tsx?tsr-split=component
var schema = z.object({
	name: z.string().trim().min(2, "Name is required").max(80),
	phone: z.string().trim().min(7, "Valid phone required").max(20),
	email: z.string().trim().email("Invalid email").max(120),
	message: z.string().trim().min(5, "Please write a message").max(800)
});
function ContactPage() {
	const [form, setForm] = useState({
		name: "",
		phone: "",
		email: "",
		message: ""
	});
	const [errors, setErrors] = useState({});
	const [sent, setSent] = useState(false);
	const submit = (e) => {
		e.preventDefault();
		const result = schema.safeParse(form);
		if (!result.success) {
			const errs = {};
			for (const issue of result.error.issues) errs[issue.path[0]] = issue.message;
			setErrors(errs);
			return;
		}
		setErrors({});
		const text = `Hello Banarasi Jewellers!%0A%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AEmail: ${encodeURIComponent(form.email)}%0A%0A${encodeURIComponent(form.message)}`;
		window.open(`https://wa.me/917985092225?text=${text}`, "_blank");
		setSent(true);
		setForm({
			name: "",
			phone: "",
			email: "",
			message: ""
		});
	};
	return /* @__PURE__ */ jsxs(Layout, { children: [
		/* @__PURE__ */ jsxs("section", {
			className: "relative pt-40 pb-20 bg-ink text-ivory overflow-hidden",
			children: [/* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_30%,rgba(212,175,55,0.35),transparent_60%)]" }), /* @__PURE__ */ jsxs("div", {
				className: "relative mx-auto max-w-5xl px-5 lg:px-10 text-center",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "text-[11px] uppercase tracking-[0.35em] text-gold",
						children: "Get In Touch"
					}),
					/* @__PURE__ */ jsxs("h1", {
						className: "mt-4 font-display text-5xl sm:text-7xl",
						children: ["We'd love to ", /* @__PURE__ */ jsx("span", {
							className: "text-gold-gradient italic",
							children: "hear from you"
						})]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-6 max-w-2xl mx-auto text-ivory/70",
						children: "Visit our showroom, give us a call, or send us a message — we're here to help you find the perfect piece."
					})
				]
			})]
		}),
		/* @__PURE__ */ jsx("section", {
			className: "py-20 bg-background",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-7xl px-5 lg:px-10 grid lg:grid-cols-2 gap-10",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "space-y-5",
					children: [
						/* @__PURE__ */ jsx(InfoCard, {
							icon: MapPin,
							title: "Visit Showroom",
							lines: [
								"Banarasi Jewellers",
								"NCC Tiraha, Ballia",
								"Uttar Pradesh, India"
							]
						}),
						/* @__PURE__ */ jsx(InfoCard, {
							icon: Phone,
							title: "Call Us",
							lines: ["+91 79850 92225"],
							href: "tel:+917985092225"
						}),
						/* @__PURE__ */ jsx(InfoCard, {
							icon: Mail,
							title: "Email",
							lines: ["26abhisheksoni@gmail.com"],
							href: "mailto:26abhisheksoni@gmail.com"
						}),
						/* @__PURE__ */ jsx(InfoCard, {
							icon: Instagram,
							title: "Instagram",
							lines: ["@banarasi_jewellers_ballia"],
							href: "https://www.instagram.com/banarasi_jewellers_ballia/"
						}),
						/* @__PURE__ */ jsx("div", {
							className: "rounded-3xl overflow-hidden border border-border shadow-soft aspect-[4/3]",
							children: /* @__PURE__ */ jsx("iframe", {
								title: "Banarasi Jewellers Location",
								src: "https://www.google.com/maps?q=NCC+Tiraha+Ballia&output=embed",
								width: "100%",
								height: "100%",
								loading: "lazy",
								referrerPolicy: "no-referrer-when-downgrade",
								className: "border-0"
							})
						})
					]
				}), /* @__PURE__ */ jsxs("form", {
					onSubmit: submit,
					className: "rounded-3xl glass shadow-luxe p-8 sm:p-10 space-y-5 h-fit",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "font-display text-3xl",
							children: "Send a message"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-sm text-muted-foreground",
							children: "Fill in your details and we'll connect with you on WhatsApp."
						}),
						/* @__PURE__ */ jsx(Field, {
							label: "Your Name",
							error: errors.name,
							children: /* @__PURE__ */ jsx("input", {
								value: form.name,
								onChange: (e) => setForm({
									...form,
									name: e.target.value
								}),
								maxLength: 80,
								className: "input-luxe",
								placeholder: "Enter your name"
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: "Phone",
							error: errors.phone,
							children: /* @__PURE__ */ jsx("input", {
								value: form.phone,
								onChange: (e) => setForm({
									...form,
									phone: e.target.value
								}),
								maxLength: 20,
								className: "input-luxe",
								placeholder: "+91 ..."
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: "Email",
							error: errors.email,
							children: /* @__PURE__ */ jsx("input", {
								type: "email",
								value: form.email,
								onChange: (e) => setForm({
									...form,
									email: e.target.value
								}),
								maxLength: 120,
								className: "input-luxe",
								placeholder: "you@example.com"
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: "Message",
							error: errors.message,
							children: /* @__PURE__ */ jsx("textarea", {
								value: form.message,
								onChange: (e) => setForm({
									...form,
									message: e.target.value
								}),
								maxLength: 800,
								rows: 5,
								className: "input-luxe resize-none",
								placeholder: "Tell us what you're looking for..."
							})
						}),
						/* @__PURE__ */ jsxs("button", {
							type: "submit",
							className: "w-full inline-flex items-center justify-center gap-3 rounded-full bg-gold-gradient px-7 py-4 text-sm uppercase tracking-[0.2em] text-ink font-medium shadow-luxe hover:brightness-110 transition",
							children: [/* @__PURE__ */ jsx(Send, { size: 16 }), " Send Message"]
						}),
						sent && /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2 text-sm text-foreground bg-gold/15 border border-gold/40 rounded-xl p-3",
							children: [/* @__PURE__ */ jsx(CheckCircle2, {
								size: 18,
								className: "text-gold"
							}), " Thank you! Opening WhatsApp to complete your message."]
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ jsx("style", { children: `
        .input-luxe {
          width: 100%;
          background: rgba(255,255,255,0.7);
          border: 1px solid var(--color-border);
          border-radius: 14px;
          padding: 14px 16px;
          font-size: 15px;
          color: var(--color-foreground);
          outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .input-luxe::placeholder { color: color-mix(in oklab, var(--color-foreground) 40%, transparent); }
        .input-luxe:focus {
          border-color: var(--color-gold);
          box-shadow: 0 0 0 4px color-mix(in oklab, var(--color-gold) 18%, transparent);
        }
      ` })
	] });
}
function Field({ label, error, children }) {
	return /* @__PURE__ */ jsxs("label", {
		className: "block",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "text-[11px] uppercase tracking-[0.25em] text-muted-foreground",
				children: label
			}),
			/* @__PURE__ */ jsx("div", {
				className: "mt-2",
				children
			}),
			error && /* @__PURE__ */ jsx("span", {
				className: "mt-1 block text-xs text-destructive",
				children: error
			})
		]
	});
}
function InfoCard({ icon: Icon, title, lines, href }) {
	const content = /* @__PURE__ */ jsxs("div", {
		className: "flex gap-5 items-start rounded-2xl border border-border bg-card p-6 hover:border-gold/60 hover:shadow-soft transition",
		children: [/* @__PURE__ */ jsx("div", {
			className: "grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold-gradient text-ink",
			children: /* @__PURE__ */ jsx(Icon, { size: 20 })
		}), /* @__PURE__ */ jsxs("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ jsx("div", {
				className: "font-display text-xl",
				children: title
			}), lines.map((l) => /* @__PURE__ */ jsx("div", {
				className: "text-sm text-muted-foreground mt-0.5 break-words",
				children: l
			}, l))]
		})]
	});
	return href ? /* @__PURE__ */ jsx("a", {
		href,
		target: href.startsWith("http") ? "_blank" : void 0,
		rel: "noreferrer",
		children: content
	}) : content;
}
//#endregion
export { ContactPage as component };
