import { Instagram, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-ink text-ivory pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gold-gradient opacity-70" />
      <div className="mx-auto max-w-7xl px-5 lg:px-10 grid gap-12 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-gold-gradient text-ink font-display text-2xl">
              B
            </div>
            <div>
              <div className="font-display text-2xl">
                Banarasi <span className="text-gold-gradient">Jewellers</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-gold-soft/80">
                Your Trust, Our Tradition
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm text-ivory/65 leading-relaxed max-w-xs">
            Crafting timeless gold, diamond and bridal jewellery in the heart of Ballia for
            generations of families.
          </p>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.25em] text-gold mb-5">Explore</h4>
          <ul className="space-y-3 text-sm text-ivory/75">
            <li>
              <a href="/#home" className="hover:text-gold transition">
                Home
              </a>
            </li>
            <li>
              <a href="/#about" className="hover:text-gold transition">
                About Us
              </a>
            </li>
            <li>
              <a href="/#collections" className="hover:text-gold transition">
                Collections
              </a>
            </li>
            <li>
              <a href="/#gallery" className="hover:text-gold transition">
                Gallery
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-gold transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.25em] text-gold mb-5">Visit Us</h4>
          <ul className="space-y-3 text-sm text-ivory/75">
            <li className="flex gap-3">
              <MapPin size={16} className="text-gold mt-0.5 shrink-0" /> NCC Tiraha, Ballia, Uttar
              Pradesh, India
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="text-gold mt-0.5 shrink-0" />{" "}
              <a href="tel:+917985092225" className="hover:text-gold">
                +91 79850 92225
              </a>
            </li>
            <li className="flex gap-3">
              <Mail size={16} className="text-gold mt-0.5 shrink-0" />{" "}
              <a href="mailto:26abhisheksoni@gmail.com" className="hover:text-gold break-all">
                26abhisheksoni@gmail.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.25em] text-gold mb-5">Follow</h4>
          <a
            href="https://www.instagram.com/banarasi_jewellers_ballia/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-sm text-ivory hover:bg-gold hover:text-ink transition"
          >
            <Instagram size={16} /> @banarasi_jewellers_ballia
          </a>
          <a
            href="https://wa.me/917985092225"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold-gradient text-ink px-5 py-2.5 text-sm font-medium"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-16 border-t border-ivory/10 pt-6 text-center text-xs tracking-[0.2em] uppercase text-ivory/45">
        © 2026 Banarasi Jewellers · All Rights Reserved
      </div>
    </footer>
  );
}
