import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Collections", href: "/#collections" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Why Us", href: "/#why" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? "glass-dark py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-10">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-gradient text-ink font-display text-xl font-semibold shadow-luxe">
            B
          </div>
          <div className="min-w-0 leading-tight">
            <div className="font-display text-lg sm:text-xl text-ivory tracking-wide">
              Banarasi <span className="text-gold-gradient">Jewellers</span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold-soft/80">
              Your Trust, Our Tradition
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm uppercase tracking-[0.18em] text-ivory/85 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+917985092225"
            className="rounded-full bg-gold-gradient px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-ink font-medium shadow-luxe hover:brightness-110 transition"
          >
            Call Now
          </a>
        </nav>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden grid h-10 w-10 place-items-center rounded-full glass-dark text-ivory"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden mx-5 mt-3 rounded-2xl glass-dark p-6 animate-rise">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-ivory/90 hover:text-gold"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+917985092225"
              className="mt-2 rounded-full bg-gold-gradient px-5 py-3 text-center text-xs uppercase tracking-[0.2em] text-ink font-medium"
            >
              Call +91 79850 92225
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
