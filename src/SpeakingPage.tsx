import { useEffect, useState } from "react";
import photo from "./assets/chirag-shah.webp";
import { BIO_LONG, BIO_MEDIUM, SPEAKING_EMAIL } from "./speakerKit";

/**
 * chiragdshah.com/speaking (2026-12-03): the speaker page. One link for CFP forms,
 * Sessionize and organizers: talks, proof, a speaking sample, past appearances, and a
 * bio and headshot for the program (read-only; Copy buttons live on /links). Unlike /links it's meant to be found, so it's indexed.
 *
 * Source of truth for talks, bios and credits: chirag-os context/personal-speaker-kit.md.
 * Topic 5 (trust and provenance) is held back until client work backs it.
 */

const INVITE = `mailto:${SPEAKING_EMAIL}?subject=${encodeURIComponent("Speaking inquiry")}`;
const SAMPLE_ID = "rb8_fplXzok"; // Ironis Insights, "The AI Opportunity Small Businesses Can't Afford to Ignore"

type Talk = { audience: string; title: string; pitch: string; abstract: string; fit: string };

const talks: Talk[] = [
  {
    audience: "Media & publishing",
    title: "Shipping AI where the hype gap is widest: small media teams",
    pitch:
      "What actually changes when a media company with no engineering headcount ships production AI tools, and what doesn't.",
    abstract:
      "Media and publishing companies are targeted by every AI vendor and have the least capacity to evaluate any of them. This talk walks through real production builds (an editorial copilot, an automated tagging system, a newsletter builder) shipped for an actual publisher with a small team and real deadlines. The takeaway isn't \"AI transformation.\" It's the specific, boring mechanics of what ships and what doesn't, and why judgment and domain context matter more as execution gets automated, not less.",
    fit: "AI conferences with an applied track · media and publishing events",
  },
  {
    audience: "Media & publishing",
    title: "Build vs. buy for AI: the two-week test",
    pitch:
      "Most AI vendor pitches don't survive a two-week internal build. Here's the framework for knowing which ones would.",
    abstract:
      "Every media and publishing company is being sold AI platforms right now. This talk gives a concrete framework, used with real Crestwood clients, for when a scoped internal build beats a vendor contract, including the failure modes (maintenance burden, false confidence in a demo) that make \"just build it\" the wrong answer half the time.",
    fit: "Buyer and decision-maker tracks · media operations events",
  },
  {
    audience: "AI builders",
    title: "Vibe coding after a 15-year hiatus: what a non-engineer can and can't ship",
    pitch:
      "I stopped writing code in 2010. Now I ship production tools for publishers with AI-assisted development. Here's what that gap taught me.",
    abstract:
      "\"Vibe coding\" gets treated as either a toy or a threat to engineers. Neither is right. This is a builder's honest account of using AI tools to ship real, used software after a long coding gap: where AI-assisted development genuinely closes the gap between idea and shipped product, where it quietly creates technical debt a non-engineer can't see coming, and which judgment calls still need a human in the loop.",
    fit: "Builder and maker tracks · general tech events",
  },
  {
    audience: "Project management",
    title: "Personal OS: what individual knowledge management teaches enterprise PM",
    pitch:
      "I run my life and my consulting practice on an AI-orchestrated personal operating system. The patterns that make it work are the ones enterprise PMOs get wrong.",
    abstract:
      "Enterprise PM tooling optimizes for reporting up, not deciding down. This session demonstrates a working personal AI system that handles daily planning, stakeholder context and task routing, and draws the direct line to how PMOs should be structured: less dashboard, more decision support at the point of work.",
    fit: "PMI chapters and summits · digital PM events",
  },
];

const proof: { big: string; body: string }[] = [
  {
    big: "94% vs 63%",
    body: "Company tags found by a nightly AI tagger at a four-brand B2B publisher, against 63% by hand. Measured on 468 stories.",
  },
  {
    big: "In production",
    body: "An editorial copilot, an image-resizing agent, a newsletter builder and an auto-tagger, running at a working publisher.",
  },
  {
    big: "Weekly",
    body: "Writer of The Mediaite AI Newsletter, on AI across news, TV and the creator economy.",
  },
  {
    big: "25+ years",
    body: "In IT and program leadership (Kenvue, Janssen, Chubb). PMP, CSM, AIPM. Board member and VP, Marketing & Communications, PMI NYC.",
  },
];

const appearances: { what: string; where: string; when: string; href?: string; cta?: string }[] = [
  {
    what: "Guest: \"The AI Opportunity Small Businesses Can't Afford to Ignore\"",
    where: "Ironis Insights (podcast, video)",
    when: "July 2026",
    href: `https://www.youtube.com/watch?v=${SAMPLE_ID}`,
    cta: "Watch",
  },
  {
    what: "Panelist: \"Leading Through Pressure\", on risk and high-stakes decisions",
    where: "PMI NYC Chapter Meeting (in person)",
    when: "May 2026",
  },
  {
    what: "Co-host: Question Everything (Except This Podcast!), a philosophy podcast on meaning, purpose and truth",
    where: "Spotify, Apple Podcasts, YouTube",
    when: "Ongoing",
    href: "https://questioneverythingetp.com",
    cta: "Listen",
  },
];

const sections = [
  { id: "talks", label: "Talks" },
  { id: "why", label: "Why listen" },
  { id: "watch", label: "Watch" },
  { id: "appearances", label: "Appearances" },
  { id: "organizers", label: "For organizers" },
];

const eyebrow = "cw-mono text-[11px] uppercase tracking-[0.18em] text-[#ea580c]";
const h2 = "cw-display mt-1 text-2xl font-bold text-white md:text-3xl";
const plainO = { fontFeatureSettings: "normal" } as const; // the display font's ss01 o reads oddly

function TalkCard({ t }: { t: Talk }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="cw-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">{t.audience}</p>
      <h3 className="mt-2 font-body text-lg font-semibold leading-snug text-white">{t.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{t.pitch}</p>
      {open && <p className="mt-3 text-[14px] leading-relaxed text-slate-400">{t.abstract}</p>}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">{t.fit}</p>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="cw-mono text-[11px] uppercase tracking-[0.14em] text-[#ea580c] underline underline-offset-4 hover:text-white"
        >
          {open ? "Hide abstract" : "Read the abstract"}
        </button>
      </div>
    </article>
  );
}

function ForOrganizers() {
  const [longBio, setLongBio] = useState(false);
  return (
    <section id="organizers" className="mt-14 scroll-mt-6">
      <p className={eyebrow}>For organizers</p>
      <h2 className={h2} style={plainO}>
        Bio and headshot for your program
      </h2>
      <div className="mt-6 grid gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:grid-cols-[180px_1fr] md:p-6">
        <div className="flex flex-col items-start gap-3">
          <img
            src="/chirag-shah-hires.jpg"
            alt="Headshot of Chirag D. Shah"
            width={1600}
            height={1600}
            loading="lazy"
            className="w-36 rounded-xl border border-white/10 object-cover md:w-full"
          />
          <a
            href="/chirag-shah-hires.jpg"
            download="chirag-shah-headshot.jpg"
            className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
          >
            Download headshot
          </a>
          <p className="text-xs text-slate-500">1600×1600 JPG</p>
        </div>
        <div>
          <p className="text-[15px] font-semibold text-white">Chirag D. Shah, Founder &amp; CEO, Crestwood Digital</p>
          <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-slate-300">
            {longBio ? BIO_LONG : BIO_MEDIUM}
          </p>
          <button
            type="button"
            onClick={() => setLongBio(!longBio)}
            aria-expanded={longBio}
            className="cw-mono mt-3 text-[11px] uppercase tracking-[0.14em] text-[#ea580c] underline underline-offset-4 hover:text-white"
          >
            {longBio ? "Show the shorter bio" : "Read the longer bio"}
          </button>
          <p className="mt-5 border-t border-white/10 pt-4 text-sm text-slate-400">
            Based in the NYC area. Happy to travel; virtual works too.
          </p>
        </div>
      </div>
    </section>
  );
}

export function SpeakingPage() {
  useEffect(() => {
    document.title = "Chirag D. Shah · Speaker · AI for media and publishing";
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute(
      "content",
      "Talks on putting AI to work in media and publishing, from someone who builds it. Topics, past appearances, bios and headshots.",
    );
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <main className="cw-card relative overflow-hidden px-5 pb-16 pt-10 md:pt-16">
      <div aria-hidden className="cw-mark" />
      <div className="relative mx-auto w-full max-w-3xl">
        {/* Hero */}
        <header className="flex flex-col items-start gap-6 md:flex-row md:items-center">
          <img
            src={photo}
            alt="Chirag D. Shah"
            width={600}
            height={600}
            className="h-28 w-28 shrink-0 rounded-full border-2 border-white/15 object-cover shadow-xl md:h-36 md:w-36"
          />
          <div>
            <p className={eyebrow}>Speaker · Founder &amp; CEO, Crestwood Digital</p>
            <h1 className="cw-display mt-2 text-4xl font-bold text-white md:text-5xl">Chirag D. Shah</h1>
            <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-slate-300">
              Talks on putting AI to work in media and publishing, from someone who builds it. Practical, specific,
              and honest about what doesn&apos;t work.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={INVITE}
                className="rounded-xl bg-[#ea580c] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#ea580c]/20 transition hover:bg-[#c2410c]"
              >
                Invite me to speak
              </a>
              <a
                href="#watch"
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Watch a sample
              </a>
            </div>
          </div>
        </header>

        <nav className="mt-10 flex flex-wrap gap-2" aria-label="Sections">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="cw-mono rounded-full border border-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-slate-300 hover:border-white/30 hover:text-white"
            >
              {s.label}
            </a>
          ))}
        </nav>

        {/* Talks */}
        <section id="talks" className="mt-14 scroll-mt-6">
          <p className={eyebrow}>Talks</p>
          <h2 className={h2} style={plainO}>
            Four talks, each for a specific room
          </h2>
          <p className="mt-2 text-[15px] text-slate-400">
            Each works as a 25–45 minute talk, a 60–90 minute hands-on workshop, or a panel topic. Happy to tailor one to
            your audience.
          </p>
          <div className="mt-6 grid gap-4">
            {talks.map((t) => (
              <TalkCard key={t.title} t={t} />
            ))}
          </div>
        </section>

        {/* Why listen */}
        <section id="why" className="mt-14 scroll-mt-6">
          <p className={eyebrow}>Why listen</p>
          <h2 className={h2} style={plainO}>
            I ship it, then I talk about it
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {proof.map((p) => (
              <div key={p.big} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="cw-display text-2xl font-bold text-white" style={plainO}>
                  {p.big}
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-400">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Watch */}
        <section id="watch" className="mt-14 scroll-mt-6">
          <p className={eyebrow}>Watch</p>
          <h2 className={h2} style={plainO}>
            How I talk about AI
          </h2>
          <p className="mt-2 text-[15px] text-slate-400">
            A full guest episode on Ironis Insights: the AI opportunity small businesses can&apos;t afford to ignore.
          </p>
          <div className="mt-5 aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${SAMPLE_ID}`}
              title="Chirag D. Shah on Ironis Insights"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>

        {/* Appearances */}
        <section id="appearances" className="mt-14 scroll-mt-6">
          <p className={eyebrow}>Appearances</p>
          <h2 className={h2} style={plainO}>
            Where I&apos;ve spoken
          </h2>
          <ul className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] px-5">
            {appearances.map((a) => (
              <li key={a.what} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[15px] font-semibold text-white">{a.what}</p>
                  <p className="text-sm text-slate-400">
                    {a.where} · {a.when}
                  </p>
                </div>
                {a.href && (
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cw-mono shrink-0 text-[11px] uppercase tracking-[0.14em] text-[#ea580c] underline underline-offset-4 hover:text-white"
                  >
                    {a.cta}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* For organizers: a press-kit section, read-only. Copy buttons live on /links, Chirag's own sheet. */}
        <ForOrganizers />

        {/* Contact */}
        <section className="mt-14 rounded-2xl bg-white p-6 text-[#020617] md:p-8">
          <h2 className="cw-display text-2xl font-bold md:text-3xl" style={plainO}>
            Have a room that needs this talk?
          </h2>
          <p className="mt-2 text-[15px] text-slate-600">
            Conferences, chapter meetings, company offsites, podcasts and panels. Tell me the audience, the date and the
            format.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a
              href={INVITE}
              className="rounded-xl bg-[#ea580c] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c2410c]"
            >
              Invite me to speak
            </a>
            <a href={INVITE} className="cw-mono text-sm text-[#ea580c] hover:underline">
              {SPEAKING_EMAIL}
            </a>
          </div>
        </section>

        <footer className="mt-10 flex flex-col items-center gap-6">
          <a
            href="/"
            className="cw-mono text-xs uppercase tracking-[0.16em] text-slate-400 underline decoration-slate-600 underline-offset-4 hover:text-white"
          >
            Back to the card
          </a>
          <img src="/brand/crestwood-horizontal-white.svg" alt="Crestwood Digital" className="h-5 w-auto opacity-70" />
        </footer>
      </div>
    </main>
  );
}
