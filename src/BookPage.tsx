import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import photo from "./assets/chirag-shah.webp";

/**
 * chiragdshah.com/book (2026-12-01): the Crestwood intro call, embedded so prospects stay on
 * Chirag's domain and inside the Crestwood brand from first click to booked. The other
 * personas (/book/crestwood, /book/pmi, /book/personal) are still plain redirects to
 * cal.com in netlify.toml; embed them the same way if this one earns it.
 */

const NAMESPACE = "intro";
const BRAND = "#ea580c";
const NIGHT = "#020617";

export function BookPage() {
  useEffect(() => {
    document.title = "Book an intro call · Chirag D. Shah, Crestwood Digital";
    (async () => {
      const cal = await getCalApi({ namespace: NAMESPACE });
      cal("ui", {
        theme: "dark",
        layout: "month_view",
        hideEventTypeDetails: false,
        cssVarsPerTheme: {
          dark: { "cal-brand": BRAND, "cal-brand-emphasis": "#c2410c", "cal-bg": NIGHT, "cal-bg-muted": "#0b1224" },
          light: { "cal-brand": BRAND },
        },
      });
    })();
  }, []);

  return (
    <main className="cw-card relative flex min-h-[100svh] flex-col items-center overflow-hidden px-4 pb-10 pt-8 md:pt-12">
      <div aria-hidden className="cw-mark" />

      <header className="relative flex w-full max-w-4xl items-center gap-4 px-2">
        <a href="/" aria-label="Back to Chirag D. Shah's card" className="shrink-0">
          <img
            src={photo}
            alt=""
            width={600}
            height={600}
            className="h-14 w-14 rounded-full border-2 border-white/15 object-cover md:h-16 md:w-16"
          />
        </a>
        <div className="flex flex-col">
          <p className="cw-mono text-[11px] uppercase tracking-[0.18em] text-[#ea580c]">Chirag D. Shah · Crestwood Digital</p>
          <h1 className="cw-display mt-1 text-2xl font-bold text-white md:text-3xl">Book a 20-minute intro call</h1>
        </div>
      </header>

      {/* Cal.com draws its own card, so no border here (two frames looked boxed-in). */}
      <div className="relative mt-4 w-full max-w-4xl">
        <Cal
          namespace={NAMESPACE}
          calLink="chiragdshah/intro"
          config={{ layout: "month_view", theme: "dark" }}
          style={{ width: "100%", minHeight: 640, overflow: "auto" }}
        />
      </div>

      <a
        href="/"
        className="cw-mono relative mt-6 text-xs uppercase tracking-[0.16em] text-slate-400 underline decoration-slate-600 underline-offset-4 hover:text-white"
      >
        Back to the card
      </a>
      <img src="/brand/crestwood-horizontal-white.svg" alt="Crestwood Digital" className="relative mt-8 h-5 w-auto opacity-70" />
    </main>
  );
}
