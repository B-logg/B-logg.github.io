---
title: "Forest Carbon Stock Estimation"
subtitle: "Estimating where each tree species grows and how much carbon the forest stores, pixel by pixel, from aerial RGB images."
order: 4
keywords: ["Semantic Segmentation", "Regression", "U-Net", "Remote Sensing"]
card_summary: "Map tree species and per-pixel carbon stock from aerial forest images with a two-head U-Net."
card_poster: /assets/projects/forest-carbon/card_poster.webp
hero_image: /assets/projects/forest-carbon/hero.webp
hero_caption: "One aerial forest tile, the predicted species map and the predicted carbon-stock map."
facts:
  - label: "Type"
    value: "Research project"
  - label: "Data"
    value: "AI-Hub aerial forest imagery (10 cm and 25 cm)"
  - label: "GitHub"
    value: "github.com/B-logg/Forest-Carbon-Stock-Estimation-via-Reasoning-Segmentation-using-GLaMM"
    url: "https://github.com/B-logg/Forest-Carbon-Stock-Estimation-via-Reasoning-Segmentation-using-GLaMM"
---

## Overview

Forest carbon is usually measured by field surveys of tree height and trunk diameter, which do not scale to large areas. The goal of this project was to estimate it directly from **drone and aerial RGB images**: find which tree species grow where, and how much carbon each part of the forest stores.

I first tried to do this with a large multimodal model (**GLaMM**), so that it could segment species groups and describe them in text. Despite many fine-tuning attempts, it did not adapt reliably to aerial forest imagery, so I completed the project with a **U-Net** that predicts both maps directly.

## Method

{% include project-charts/p4_arch.html %}

- **Two heads, one network.** A shared U-Net encoder–decoder feeds a species head (non-forest, pine, larch, other conifers, broadleaf) and a regression head that predicts carbon stock for every pixel.
- **Joint training.** Cross-entropy for species plus mean squared error for carbon, on 512 × 512 aerial tiles (10 cm and 25 cm resolution). Carbon targets are clipped to the region's range and normalized.
- **Setup.** Fine-tuned from pretrained weights with Adam (learning rate 1e-4, cosine decay, batch 8); the checkpoints with the lowest validation loss and the highest carbon correlation are kept.

## Results

The model returns a species map and a carbon-stock map for each tile (top of the page). Species maps are scored by pixel accuracy, and carbon maps by the Pearson correlation and R² between predicted and labeled carbon over the labeled pixels of the held-out test split.

## Conclusion

- **A direct two-head U-Net was the practical route.** One network gives both where each species is and how much carbon it holds, without a language model in the loop.
- **Limits.** The text explanation of each species group, planned with GLaMM, was not achieved; the outputs are the two maps.
