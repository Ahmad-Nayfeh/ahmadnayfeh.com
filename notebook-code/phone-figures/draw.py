"""Draws the phone versions (<name>-phone.webp) of the pictures in the three older articles.

Run:  python draw.py   (numpy, scipy, scikit-image, pooch, matplotlib, pillow)

1. Pictures that a short, repeatable piece of code makes: the article's own code is run, and only the layout
   changes: fewer columns, larger letters.
2. Pictures that came out of training: the published picture is cut into its panels and these are placed under
   each other. Nothing is trained again, so the numbers stay the ones in the text.
"""
import io
import re
import textwrap
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.gridspec import GridSpec
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
IMAGES = ROOT / "public/images/blog"


def write(img, name):
    img.save(IMAGES / f"{name}-phone.webp", quality=88, method=6)
    print(name, img.size)


# --- 1. Run the article's code, then lay its figure out again.
def redraw(article, marker, name, cols, size, wrap=99):
    blocks = re.findall(r"```python.*?\n(.*?)```", (ROOT / f"content/blog/{article}.mdx").read_text(), re.S)
    code = next(b for b in blocks if marker in b)
    code = re.sub(r"^plt\.(savefig|show|close)\(.*$", "", code, flags=re.M)
    plt.close("all")
    exec(code, {})
    fig = plt.gcf()
    for ax in list(fig.axes):
        if ax.get_label() == "<colorbar>":
            ax.remove()
    grid = GridSpec(-(-len(fig.axes) // cols), cols, figure=fig)
    fig.set_size_inches(size)
    for ax, cell in zip(fig.axes, grid):
        ax.set_subplotspec(cell)
        ax.set_anchor("C")          # a colour bar had moved it aside
        ax.set_title(textwrap.fill(ax.get_title(), wrap), fontsize=11)
        for text in [ax.xaxis.label, ax.yaxis.label, *ax.get_xticklabels(), *ax.get_yticklabels()]:
            text.set_fontsize(11)
        for table in ax.tables:
            table.auto_set_font_size(False)
            table.set_fontsize(11)
            table.scale(1, 2.4)
    fig.tight_layout()
    buf = io.BytesIO()
    fig.savefig(buf, dpi=150)
    write(Image.open(buf).convert("RGB"), name)


F, H = "seeing-signals-frequency", "how-computers-understand-images"
redraw(F, "time_freq_domain.png", "blog1/time_freq_domain", 1, (4.4, 5.4))
redraw(F, "image_frequency_analysis.png", "blog1/image_frequency_analysis", 2, (4.4, 5.2), 20)
redraw(F, "mri_processing.png", "blog1/mri_processing", 1, (4.4, 9))
redraw(F, "dct_compression.png", "blog1/dct_compression", 2, (4.4, 10), 20)
redraw(H, "coins_representation.png", "blog2/snip1", 1, (4.4, 9))
redraw(H, "random_rgb_5x5.png", "blog2/snip2", 2, (4.4, 4.4))
redraw(H, "feature.canny", "blog2/snip3", 1, (4.4, 10))


# --- 2. Cut a picture into its panels and place them again.
def cuts(blank, parts):
    """Places to cut: the middle of the widest empty strip near each border between panels."""
    n, out = len(blank), [0]
    for k in range(1, parts):
        lo, hi = int(n * (k - 0.35) / parts), int(n * (k + 0.35) / parts)
        best, start = (0, n * k // parts), None
        for i in range(lo, hi + 1):
            if i < hi and blank[i]:
                start = i if start is None else start
            elif start is not None:
                best, start = max(best, (i - start, (i + start) // 2)), None
        out.append(best[1])
    return out + [n]


def trim(a):
    ink = a.min(axis=2) < 250
    ys, xs = np.nonzero(ink.any(1))[0], np.nonzero(ink.any(0))[0]
    return a[ys[0]:ys[-1] + 1, xs[0]:xs[-1] + 1] if len(ys) else None


def rearrange(name, rows, cols, new_cols, gap=24):
    a = np.array(Image.open(IMAGES / f"{name}.webp").convert("RGB"))
    panels = []
    ycut = cuts((a.min(axis=2) >= 250).all(1), rows)
    for r in range(rows):
        strip = a[ycut[r]:ycut[r + 1]]
        xcut = cuts((strip.min(axis=2) >= 250).all(0), cols)
        panels += [trim(strip[:, xcut[c]:xcut[c + 1]]) for c in range(cols)]
    panels = [p for p in panels if p is not None]
    w, h = max(p.shape[1] for p in panels) + gap, max(p.shape[0] for p in panels) + gap
    n = -(-len(panels) // new_cols)
    page = np.full((h * n + gap, w * new_cols + gap, 3), 255, np.uint8)
    for i, p in enumerate(panels):
        y, x = gap + i // new_cols * h, gap + i % new_cols * w + (w - gap - p.shape[1]) // 2
        page[y:y + p.shape[0], x:x + p.shape[1]] = p
    img = Image.fromarray(page)
    if img.width > 800:
        img = img.resize((800, round(img.height * 800 / img.width)), Image.LANCZOS)
    write(img, name)


rearrange("blog2/cifar10_pixel_distribution", 1, 3, 1)
L = "learning_paradigms/"
rearrange(L + "rotation_training_history", 1, 2, 1)
rearrange(L + "rl_training_progress", 1, 2, 1)
rearrange(L + "cluster_representatives", 10, 5, 5)
rearrange(L + "semi_supervised_predictions", 3, 5, 3)
rearrange(L + "navigation_steps_grid", 3, 4, 2)
