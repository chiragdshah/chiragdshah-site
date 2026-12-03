import { useState } from "react";

/** One copyable line: a label, the value (or a clamped paragraph) and a Copy button.
 *  Shared by /links and /speaking. */
export type CopyItem = {
  label: string;
  value: string; // exactly what Copy puts on the clipboard
  display?: string; // what's shown, if different from value
  href?: string; // makes the shown value a link
  note?: string;
  long?: boolean; // paragraph text: shown clamped, copied whole
  download?: string; // optional file to download alongside
};

export function CopyRow({ label, value, display, href, note, long, download }: CopyItem) {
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
