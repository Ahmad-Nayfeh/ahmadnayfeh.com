---
title: "Frequency Decomposition Explorer"
slug: "frequency-decomposition-explorer"
date: "2025-04-29"
coverImage: "/images/projects/frequency-decomposition-explorer.webp"
tags: ["Signal Processing", "Image Processing"]
excerpt: "A Streamlit app that splits a signal or a picture into frequency bands and builds it again from the bands you keep, with the numbers of what is lost."
category: "Lab"
githubLink: "https://github.com/Ahmad-Nayfeh/Frequency-Decomposition-Explorer"
liveDemoUrl: "https://frequency-decomposition-explorer-nahmad.streamlit.app/"
featured: false
result: "A tenth of the FFT coefficients keeps a picture at about 40 dB"
---

# Frequency Decomposition Explorer

> Which frequencies make the shapes in a picture, which make the edges, and how many can go before anyone notices?

## How it works

Upload a picture or a signal (`.npy`) and choose the frequency bands: eight are ready, and more can be added. The app takes the Fourier transform (FFT), shows the spectrum, and draws what each band holds on its own. Then tick the bands to keep: it builds the picture or signal again from those, next to the original, with the difference between them and the share of coefficients kept.

In a picture a band is a ring around the centre of the spectrum: slow changes near the centre, fine detail far from it.

## Results

What is left when only the lowest frequencies are kept, on the app's two sample pictures:

| Kept | Picture 1 | Picture 2 |
|---|---|---|
| 50% | 51.1 dB | 48.3 dB |
| 10% | 39.9 dB | 41.9 dB |
| 5% | 37.0 dB | 40.2 dB |
| 1% | 31.0 dB | 36.7 dB |

PSNR in dB: higher is closer to the original. (Measured with the app's own functions in December 2026; [script](https://github.com/Ahmad-Nayfeh/ahmadnayfeh.com/tree/main/notebook-code/project-checks).)

## What the numbers actually say

- **A tenth is nearly enough.** About 40 dB is hard to tell from the original by eye. The two pictures are large, about 3,500 and 3,000 pixels wide, which helps: a small picture has less to spare.
- **The slowest waves carry the most.** The lowest 0.008% of the coefficients hold 62% of the contrast of one picture and 81% of the other.
- **The eight ready bands leave exactly those out.** They start at 0.005, so with every band ticked the average brightness and the broad shapes are still missing. A band from 0 to 0.005 brings them back.
- **A fault with signals, found later.** For a one-dimensional signal the app keeps only half of the spectrum, so the result comes back at half its height, even with all frequencies kept. Pictures are not affected. The correction is written and tested, and not yet in the app online.
- **Fewer coefficients is not a smaller file.** Real compression, such as JPEG, also rounds and packs the numbers. This app shows only the first step.

## Next

Bands that start at zero, and wavelets, which also say where in the picture a frequency occurs.

## Built with

Python, NumPy for the transforms, Matplotlib for the plots, Pillow for the pictures, Streamlit for the interface.
