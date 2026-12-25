"""The chart and the size table on the page of Distill-SSL, from the project's own results and models.

    pip install matplotlib torch torchvision pillow
    python notebook-code/project-checks/distill_runs.py ../Distill-SSL public/images/projects/distill-ssl/all-runs.webp
"""
import csv
import io
import re
import sys

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
import torch  # noqa: E402
from PIL import Image  # noqa: E402
from torch.utils.flop_counter import FlopCounterMode  # noqa: E402

root, target = sys.argv[1], sys.argv[2]
sys.path.insert(0, root)
from models.mobilenet import get_mobilenet_student  # noqa: E402
from models.resnet import get_resnet18_teacher  # noqa: E402

for name, model in (("teacher", get_resnet18_teacher()), ("student", get_mobilenet_student())):
    model.eval()
    with FlopCounterMode(display=False) as count, torch.no_grad():
        model(torch.randn(1, 3, 96, 96))
    # The counter counts a multiplication and its addition as two.
    print(f"{name}: {sum(p.numel() for p in model.parameters()) / 1e6:.2f} M weights, {count.get_total_flops() / 2e6:.0f} M multiplications per picture")

with open(f"{root}/final_results_summary.csv", encoding="utf-8") as f:
    top1 = {r["Experiment Name"]: float(r["Test Top-1 (%)"]) for r in csv.DictReader(f)}


def title(name):
    teacher = re.fullmatch(r"T-(\w+)_teacher", name)
    if teacher:
        return f"Teacher: {teacher[1].replace('SUP', 'supervised')}"
    if name == "B1_student":
        return "Student alone"
    if name == "Baseline":
        return "One teacher: supervised"
    if name.startswith("Ensemble-"):
        return "Together: " + name[9:].replace("All", "SimCLR-BYOL-DINO").replace("-", " + ")
    if name.startswith("Prog-"):
        return "In turn: " + name[5:].replace("-", " → ")
    return f"One teacher: {name}"


runs = sorted(top1.items(), key=lambda r: r[1])
colour = {"T": "#2557d6", "B": "#b3401f"}
plt.rcParams.update({"font.size": 11, "axes.spines.top": False, "axes.spines.right": False, "axes.spines.left": False})
fig, ax = plt.subplots(figsize=(9, 7.6))
for y, (name, value) in enumerate(runs):
    c = colour["T"] if name.startswith("T-") else colour["B"] if name == "B1_student" else "#333333"
    ax.plot(value, y, "s" if name.startswith("T-") else "D" if name == "B1_student" else "o", color=c, ms=8)
    ax.text(value + 0.45, y, f"{value:.1f}", va="center", color=c)
ax.axvline(top1["B1_student"], color=colour["B"], ls=":", lw=1)
ax.set_yticks(range(len(runs)), [title(n) for n, _ in runs])
ax.tick_params(axis="y", length=0)
ax.grid(axis="y", color="0.92")
ax.set_axisbelow(True)
ax.set_xlim(46, 66.5)
ax.set_xlabel("Right answers on the 8,000 test images (top-1, %). The axis starts at 46.")
fig.tight_layout()
picture = io.BytesIO()
fig.savefig(picture, dpi=165)
Image.open(picture).convert("RGB").save(target, quality=90)
