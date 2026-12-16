import { useRef, useState } from "react";
import codes from "./qr-codes.json";

/** /links → QR codes: one code per purpose, each pointing at a chiragdshah.com short link.
 *  Tap a tile to show it full screen for someone to scan; the dialog also offers the
 *  print (SVG) and slide (PNG) files. The list and the images come from src/qr-codes.json
 *  via scripts/build-qr.py, so add a purpose there and re-run the script. */
type Code = { slug: string; label: string; url: string; note: string };

export function QrCodes() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Code | null>(null);

  function show(c: Code) {
    setOpen(c);
    dialog.current?.showModal();
  }

  return (
    <>
      <ul className="grid grid-cols-3 gap-2 py-3">
        {(codes as Code[]).map((c) => (
          <li key={c.slug}>
            <button
              type="button"
              onClick={() => show(c)}
              aria-label={`Show QR code: ${c.label}`}
              className="group flex h-full w-full flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2 transition hover:border-white/30"
            >
              <img src={`/qr/${c.slug}.svg`} alt="" width={96} height={96} className="w-full rounded-md bg-white p-1" />
              <span className="text-[13px] font-semibold leading-tight text-white">{c.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={open ? `QR code: ${open.label}` : "QR code"}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="w-[min(360px,calc(100vw-32px))] rounded-2xl bg-white p-6 text-center text-[#020617] backdrop:bg-black/70"
      >
        {open && (
          <>
            <p className="cw-mono text-[11px] uppercase tracking-[0.18em] text-[#ea580c]">{open.label}</p>
            <img
              src={`/qr/${open.slug}.svg`}
              alt={`QR code linking to ${open.url.replace("https://", "")}`}
              width={300}
              height={300}
              className="mx-auto mt-3 w-full"
            />
            <p className="cw-mono mt-3 break-all text-[13px] text-slate-700">{open.url.replace("https://", "")}</p>
            <p className="mt-1 text-sm text-slate-500">{open.note}</p>
            <p className="mt-4 flex justify-center gap-4 text-xs">
              <a href={`/qr/${open.slug}.svg`} download={`chiragdshah-qr-${open.slug}.svg`} className="underline underline-offset-2 hover:text-[#ea580c]">
                SVG for print
              </a>
              <a href={`/qr/${open.slug}.png`} download={`chiragdshah-qr-${open.slug}.png`} className="underline underline-offset-2 hover:text-[#ea580c]">
                PNG for slides
              </a>
            </p>
          </>
        )}
        <form method="dialog">
          <button className="cw-mono mt-4 text-xs uppercase tracking-[0.16em] text-[#ea580c] underline underline-offset-4">Close</button>
        </form>
      </dialog>
    </>
  );
}
