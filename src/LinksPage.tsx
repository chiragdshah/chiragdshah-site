import { useEffect } from "react";
import { CopyRow, type CopyItem } from "./CopyRow";
import { QrCodes } from "./QrCodes";
import { BIO_LONG, BIO_MEDIUM, BIO_SHORT, HELLO_EMAIL, SPEAKING_EMAIL, WHY_ME } from "./speakerKit";

/**
 * chiragdshah.com/links (2026-12-01): Chirag's own copy-and-paste sheet: short links to say
 * or print, full profile URLs for forms that won't take a redirect, the standard form answers,
 * bios and the headshot. Not linked from the card and marked noindex (netlify.toml), but not
 * secret, so only things that are already public belong here.
 *
 * Sources of truth: the short links mirror netlify.toml; the form answers, bios and headshot
 * come from chirag-os context/personal-speaker-kit.md. Update both places together.
 * The QR codes (2026-12-16) come from src/qr-codes.json + scripts/build-qr.py.
 */


const short = (path: string, label: string, note: string): CopyItem => ({
  label,
  value: `https://chiragdshah.com${path}`,
  display: `chiragdshah.com${path}`,
  href: `https://chiragdshah.com${path}`,
  note,
});

const url = (u: string, label: string, note?: string): CopyItem => ({ label, value: u, href: u, note });

// A group shows Copy rows, or (qr) the QR code grid.
const groups: { title: string; hint?: string; items?: CopyItem[]; qr?: true }[] = [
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
      url("https://chiragdshah.com/speaking", "Speaker page", "Talks, past appearances, bios and headshots"),
      url("https://cshah.substack.com", "Essays", "Substack"),
      url("https://questioneverythingetp.com", "Podcast", "Question Everything (Except This Podcast!)"),
    ],
  },
  {
    title: "Short links",
    hint: "Easy to say out loud or print. They redirect to the profiles above.",
    items: [
      short("/in", "LinkedIn", "→ linkedin.com/in/chiragdshah"),
      short("/x", "X", "→ x.com/chiragdshah"),
      short("/essays", "Essays", "→ Substack"),
      short("/podcast", "Podcast", "→ questioneverythingetp.com"),
    ],
  },
  {
    title: "QR codes",
    hint: "Tap one to show it full size for someone to scan, or to download it for print or slides.",
    qr: true,
  },
  {
    title: "Form answers",
    items: [
      { label: "Name", value: "Chirag Shah" },
      { label: "Title", value: "Founder & CEO" },
      { label: "Company", value: "Crestwood Digital" },
      { label: "Work email", value: "chirag@crestwood.digital", href: "mailto:chirag@crestwood.digital" },
      { label: "Speaking email", value: SPEAKING_EMAIL, href: `mailto:${SPEAKING_EMAIL}`, note: "Conference forms, Sessionize, podcast and panel invites" },
      { label: "Personal email", value: HELLO_EMAIL, href: `mailto:${HELLO_EMAIL}`, note: "Anything not about Crestwood" },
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
        value: WHY_ME,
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
      {
        label: "Headshot, high-res",
        value: "https://chiragdshah.com/chirag-shah-hires.jpg",
        display: "chiragdshah.com/chirag-shah-hires.jpg",
        href: "/chirag-shah-hires.jpg",
        note: "1600×1600 JPG, 650 KB · for speaker portals",
        download: "/chirag-shah-hires.jpg",
      },
    ],
  },
];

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
            {g.qr ? (
              <QrCodes />
            ) : (
              <ul>
                {g.items?.map((item) => (
                  <CopyRow key={g.title + item.label} {...item} />
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
