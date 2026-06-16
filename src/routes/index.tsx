import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Sparkles,
  ShieldCheck,
  Gem,
  HeartHandshake,
  Crown,
  Award,
  Quote,
  Instagram,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Layout } from "@/components/site/Layout";
import hero from "@/assets/hero.jpg";
import gold from "@/assets/gold.jpg";
import diamond from "@/assets/diamond.jpg";
import bridal from "@/assets/bridal.jpg";
import traditional from "@/assets/traditional.jpg";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Banarasi Jewellers Ballia | Gold, Diamond & Bridal Jewellery" },
      {
        name: "description",
        content:
          "Discover premium gold, diamond and bridal jewellery at Banarasi Jewellers Ballia. Trusted craftsmanship, elegant designs and exceptional service.",
      },
      {
        name: "keywords",
        content:
          "Banarasi Jewellers Ballia, Gold Jewellery Ballia, Diamond Jewellery Ballia, Bridal Jewellery Ballia, Jewellery Shop Ballia",
      },
      {
        property: "og:title",
        content: "Banarasi Jewellers Ballia | Gold, Diamond & Bridal Jewellery",
      },
      {
        property: "og:description",
        content: "Premium gold, diamond and bridal jewellery in Ballia.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const collections = [
  {
    title: "Gold Collection",
    desc: "Necklaces, Chains, Bangles & Earrings",
    img: gold,
    tag: "Heritage",
  },
  {
    title: "Diamond Collection",
    desc: "Luxury Diamond Jewellery",
    img: diamond,
    tag: "Brilliance",
  },
  {
    title: "Bridal Collection",
    desc: "Wedding Sets & Bridal Necklaces",
    img: bridal,
    tag: "Wedding",
  },
  {
    title: "Traditional Collection",
    desc: "Heritage & Temple Designs",
    img: traditional,
    tag: "Legacy",
  },
];

const reasons = [
  {
    icon: ShieldCheck,
    title: "Trusted Jewellery Store",
    desc: "Generations of families across Ballia trust us.",
  },
  {
    icon: Award,
    title: "100% Transparency",
    desc: "Certified purity and honest pricing, every time.",
  },
  { icon: Gem, title: "Premium Craftsmanship", desc: "Hand-finished pieces by master artisans." },
  { icon: Crown, title: "Bridal Specialists", desc: "Complete bridal sets tailored for your day." },
  {
    icon: Sparkles,
    title: "Elegant Collections",
    desc: "Curated designs blending tradition and modernity.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    desc: "A relationship that lasts beyond the purchase.",
  },
];

const galleryItems = [
  { src: g1, cat: "Gold", h: "tall" },
  { src: g2, cat: "Diamond", h: "short" },
  { src: g3, cat: "Gold", h: "tall" },
  { src: g4, cat: "Bridal", h: "short" },
  { src: g5, cat: "Traditional", h: "short" },
  { src: g6, cat: "Diamond", h: "tall" },
  { src: bridal, cat: "Bridal", h: "tall" },
  { src: traditional, cat: "Traditional", h: "short" },
];

const testimonials = [
  {
    name: "Priya Sharma",
    text: "Beautiful designs and excellent service. The bridal set was exactly what I dreamed of.",
  },
  {
    name: "Rohit Verma",
    text: "Best jewellery shop in Ballia. Pure quality and absolutely transparent dealings.",
  },
  {
    name: "Anjali Singh",
    text: "Trusted shop for wedding jewellery. The craftsmanship is breathtaking.",
  },
];

function Home() {
  return (
    <Layout>
      <Hero />
      <About />
      <Collections />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <InstagramSection />
      <CTA />
    </Layout>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-ink">
      <img
        src={hero}
        alt="Luxury gold and diamond necklace by Banarasi Jewellers Ballia"
        className="absolute inset-0 h-full w-full object-cover opacity-70 animate-slow-zoom"
        width={1920}
        height={1280}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/45 to-ink" />
      <div className="absolute inset-0 opacity-40">
        <div className="animate-shimmer absolute inset-x-0 top-1/3 h-px" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 lg:px-10 pt-32 pb-20">
        <div className="max-w-3xl animate-rise">
          <div className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-gold">
            <Sparkles size={12} /> Est. Ballia · Since Generations
          </div>
          <h1 className="mt-6 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-ivory">
            Timeless Elegance,
            <br />
            <span className="text-gold-gradient italic">Crafted for</span> Generations
          </h1>
          <p className="mt-7 max-w-xl text-lg text-ivory/75 leading-relaxed">
            Discover exquisite gold and diamond jewellery designed to celebrate life's most precious
            moments — handcrafted with purity, trust and tradition at Banarasi Jewellers, Ballia.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#collections"
              className="group inline-flex items-center gap-3 rounded-full bg-gold-gradient px-7 py-4 text-sm uppercase tracking-[0.2em] text-ink font-medium shadow-luxe hover:brightness-110 transition"
            >
              View Collection{" "}
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-gold/50 px-7 py-4 text-sm uppercase tracking-[0.2em] text-ivory hover:bg-gold hover:text-ink transition"
            >
              Contact Us
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { n: "100%", l: "Certified Purity" },
              { n: "25+", l: "Years of Trust" },
              { n: "10K+", l: "Happy Families" },
            ].map((s) => (
              <div key={s.l} className="border-l border-gold/40 pl-4">
                <div className="font-display text-3xl text-gold-gradient">{s.n}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-14">
      <div className="text-[11px] uppercase tracking-[0.35em] text-gold">{eyebrow}</div>
      <h2 className="mt-4 font-display text-4xl sm:text-5xl text-foreground">{title}</h2>
      {sub && <p className="mt-5 text-muted-foreground leading-relaxed">{sub}</p>}
      <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-28 bg-background relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -inset-6 rounded-3xl bg-gold-gradient opacity-20 blur-2xl" />
          <img
            src={bridal}
            alt="Heritage Indian jewellery craftsmanship"
            className="relative rounded-3xl shadow-luxe object-cover w-full aspect-[4/5]"
            loading="lazy"
            width={1024}
            height={1280}
          />
          <div className="absolute -bottom-6 -right-4 sm:-right-6 glass rounded-2xl p-5 max-w-[220px] shadow-luxe">
            <div className="font-display text-2xl text-foreground">Since Generations</div>
            <div className="text-xs text-muted-foreground mt-1">Trusted by families of Ballia</div>
          </div>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-[0.35em] text-gold">About Us</div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-tight">
            Where every ornament becomes a{" "}
            <span className="text-gold-gradient italic">family heirloom</span>.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Banarasi Jewellers has earned the trust of families in Ballia through quality
            craftsmanship, purity, transparency, and exceptional customer service. We believe every
            piece of jewellery tells a story and becomes a cherished part of your family's legacy.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {[
              { t: "Trusted Local Jeweller", d: "A familiar name in Ballia." },
              { t: "Certified Purity", d: "Hallmarked & assured." },
              { t: "Elegant Designs", d: "Tradition meets modernity." },
              { t: "Customer Satisfaction", d: "Service beyond the sale." },
            ].map((f) => (
              <div
                key={f.t}
                className="rounded-2xl border border-border bg-card p-5 hover:border-gold/60 transition"
              >
                <div className="font-display text-lg">{f.t}</div>
                <div className="mt-1 text-sm text-muted-foreground">{f.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section id="collections" className="py-28 bg-gradient-to-b from-background to-secondary/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Our Collections"
          title={
            <>
              Curated for <span className="text-gold-gradient italic">every occasion</span>
            </>
          }
          sub="From everyday elegance to bridal grandeur, every piece is crafted to be treasured."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {collections.map((c) => (
            <a
              key={c.title}
              href="#gallery"
              className="group relative overflow-hidden rounded-3xl bg-ink aspect-[3/4] shadow-soft hover:shadow-luxe transition-all duration-500"
            >
              <img
                src={c.img}
                alt={c.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-[1200ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute top-5 left-5">
                <span className="rounded-full glass-dark px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-gold">
                  {c.tag}
                </span>
              </div>
              <div className="absolute bottom-0 inset-x-0 p-6">
                <h3 className="font-display text-2xl text-ivory">{c.title}</h3>
                <p className="mt-1 text-sm text-ivory/70">{c.desc}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
                  Explore <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why" className="py-28 bg-ink text-ivory relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gold-gradient opacity-60" />
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_30%,rgba(212,175,55,0.25),transparent_60%),radial-gradient(circle_at_80%_70%,rgba(212,175,55,0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-[11px] uppercase tracking-[0.35em] text-gold">Why Choose Us</div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl text-ivory">
            A promise of <span className="text-gold-gradient italic">purity</span> and trust
          </h2>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="glass-dark rounded-2xl p-7 hover:-translate-y-1 hover:border-gold/60 transition"
            >
              <div className="grid h-12 w-12 place-items-center rounded-full bg-gold-gradient text-ink">
                <r.icon size={20} />
              </div>
              <h3 className="mt-5 font-display text-xl text-ivory">{r.title}</h3>
              <p className="mt-2 text-sm text-ivory/65 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const filters = ["All", "Gold", "Diamond", "Bridal", "Traditional"] as const;

function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = galleryItems.filter((i) => filter === "All" || i.cat === filter);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((n) => (n === null ? n : (n + 1) % items.length));
      if (e.key === "ArrowLeft")
        setLightbox((n) => (n === null ? n : (n - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, items.length]);

  return (
    <section id="gallery" className="py-28 bg-background">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Gallery"
          title={
            <>
              A glimpse of our <span className="text-gold-gradient italic">artistry</span>
            </>
          }
        />

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.2em] transition ${
                filter === f
                  ? "bg-gold-gradient text-ink shadow-luxe"
                  : "border border-border text-muted-foreground hover:border-gold hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          {items.map((it, i) => (
            <button
              key={i}
              onClick={() => setLightbox(i)}
              className="mb-4 block w-full overflow-hidden rounded-2xl group relative"
            >
              <img
                src={it.src}
                alt={`${it.cat} jewellery`}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                  it.h === "tall" ? "aspect-[3/4]" : "aspect-square"
                }`}
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition" />
              <div className="absolute bottom-3 left-3 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-foreground opacity-0 group-hover:opacity-100 transition">
                {it.cat}
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-ink/95 backdrop-blur p-4 animate-rise"
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Close"
            className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full glass-dark text-ivory"
            onClick={() => setLightbox(null)}
          >
            <X size={20} />
          </button>
          <button
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((n) => (n === null ? n : (n - 1 + items.length) % items.length));
            }}
            className="absolute left-3 sm:left-8 grid h-12 w-12 place-items-center rounded-full glass-dark text-ivory"
          >
            <ChevronLeft />
          </button>
          <img
            src={items[lightbox].src}
            alt=""
            className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-luxe"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((n) => (n === null ? n : (n + 1) % items.length));
            }}
            className="absolute right-3 sm:right-8 grid h-12 w-12 place-items-center rounded-full glass-dark text-ivory"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-28 bg-secondary/40">
      <div className="mx-auto max-w-4xl px-5 lg:px-10 text-center">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Loved by <span className="text-gold-gradient italic">our families</span>
            </>
          }
        />
        <div className="relative glass rounded-3xl p-10 sm:p-14 shadow-luxe">
          <Quote className="mx-auto text-gold" size={36} />
          <p className="mt-6 font-display text-2xl sm:text-3xl leading-snug text-foreground min-h-[120px]">
            "{testimonials[i].text}"
          </p>
          <div className="mt-6 text-gold text-lg tracking-widest">★★★★★</div>
          <div className="mt-2 text-sm uppercase tracking-[0.25em] text-muted-foreground">
            — {testimonials[i].name}
          </div>
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === i ? "w-8 bg-gold" : "w-3 bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function InstagramSection() {
  const images = [g1, g3, g5, bridal, diamond, traditional];
  return (
    <section className="py-28 bg-background">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="@banarasi_jewellers_ballia"
          title={
            <>
              Follow our <span className="text-gold-gradient italic">latest designs</span>
            </>
          }
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {images.map((src, i) => (
            <a
              key={i}
              href="https://www.instagram.com/banarasi_jewellers_ballia/"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <img
                src={src}
                alt="Instagram showcase"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/60 transition grid place-items-center">
                <Instagram className="text-ivory opacity-0 group-hover:opacity-100 transition" />
              </div>
            </a>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="https://www.instagram.com/banarasi_jewellers_ballia/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-gold-gradient px-7 py-4 text-sm uppercase tracking-[0.2em] text-ink font-medium shadow-luxe hover:brightness-110 transition"
          >
            <Instagram size={16} /> Visit Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24 bg-ink relative overflow-hidden">
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.35),transparent_70%)]" />
      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <h2 className="font-display text-4xl sm:text-6xl text-ivory">
          Begin your <span className="text-gold-gradient italic">legacy</span> today
        </h2>
        <p className="mt-5 text-ivory/70 max-w-xl mx-auto">
          Visit our showroom in Ballia or speak with us directly. Our team is ready to help you find
          the perfect piece.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            to="/contact"
            className="rounded-full bg-gold-gradient px-7 py-4 text-sm uppercase tracking-[0.2em] text-ink font-medium shadow-luxe"
          >
            Visit Showroom
          </Link>
          <a
            href="https://wa.me/917985092225"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-gold/50 px-7 py-4 text-sm uppercase tracking-[0.2em] text-ivory hover:bg-gold hover:text-ink transition"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
