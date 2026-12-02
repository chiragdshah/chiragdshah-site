import { useEffect, useState } from "react";

/**
 * chiragdshah.com/links (2026-12-01): Chirag's own copy-and-paste sheet for the short links.
 * Not linked from the card and marked noindex (netlify.toml), but not secret: every link on
 * it is public anyway. Keep it in step with the redirects in netlify.toml.
 */

type Link = { path: string; label: string; note: string };

const groups: { title: string; links: Link[] }[] = [
  {
    title: "Booking",
    links: [
      { path: "/book", label: "Intro call", note: "New people and prospects · 20 min · Crestwood page" },
      { path: "/book/client", label: "Client meeting", note: "Already working with Crestwood · 15/30/60 min" },
      { path: "/book/pmi", label: "PMI NYC", note: "Chapter business · 15/30/60 min" },
      { path: "/book/personal", label: "Personal", note: "Friends and family · 15/30/60 min" },
    ],
  },
  {
    title: "Me",
    links: [
      { path: "", label: "Contact card", note: "Save contact, email, book, Crestwood" },
      { path: "/essays", label: "Essays", note: "Substack" },
      { path: "/in", label: "LinkedIn", note: "linkedin.com/in/chiragdshah" },
      { path: "/x", label: "X", note: "@chiragdshah" },
    ],
  },
];

const HOST = "chiragdshah.com";

function Row({ path, label, note }: Link) {
  const [copied, setCopied] = useState(false);
  const short = HOST + path;
  const url = "https://" + short;

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Older browsers / non-secure contexts: fall back to a hidden textarea.
      const t = document.createElement("textarea");
      t.value = url;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  }

  return (
    <li className="flex items-center gap-3 border-t border-white/10 py-3 first:border-t-0">
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold text-white">{label}</p>
        <a href={url} className="cw-mono block break-all text-[12px] text-[#ea580c] hover:underline sm:text-[13px]">
          {short}
        </a>
        <p className="text-xs text-slate-400">{note}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${short}`}
        className={
          "cw-mono w-[72px] shrink-0 rounded-lg px-2 py-2 text-xs uppercase tracking-[0.12em] transition " +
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
  }, []);

  return (
    <main className="cw-card relative min-h-[100svh] overflow-hidden px-4 py-10">
      <div aria-hidden className="cw-mark" />
      <div className="relative mx-auto w-full max-w-md">
        <p className="cw-mono text-[11px] uppercase tracking-[0.18em] text-[#ea580c]">chiragdshah.com</p>
        <h1 className="cw-display mt-1 text-3xl font-bold text-white" style={{ fontFeatureSettings: "normal" }}>
          Links
        </h1>
        <p className="mt-2 text-sm text-slate-400">Tap Copy to put the full link on your clipboard.</p>

        {groups.map((g) => (
          <section key={g.title} className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-1">
            <h2 className="cw-mono pt-3 text-[11px] uppercase tracking-[0.18em] text-slate-400">{g.title}</h2>
            <ul>
              {g.links.map((l) => (
                <Row key={l.path} {...l} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
