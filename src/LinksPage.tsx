import { useEffect, useState } from "react";

/**
 * chiragdshah.com/links (2026-12-01): Chirag's own copy-and-paste sheet: short links to say
 * or print, full profile URLs for forms that won't take a redirect, the standard form answers,
 * bios and the headshot. Not linked from the card and marked noindex (netlify.toml), but not
 * secret, so only things that are already public belong here.
 *
 * Sources of truth: the short links mirror netlify.toml; the form answers, bios and headshot
 * come from chirag-os context/personal-speaker-kit.md. Update both places together.
 */

type Item = {
  label: string;
  value: string; // exactly what Copy puts on the clipboard
  display?: string; // what's shown, if different from value
  href?: string; // makes the shown value a link
  note?: string;
  long?: boolean; // paragraph text: shown clamped, copied whole
  download?: string; // optional file to download alongside
};

const short = (path: string, label: string, note: string): Item => ({
  label,
  value: `https://chiragdshah.com${path}`,
  display: `chiragdshah.com${path}`,
  href: `https://chiragdshah.com${path}`,
  note,
});

const url = (u: string, label: string, note?: string): Item => ({ label, value: u, href: u, note });

const BIO_SHORT =
  "Chirag Shah is Founder & CEO of Crestwood Digital, where he leads AI implementation for publishing and media teams, with the first tool working in a client's own systems within 15 days.";
const BIO_MEDIUM =
  "Chirag Shah is Founder & CEO of Crestwood Digital, where he leads AI implementation for small and mid-size publishing and media teams. Crestwood builds the tools and keeps them running: a newsletter builder, an editorial copilot, and an auto-tagger that found 94% of company tags across 468 stories at one publisher (63% by hand). He also builds his own products, including Korral, an AI conference companion. 25+ years in IT and program leadership (PMP, CSM, AIPM). He co-hosts the philosophy podcast Question Everything.";
const BIO_LONG = `Chirag Shah is Founder & CEO of Crestwood Digital, where he leads AI implementation for publishing and media teams. These are the newsrooms and small editorial staffs that are pitched AI every week and have no engineers to build it. Crestwood helps them decide what AI should do for the team and what it shouldn't, then picks the one job costing them the most hours and has a tool doing it inside their own CMS and email platform within 15 days. In production at a working publisher: an editorial copilot, an image-resizing agent, a newsletter builder, and an auto-tagger that found 94% of company tags across 468 stories, against 63% by hand.

Before Crestwood, Chirag spent 20+ years in enterprise IT and program leadership: delivery for $15B+ companies (Kenvue), sales platforms for 500+ field users (Janssen), and claims systems across LATAM and EMEA (Chubb). He's PMP, CSM, and AIPM certified.

After a 15-year coding hiatus, he taught himself to ship again with AI-assisted ("vibe coding") development, most recently Korral, an AI conference companion app. He co-hosts Question Everything, a philosophy podcast on meaning, purpose, and truth.`;

const groups: { title: string; hint?: string; items: Item[] }[] = [
  {
    title: "Booking",
    items: [
      short("/book", "Intro call", "New people and prospects · 20 min · Crestwood page"),
      short("/book/client", "Client meeting", "Already working with Crestwood · 15/30/60 min"),
      short("/book/pmi", "PMI NYC", "Chapter business · 15/30/60 min"),
      short("/book/personal", "Personal", "Friends and family · 15/30/60 min"),
    ],
  },
  {
    title: "Profiles for forms",
    hint: "Full URLs. Use these where a form checks the domain or rejects redirects.",
    items: [
      url("https://www.linkedin.com/in/chiragdshah/", "LinkedIn"),
      url("https://x.com/chiragdshah", "X", "@chiragdshah"),
      url("https://crestwood.digital", "Website", "Crestwood Digital"),
      url("https://chiragdshah.com", "Personal site", "The contact card"),
      url("https://cshah.substack.com", "Essays", "Substack"),
      url("https://questioneverythingetp.com", "Podcast", "Question Everything"),
    ],
  },
  {
    title: "Short links",
    hint: "Easy to say out loud or print. They redirect to the profiles above.",
    items: [
      short("/in", "LinkedIn", "→ linkedin.com/in/chiragdshah"),
      short("/x", "X", "→ x.com/chiragdshah"),
      short("/essays", "Essays", "→ Substack"),
    ],
  },
  {
    title: "Form answers",
    items: [
      { label: "Name", value: "Chirag Shah" },
      { label: "Title", value: "Founder & CEO" },
      { label: "Company", value: "Crestwood Digital" },
      { label: "Work email", value: "chirag@crestwood.digital", href: "mailto:chirag@crestwood.digital" },
      { label: "Phone", value: "(201) 616-9417", href: "tel:+12016169417" },
      { label: "Location", value: "Allendale, NJ", note: "NYC metro, open to travel" },
      { label: "Industry", value: "Media & Entertainment", note: "Or Professional Services / Consulting if forced" },
      { label: "Company size", value: "1–10 employees" },
    ],
  },
  {
    title: "Bio & headshot",
    items: [
      { label: "One-line bio", value: BIO_SHORT, long: true, note: "~30 words" },
      { label: "Medium bio", value: BIO_MEDIUM, long: true, note: "~70 words" },
      { label: "Long bio", value: BIO_LONG, long: true, note: "~160 words" },
      {
        label: "Why me (intake forms)",
        value:
          "I don't just advise on AI — I ship it, for clients and for myself, and I can show the production systems, not just the deck.",
        long: true,
      },
      {
        label: "Headshot",
        value: "https://chiragdshah.com/chirag-shah.jpg",
        display: "chiragdshah.com/chirag-shah.jpg",
        href: "/chirag-shah.jpg",
        note: "600×600 JPG · copy the URL or download to upload",
        download: "/chirag-shah.jpg",
      },
    ],
  },
];

function Row({ label, value, display, href, note, long, download }: Item) {
  const [copied, setCopied] = useState(false);
  const shown = display ?? value;

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Older browsers / non-secure contexts: fall back to a hidden textarea.
      const t = document.createElement("textarea");
      t.value = value;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  }

  const valueClass = long
    ? "mt-1 line-clamp-3 whitespace-pre-line text-[13px] leading-snug text-slate-300"
    : "cw-mono block break-all text-[12px] text-[#ea580c] sm:text-[13px]";

  return (
    <li className="flex items-center gap-3 border-t border-white/10 py-3 first:border-t-0">
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold text-white">{label}</p>
        {href && !long ? (
          <a href={href} className={valueClass + " hover:underline"}>
            {shown}
          </a>
        ) : (
          <p className={valueClass}>{shown}</p>
        )}
        {(note || download) && (
          <p className="mt-0.5 text-xs text-slate-400">
            {note}
            {download && (
              <>
                {note && " · "}
                <a href={download} download className="underline underline-offset-2 hover:text-white">
                  Download
                </a>
              </>
            )}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label}`}
        className={
          "cw-mono w-[72px] shrink-0 self-center rounded-lg px-2 py-2 text-xs uppercase tracking-[0.12em] transition " +
          (copied ? "bg-[#ea580c] text-white" : "border border-white/15 bg-white/5 text-white hover:bg-white/10")
        }
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </li>
  );
}

export function LinksPage() {
  useEffect(() => {
    document.title = "Links · chiragdshah.com";
    // The page renders after load, so a #section in the URL needs a nudge to scroll there.
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <main className="cw-card relative min-h-[100svh] overflow-hidden px-4 py-10">
      <div aria-hidden className="cw-mark" />
      <div className="relative mx-auto w-full max-w-md">
        <p className="cw-mono text-[11px] uppercase tracking-[0.18em] text-[#ea580c]">chiragdshah.com</p>
        <h1 className="cw-display mt-1 text-3xl font-bold text-white" style={{ fontFeatureSettings: "normal" }}>
          Links
        </h1>
        <p className="mt-2 text-sm text-slate-400">Tap Copy to put it on your clipboard. Bios copy in full.</p>

        <nav className="mt-4 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.title}
              href={`#${slug(g.title)}`}
              className="cw-mono rounded-full border border-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-slate-300 hover:border-white/30 hover:text-white"
            >
              {g.title}
            </a>
          ))}
        </nav>

        {groups.map((g) => (
          <section
            key={g.title}
            id={slug(g.title)}
            className="mt-6 scroll-mt-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-1"
          >
            <h2 className="cw-mono pt-3 text-[11px] uppercase tracking-[0.18em] text-slate-400">{g.title}</h2>
            {g.hint && <p className="mt-1 text-xs text-slate-500">{g.hint}</p>}
            <ul>
              {g.items.map((item) => (
                <Row key={g.title + item.label} {...item} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
