"""What Frequency-Decomposition-Explorer gives back when only some frequencies are kept, for the project page.

    pip install numpy pillow scikit-image
    python notebook-code/project-checks/frequency_bands.py ../Frequency-Decomposition-Explorer

Uses the app's own functions on its own examples.
"""
import sys

import numpy as np
from PIL import Image
from skimage.metrics import structural_similarity

root = sys.argv[1]
sys.path.insert(0, root)
import frequency_analyzer as app  # noqa: E402


def keep(data, low, high):
    spectrum, freqs = app.compute_fft(data)
    mask = app.get_band_mask(freqs, spectrum.shape, low, high, data.ndim == 1)
    return app.compute_ifft(app.apply_filter(spectrum, mask), data.ndim == 1), mask.mean()


for name in ("sample_image.png", "sample_image2.jpg"):
    img = np.asarray(Image.open(f"{root}/examples/{name}").convert("L"), float)
    print(name, img.shape)
    for share in (0.5, 0.25, 0.1, 0.05, 0.02, 0.01):
        back, kept = keep(img, 0.0, np.sqrt(share / np.pi))      # a circle of this area in the 1 x 1 spectrum
        psnr = 10 * np.log10(255**2 / np.mean((back - img) ** 2))
        print(f"  kept {kept:6.1%}: PSNR {psnr:.1f} dB, SSIM {structural_similarity(img, back, data_range=255):.3f}")

ecg = np.load(f"{root}/examples/sample_ecg_signal.npy").astype(float)
back, kept = keep(ecg, 0.0, 0.5)
ac = lambda x: x - x.mean()
print(f"signal {ecg.shape}, all bands 0 to 0.5: {kept:.1%} of the coefficients, height {np.ptp(back) / np.ptp(ecg):.3f} of the original, "
      f"slope {np.dot(ac(back), ac(ecg)) / np.dot(ac(ecg), ac(ecg)):.3f}")
