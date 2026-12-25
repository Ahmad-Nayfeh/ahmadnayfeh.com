---
title: "MRI Brain Tumor Segmentation"
slug: "mri-tumor-segmentation"
date: "2025-06-14"
coverImage: "/images/projects/mri-tumor-segmentation.webp"
tags: ["Deep Learning", "Medical Imaging", "Computer Vision"]
excerpt: "Three U-Net variants compared for brain tumor segmentation on 2D slices of BraTS-Africa MRI (four modalities), with a Streamlit app to compare predictions with the ground truth."
category: "Research"
githubLink: "https://github.com/Ahmad-Nayfeh/MRI-Tumor-Segmentation"
liveDemoUrl: "https://mri-tumor-segmentation-nahmad.streamlit.app/"
featured: true
status: "Completed"
highlights:
  - "U-Net with a pretrained ResNet34 encoder: 0.963 Dice"
  - "A scoring fault, found later and explained here"
  - "Slice-level split: an optimistic estimate"
result: "Pretrained-encoder U-Net: 0.963 test Dice (slice-level split)"
---

# MRI Brain Tumor Segmentation

> How much does a pretrained encoder matter when segmenting brain tumors from a small MRI dataset?

[Open the app](https://mri-tumor-segmentation-nahmad.streamlit.app/)

<video controls loop muted playsinline preload="none" width="1200" height="720" poster="/images/projects/mri-tumor-segmentation/dataset-poster.webp" src="/images/projects/mri-tumor-segmentation/dataset.mp4" aria-label="The four MRI modalities and the tumor mask, slice by slice"></video>

## Setup

- **Data:** BraTS-Africa, 146 patients (one was skipped for a corrupt file). Each scan has four MRI modalities (T1, T1 with contrast, T2, FLAIR) and an expert tumor mask.
- **From 3D to 2D:** the four modalities are stacked as four input channels, each normalised to [0, 1]. Only slices that contain tumor are kept, which gives **10,692** 2D slices.
- **Split:** 70% train, 15% validation, 15% test (1,604 test slices).
- **Loss:** binary cross-entropy plus Dice loss, so that small tumors are not drowned out by background pixels.
- **Models:**
  - **ResNetUNet:** a U-Net with a ResNet34 encoder pretrained on ImageNet.
  - **BaselineUNet:** a standard U-Net trained from scratch.
  - **TransUNet (simplified):** a CNN-only stand-in for TransUNet, without the transformer blocks yet.

## Results

| Model | Project | Recheck |
|---|---|---|
| ResNetUNet | **0.963** | 0.990 |
| BaselineUNet | 0.506 | 0.987 |
| TransUNet | 0.069 | 0.966 |

Dice scores. "Project" is the test set as the project scored it. "Recheck" is five sample slices scored correctly in December 2026. **The two lower project scores are wrong,** as explained below.

![Training loss of the three models over 100 epochs: all end at about 1.47; ResNetUNet gets there first and TransUNet last](/images/projects/mri-tumor-segmentation/loss_plot.webp)

## What the numbers actually say

- **The scoring had a fault.** The models already end with a sigmoid, so their output is a probability. The scoring code applied a second sigmoid and then cut at 0.5, so almost any probability above zero counted as tumor. ResNetUNet gives the background values so close to zero that it hardly suffered. The other two were marked down for whole areas they had not called tumor.
- **Scored correctly, all three are close.** The last column runs the saved models on the five sample slices of the app, with a plain cut at 0.5 ([script](https://github.com/Ahmad-Nayfeh/ahmadnayfeh.com/tree/main/notebook-code/project-checks)). Five slices, which may have been in the training set, cannot say which model is best. They do show that the large gap came from the scoring.
- **So the question at the top is still open.** This project first concluded that the pretrained encoder made the difference. The numbers do not support that. The answer needs the whole test set scored again, with the training loss corrected too: it had the same second sigmoid.
- **The test score is optimistic.** The split was made per slice, not per patient, so neighbouring slices of the same patient appear in both training and test sets, and they look almost identical. The test also contains only slices with tumor, so false alarms on healthy slices are not measured. A per-patient split, with healthy slices included, is the honest next step and would likely give a lower score.
- **This is a learning project, not a clinical tool.** Nothing here has been validated for medical use.

![The app with a slider over each picture: the scan against the predicted mask, and the prediction against the ground truth](/images/projects/mri-tumor-segmentation/demo.webp)

## Built with

Python, PyTorch and torchvision (pretrained ResNet34), NiBabel for the NIfTI scans, NumPy, and Streamlit for the app. Four notebooks cover exploration, preprocessing, training and benchmarking, and inference.
