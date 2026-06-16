import { Phone } from "lucide-react";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <a
        href="tel:+917985092225"
        aria-label="Call Banarasi Jewellers"
        className="group grid h-13 w-13 place-items-center rounded-full bg-gold-gradient text-ink shadow-luxe animate-pulse-gold"
        style={{ height: 52, width: 52 }}
      >
        <Phone size={22} />
      </a>
      <a
        href="https://wa.me/917985092225"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Banarasi Jewellers on WhatsApp"
        className="group relative grid place-items-center rounded-full text-white shadow-luxe animate-pulse-whatsapp"
        style={{ height: 56, width: 56, background: "#25D366" }}
      >
        <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden>
          <path d="M19.11 17.27c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35zM16.03 5.33c-5.91 0-10.7 4.78-10.7 10.67 0 1.88.49 3.71 1.43 5.32L5 27.33l6.16-1.62a10.7 10.7 0 0 0 4.87 1.17h.01c5.9 0 10.69-4.78 10.69-10.67 0-2.85-1.11-5.53-3.13-7.54a10.65 10.65 0 0 0-7.57-3.13zm0 19.55h-.01a8.88 8.88 0 0 1-4.52-1.23l-.32-.19-3.66.96.97-3.57-.21-.34a8.86 8.86 0 0 1-1.36-4.72c0-4.9 4-8.88 8.92-8.88 2.38 0 4.62.93 6.3 2.6a8.83 8.83 0 0 1 2.61 6.28c0 4.9-4 8.89-8.92 8.89z" />
        </svg>
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs text-ivory opacity-0 group-hover:opacity-100 transition">
          Chat with Banarasi Jewellers
        </span>
      </a>
    </div>
  );
}
