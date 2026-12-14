---
title: "Deep Learning-based Forest Carbon Stock Estimation"
subtitle: "Estimating where each tree species grows and how much carbon the forest stores, pixel by pixel, from aerial RGB images."
order: 4
keywords: ["Semantic Segmentation", "Regression", "U-Net"]
card_summary: "Map tree species and per-pixel carbon stock from aerial forest images, first tried with a multimodal model and completed with a two-head U-Net."
card_poster: /assets/projects/forest-carbon/card_poster.webp?v=3
hero_image: /assets/projects/forest-carbon/hero.webp?v=2
hero_caption: "One aerial forest tile, the predicted species map and the predicted carbon-stock map."
facts:
  - label: "Type"
    value: "Research project"
  - label: "Data"
    value: "AI-Hub aerial forest imagery"
  - label: "GitHub"
    value: "github.com/B-logg/Forest-Carbon-Stock-Estimation-via-Reasoning-Segmentation-using-GLaMM"
    url: "https://github.com/B-logg/Forest-Carbon-Stock-Estimation-via-Reasoning-Segmentation-using-GLaMM"
---

## Overview

Forest carbon is usually measured by field surveys of tree height and trunk diameter, which do not scale to large areas. The goal of this project was to estimate it directly from **drone and aerial RGB images**: find which tree species grow where, and how much carbon each part of the forest stores.

I first built the system around a large multimodal model (**GLaMM**), so that it would also describe each species group in text. It did not work on aerial forest imagery, so I completed the project with a **U-Net** that predicts both maps directly.

## First attempt: GLaMM

GLaMM answers a question about an image with text in which each mentioned object is tied to a segmentation mask (`[SEG]`). The plan was to let it name and segment the species groups, then compute their carbon.

<figure class="project-media">
  <img src="{{ '/assets/projects/forest-carbon/glamm.webp' | relative_url }}" alt="GLaMM on a ground-level field photo segments the tree, grass, road and sky and describes them; on an aerial forest tile its text degenerates into repeated tokens" loading="lazy">
  <figcaption>On ground-level photos, GLaMM grounds trees, grass and roads in fluent text. On aerial forest tiles, its output collapses into repeated tokens, even after fine-tuning.</figcaption>
</figure>

After many fine-tuning runs on our forest data, three problems remained:

- **Language degeneration** on aerial images (above), so the species descriptions were unusable.
- **No reliable link** between GLaMM's segmentation tokens and a pixel-level carbon predictor.
- **A 4,096-token context**, which limits how many species groups one answer can cover.

## U-Net: the final model

{% include project-charts/p4_arch.html %}

- **Two heads, one network.** A shared U-Net encoder–decoder feeds a species head (non-forest, pine, larch, other conifers, broadleaf) and a regression head that predicts carbon stock for every pixel.
- **Data.** 512 × 512 aerial tiles from the AI-Hub vegetation carbon dataset, each with a species label map and a carbon label map. Carbon values are clipped to the region's range and normalized.
- **Training.** Cross-entropy for species plus mean squared error for carbon, fine-tuned from pretrained weights with Adam (learning rate 1e-4, cosine decay, batch 8). The checkpoints with the lowest validation loss and the highest carbon correlation are kept.
- **Evaluation.** Pixel accuracy for species, and Pearson correlation and R² for carbon, over the labeled pixels of the held-out test split.

## Results

<figure class="project-media">
  <img src="{{ '/assets/projects/forest-carbon/example2.webp' | relative_url }}" alt="A second aerial forest tile with its predicted species map and carbon-stock map" loading="lazy">
  <figcaption>A second test tile. The species map separates the stands, and the carbon map follows the canopy: dense crowns are dark (more carbon), gaps and clearings are light.</figcaption>
</figure>

## Conclusion

- **A direct two-head U-Net was the practical route.** One network gives both where each species is and how much carbon it holds, with no language model in the loop.
- **Limits.** The text explanation of each species group, planned with GLaMM, was not achieved; the outputs are the two maps.
