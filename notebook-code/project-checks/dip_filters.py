"""Numbers of DIP-Lib itself for a small picture, to hold lib/filters.ts against (tests/filters.test.ts).

Run beside a checkout of Ahmad-Nayfeh/Digital-Image-Processing-Library:
    python notebook-code/project-checks/dip_filters.py ../Digital-Image-Processing-Library > tests/filters-cases.json
"""
import json
import sys

import numpy as np

sys.path.insert(0, sys.argv[1])
from image_processors import add_noise, detect_edges, remove_noise  # noqa: E402
from skimage.metrics import peak_signal_noise_ratio  # noqa: E402

N = 32
y, x = np.mgrid[0:N, 0:N]
picture = (60 + 4 * x + 40 * ((x - 16) ** 2 + (y - 14) ** 2 < 80)).astype(np.uint8)
np.random.seed(7)
noisy = {"gaussian": add_noise(picture, "gaussian", 0.01), "salt": add_noise(picture, "salt_pepper", 0.2)}
cases = {"picture": picture, "noisy": noisy, "blur": {}, "median": {}, "edges": {}, "psnr": {}}
for kind, image in noisy.items():
    cases["psnr"][kind] = peak_signal_noise_ratio(picture, image, data_range=255)
    cases["edges"][kind] = detect_edges(image, "sobel", threshold1=50)
    for size in (3, 5, 7, 9):
        sigma = 0.3 * ((size - 1) * 0.5 - 1) + 0.8
        cases["blur"][f"{kind} {size}"] = remove_noise(image, "gaussian", kernel_size=size, sigma=sigma)
        cases["median"][f"{kind} {size}"] = remove_noise(image, "median", kernel_size=size)
json.dump(cases, sys.stdout, default=lambda a: a.ravel().tolist(), separators=(",", ":"))
print()
