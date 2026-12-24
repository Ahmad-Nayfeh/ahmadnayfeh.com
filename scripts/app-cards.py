"""The picture of an app in the lists: its own screens in device frames, on its colour, no text.

    python3 scripts/app-cards.py            every card below
    python3 scripts/app-cards.py reel       one card

Run it again when an app's screenshots change, then scripts/og.mjs for the sharing cards. Needs Pillow.
Cards made another way (Shadhra, Munazara, Tayyar, Al-Jazari) are not listed.
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

APPS = Path(__file__).resolve().parent.parent / "public/images/apps"
W, H, S = 1200, 675, 2  # drawn at twice the size, then reduced

# background, then (screen, x, y, width); the last one is on top. Wide screens get a television's frame.
PHONES = [(110, 120, 300), (790, 120, 300), (450, 56, 300)]
CARDS = {
    "khatwa": ("#2F8F5B", ["challenge", "groups", "home"]),
    "marathon": ("#1B2747", ["group", "shelf", "home"]),
    "reel": ("#BA4817", ["folders", "sound", "dark"]),
    "voxa": ("#0B3B3A", ["library", "summary", "transcript"]),
    "shasha": ("#2BA999", [("tv-home", 90, 70, 860), ("phone-home", 860, 150, 250)]),
}


def screen(card, file, x, y, w):
    im = Image.open(file).convert("RGB")
    x, y, w = x * S, y * S, w * S
    h = round(w * im.height / im.width)
    im = im.resize((w, h), Image.LANCZOS)
    wide = im.width > im.height
    edge, radius = (10 * S, 8 * S) if wide else (9 * S, 34 * S)
    ImageDraw.Draw(card).rounded_rectangle((x - edge, y - edge, x + w + edge, y + h + edge), radius + edge, fill="#15110F")
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), radius, fill=255)
    card.paste(im, (x, y), mask)


for name in sys.argv[1:] or CARDS:
    colour, screens = CARDS[name]
    card = Image.new("RGB", (W * S, H * S), colour)
    for i, s in enumerate(screens):
        file, x, y, w = s if isinstance(s, tuple) else (s, *PHONES[i])
        screen(card, APPS / name / f"{file}.webp", x, y, w)
    card.resize((W, H), Image.LANCZOS).save(APPS / f"{name}-card.webp", quality=82, method=6)
    print(name, (APPS / f"{name}-card.webp").stat().st_size)
