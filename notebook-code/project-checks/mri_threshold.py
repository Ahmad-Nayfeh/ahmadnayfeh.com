"""Scores the three saved models of MRI-Tumor-Segmentation on the app's five sample slices, twice:
as the project did (a sigmoid on top of the model's own sigmoid) and with the model's probability alone.

    git clone https://github.com/Ahmad-Nayfeh/MRI-Tumor-Segmentation && cd MRI-Tumor-Segmentation && git lfs pull
    pip install torch torchvision numpy
    python <this file> .
"""
import glob
import sys

import numpy as np
import torch
import torchvision.models as zoo

root = sys.argv[1] if len(sys.argv) > 1 else "."
sys.path.insert(0, root)
# The saved weights replace the ImageNet ones, so these need no download.
resnet34 = zoo.resnet34
zoo.resnet34 = lambda weights=None: resnet34(weights=None)
from src.models import BaselineUNet, ResNetUNet, TransUNet  # noqa: E402

images = sorted(glob.glob(f"{root}/streamlit_app/sample_images/*_image.npy"))
masks = [np.load(f.replace("_image.npy", "_mask.npy")) > 0 for f in images]


def dice(a, b):
    return 2 * (a & b).sum() / (a.sum() + b.sum())


for Model in (ResNetUNet, BaselineUNet, TransUNet):
    model = Model()
    model.load_state_dict(torch.load(f"{root}/models/{Model.__name__}_best_model.pth", map_location="cpu", weights_only=True))
    model.eval()
    with torch.no_grad():
        out = [model(torch.from_numpy(np.load(f).astype("f4")).permute(2, 0, 1)[None])[0, 0] for f in images]
    twice = np.mean([dice((torch.sigmoid(p) > 0.5).numpy(), m) for p, m in zip(out, masks)])
    once = np.mean([dice((p > 0.5).numpy(), m) for p, m in zip(out, masks)])
    print(f"{Model.__name__:14s} as scored {twice:.3f}   probability above 0.5 {once:.3f}")
