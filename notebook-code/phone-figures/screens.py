"""Phone versions of the app screenshots on the project pages (<name>-phone.webp beside each picture).

The apps are shown as they are: the parts of one screenshot are only cut out and put under each other. Run from the root of the repository: python notebook-code/phone-figures/screens.py
"""
from PIL import Image

ROOT = "public/images/projects/"


def part(img, box, width):
    p = img.crop(box)
    return p.resize((width, round(p.height * width / p.width)), Image.LANCZOS)


def beside(parts, gap, bg):
    out = Image.new("RGB", (sum(p.width for p in parts) + gap * (len(parts) - 1), max(p.height for p in parts)), bg)
    x = 0
    for p in parts:
        out.paste(p, (x, 0))
        x += p.width + gap
    return out


def stack(name, parts, width, bg, gap=24, pad=16):
    out = Image.new("RGB", (width + 2 * pad, sum(p.height for p in parts) + gap * (len(parts) - 1) + 2 * pad), bg)
    y = pad
    for p in parts:
        out.paste(p, (pad, y))
        y += p.height + gap
    out.save(f"{ROOT}{name}-phone.webp", quality=88, method=6)
    print(name, out.size)


def shot(name):
    return Image.open(f"{ROOT}{name}.webp").convert("RGB")


n = "ai-bearing-diagnosis/demo"
s = shot(n)
stack(n, [part(s, (1046, 268, 1560, 714), 640), part(s, (6, 268, 1036, 872), 640)], 640, s.getpixel((1580, 400)))

n = "digital-image-processing-lib/demo1"
s = shot(n)
stack(n, [part(s, (0, 40, 564, 420), 640), part(s, (640, 220, 1536, 687), 640)], 640, "white")

n = "digital-image-processing-lib/demo2"
s = shot(n)


def named(x):
    """A picture with its name beside it in larger letters, so that each histogram below has an owner."""
    return beside([part(s, (x, 28, x + 320, 346), 336), part(s, (x + 110, 352, x + 210, 368), 240)], 16, "white")


stack(n, [named(44), part(s, (44, 418, 714, 814), 688), named(728), part(s, (728, 418, 1398, 814), 688)], 688, "white")

n = "digital-image-processing-lib/demo3"
s = shot(n)


def step(x):
    """One picture of the pipeline with its caption, the caption larger."""
    picture = s.crop((x, 82, x + 320, 399))
    caption = part(s, (x + 70, 405, x + 250, 424), 320)
    out = Image.new("RGB", (320, picture.height + 8 + caption.height), "white")
    out.paste(picture, (0, 0))
    out.paste(caption, (0, picture.height + 8))
    return out


stack(n, [beside([step(25), step(481)], 16, "white"), beside([step(936), part(s, (20, 440, 220, 540), 320)], 16, "white")], 656, "white")

n = "mri-tumor-segmentation/demo"
s = shot(n)
stack(n, [part(s, (346, 208, 953, 833), 640), part(s, (967, 208, 1574, 660), 640)], 640, s.getpixel((310, 500)))
