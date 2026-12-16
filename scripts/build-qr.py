"""Build the site's QR codes.

Run from the repo root: python3 scripts/build-qr.py  (needs `pip install qrcode pillow`)
The output is committed, so the site build doesn't depend on Python.

- public/qr.svg: the code on the mobile business card (the homepage).
- public/qr/<slug>.svg and .png: one code per purpose for /links, listed in src/qr-codes.json
  (the page reads the same file). SVG for print, PNG for slides and Canva.

The per-purpose codes point at chiragdshah.com short links (302s in netlify.toml), never at
the final URL, so a destination can change without reprinting, and the codes stay small.
"""
import json
from pathlib import Path

import qrcode
import qrcode.image.svg

ROOT = Path(__file__).resolve().parent.parent
CARD_URL = "https://chiragdshah.com"  # the card is the homepage on a phone


def make(url: str) -> qrcode.QRCode:
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=2)
    qr.add_data(url)
    qr.make(fit=True)
    return qr


make(CARD_URL).make_image(image_factory=qrcode.image.svg.SvgPathImage).save(ROOT / "public/qr.svg")
print("built public/qr.svg ->", CARD_URL)

out = ROOT / "public/qr"
out.mkdir(exist_ok=True)
codes = json.loads((ROOT / "src/qr-codes.json").read_text())
for c in codes:
    qr = make(c["url"])
    qr.make_image(image_factory=qrcode.image.svg.SvgPathImage).save(out / f"{c['slug']}.svg")
    # ~1000px square PNG, crisp at any slide size.
    qr.box_size = max(1, 1000 // (qr.modules_count + 2 * qr.border))
    qr.make_image(fill_color="black", back_color="white").save(out / f"{c['slug']}.png")
    print(f"built public/qr/{c['slug']}.svg + .png ->", c["url"])

# Drop codes for purposes no longer listed.
keep = {c["slug"] for c in codes}
for f in out.iterdir():
    if f.stem not in keep:
        f.unlink()
        print("removed", f.relative_to(ROOT))
