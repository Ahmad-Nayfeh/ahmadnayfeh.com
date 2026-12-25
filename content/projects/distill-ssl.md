---
title: "Distill-SSL: Self-Supervised Teachers, Small Students"
slug: "distill-ssl"
date: "2025-11-18"
coverImage: "/images/projects/distill-ssl.webp"
tags: ["Deep Learning", "Self-Supervised Learning", "Knowledge Distillation"]
excerpt: "A 25-experiment study on STL-10: pretrain ResNet-18 teachers with SimCLR, BYOL, and DINO, then distill them into a MobileNetV3-Small student with single, ensemble, and progressive strategies."
category: "Research"
githubLink: "https://github.com/Ahmad-Nayfeh/Distill-SSL"
status: "Completed"
featured: true
role: "Course project, KFUPM (CHE 567)"
result: "Best distilled student 53.7% top-1, against 47.1% trained alone"
---

# Distill-SSL

> Can a small model learn from large self-supervised teachers, using only a few labels?

A course project for **CHE 567 (AI in Chemical Engineering)** at KFUPM. Full code, logs, and the experiment runner are on [GitHub](https://github.com/Ahmad-Nayfeh/Distill-SSL).

## Setup

- **Data:** STL-10, with 100,000 unlabeled images for self-supervised pretraining, 5,000 labeled images for fine-tuning and distillation, and 8,000 test images.
- **Teachers:** four ResNet-18 models: three pretrained with SimCLR, BYOL, and DINO, then fine-tuned; one trained supervised from scratch as a baseline.
- **Student:** MobileNetV3-Small, distilled with:
  - a **single teacher**,
  - an **ensemble** of two or three teachers,
  - **progressive** distillation, where the student learns from one teacher after another.
- **Runner:** one script runs all 25 experiments, then measures model size and FLOPs and builds the plots and summary table.

## Results

| Model | Top-1 | Weights | Work per picture |
|---|---|---|---|
| Teacher, ResNet-18 | 57.9% to 64.4% | 11.2 million | 333 million multiplications |
| Student, MobileNetV3-Small | 47.1% alone, 53.7% at best | 1.5 million | 11 million multiplications |

The student has a seventh of the weights and does a thirtieth of the work, which is what makes it interesting for a small device. (Counted from the project's models in December 2026; [script](https://github.com/Ahmad-Nayfeh/ahmadnayfeh.com/tree/main/notebook-code/project-checks).)

![Top-1 accuracy of all 22 trained classifiers in order: the student alone near the bottom at 47.1, the distilled students between 47.1 and 53.7, the four teachers at the top from 57.9 to 64.4](/images/projects/distill-ssl/all-runs.webp)

- The student trained alone reached **47.1%** top-1 accuracy.
- The best distilled student (progressive, SimCLR → DINO → BYOL) reached **53.7%**, a gain of 6.6 points.
- Teachers ranged from **57.9%** (BYOL) to **64.4%** (supervised).

## What the numbers actually say

- **Distillation helped.** Every progressive and most ensemble students beat the student trained alone.
- **Self-supervised teachers did not beat the supervised one here.** With only 5,000 labels and short pretraining, the supervised ResNet-18 was the strongest teacher. Better pretraining budgets would likely change this, but this study does not show it.
- **Progressive students also trained longer.** Each extra stage added 30 epochs, so part of their advantage may come from the additional training, not only from the order of teachers. A fair follow-up would match total epochs.
- **Each result is a single run.** Nothing was repeated with another random start, so differences of a point or two between students may be chance. The models handed from one stage to the next were also picked by their score on the test set, which favours the longer chains slightly.
- **The gap to the teachers stays large** (about 10 points), which is expected for a student this small at this data scale.
