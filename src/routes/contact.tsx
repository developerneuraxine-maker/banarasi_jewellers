import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { MapPin, Phone, Mail, Instagram, Send, CheckCircle2 } from "lucide-react";
import { Layout } from "@/components/site/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Banarasi Jewellers Ballia | Visit Our Showroom" },
      {
        name: "description",
        content:
          "Visit Banarasi Jewellers at NCC Tiraha, Ballia. Call +91 79850 92225 or message us on WhatsApp for gold, diamond and bridal jewellery.",
      },
      { property: "og:title", content: "Contact Banarasi Jewellers Ballia" },
      {
        property: "og:description",
        content: "Visit our showroom in Ballia or message us on WhatsApp.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  phone: z.string().trim().min(7, "Valid phone required").max(20),
  email: z.string().trim().email("Invalid email").max(120),
  message: z.string().trim().min(5, "Please write a message").max(800),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const issue of result.error.issues) {
        errs[issue.path[0] as string] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    const text =
      `Hello Banarasi Jewellers!%0A%0AName: ${encodeURIComponent(form.name)}` +
      `%0APhone: ${encodeURIComponent(form.phone)}` +
      `%0AEmail: ${encodeURIComponent(form.email)}` +
      `%0A%0A${encodeURIComponent(form.message)}`;
    window.open(`https://wa.me/917985092225?text=${text}`, "_blank");
    setSent(true);
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <Layout>
      <section className="relative pt-40 pb-20 bg-ink text-ivory overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_30%,rgba(212,175,55,0.35),transparent_60%)]" />
        <div className="relative mx-auto max-w-5xl px-5 lg:px-10 text-center">
          <div className="text-[11px] uppercase tracking-[0.35em] text-gold">Get In Touch</div>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl">
            We'd love to <span className="text-gold-gradient italic">hear from you</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-ivory/70">
            Visit our showroom, give us a call, or send us a message — we're here to help you find
            the perfect piece.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 grid lg:grid-cols-2 gap-10">
          <div className="space-y-5">
            <InfoCard
              icon={MapPin}
              title="Visit Showroom"
              lines={["Banarasi Jewellers", "NCC Tiraha, Ballia", "Uttar Pradesh, India"]}
            />
            <InfoCard
              icon={Phone}
              title="Call Us"
              lines={["+91 79850 92225"]}
              href="tel:+917985092225"
            />
            <InfoCard
              icon={Mail}
              title="Email"
              lines={["26abhisheksoni@gmail.com"]}
              href="mailto:26abhisheksoni@gmail.com"
            />
            <InfoCard
              icon={Instagram}
              title="Instagram"
              lines={["@banarasi_jewellers_ballia"]}
              href="https://www.instagram.com/banarasi_jewellers_ballia/"
            />

            <div className="rounded-3xl overflow-hidden border border-border shadow-soft aspect-[4/3]">
              <iframe
                title="Banarasi Jewellers Location"
                src="https://www.google.com/maps?q=NCC+Tiraha+Ballia&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              />
            </div>
          </div>

          <form
            onSubmit={submit}
            className="rounded-3xl glass shadow-luxe p-8 sm:p-10 space-y-5 h-fit"
          >
            <h2 className="font-display text-3xl">Send a message</h2>
            <p className="text-sm text-muted-foreground">
              Fill in your details and we'll connect with you on WhatsApp.
            </p>

            <Field label="Your Name" error={errors.name}>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                maxLength={80}
                className="input-luxe"
                placeholder="Enter your name"
              />
            </Field>
            <Field label="Phone" error={errors.phone}>
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                maxLength={20}
                className="input-luxe"
                placeholder="+91 ..."
              />
            </Field>
            <Field label="Email" error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                maxLength={120}
                className="input-luxe"
                placeholder="you@example.com"
              />
            </Field>
            <Field label="Message" error={errors.message}>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                maxLength={800}
                rows={5}
                className="input-luxe resize-none"
                placeholder="Tell us what you're looking for..."
              />
            </Field>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gold-gradient px-7 py-4 text-sm uppercase tracking-[0.2em] text-ink font-medium shadow-luxe hover:brightness-110 transition"
            >
              <Send size={16} /> Send Message
            </button>

            {sent && (
              <div className="flex items-center gap-2 text-sm text-foreground bg-gold/15 border border-gold/40 rounded-xl p-3">
                <CheckCircle2 size={18} className="text-gold" /> Thank you! Opening WhatsApp to
                complete your message.
              </div>
            )}
          </form>
        </div>
      </section>

      <style>{`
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
      `}</style>
    </Layout>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{label}</span>
      <div className="mt-2">{children}</div>
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

function InfoCard({
  icon: Icon,
  title,
  lines,
  href,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  lines: string[];
  href?: string;
}) {
  const content = (
    <div className="flex gap-5 items-start rounded-2xl border border-border bg-card p-6 hover:border-gold/60 hover:shadow-soft transition">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold-gradient text-ink">
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <div className="font-display text-xl">{title}</div>
        {lines.map((l) => (
          <div key={l} className="text-sm text-muted-foreground mt-0.5 break-words">
            {l}
          </div>
        ))}
      </div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  );
}
