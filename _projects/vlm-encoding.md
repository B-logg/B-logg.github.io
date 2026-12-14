---
title: "Optimizing VLM Encoding for Efficient Video Question Answering"
subtitle: "Encode once, answer many: a video's visual features are computed once, cached, and reused for every question asked about it."
order: 5
keywords: ["Vision-Language Models", "Inference Efficiency", "Feature Caching", "Video QA"]
card_summary: "Encode a video once, cache its visual features, and answer every later question without running the vision encoder again."
card_poster: /assets/projects/vlm-encoding/card_poster.webp
hero_image: /assets/projects/vlm-encoding/hero.webp
hero_narrow: true
hero_caption: "Offline, frames are encoded once and cached; online, each question loads the cache and goes straight to the LLM."
facts:
  - label: "Type"
    value: "Undergraduate research"
  - label: "Models"
    value: "Qwen2-VL, InternVL3.5, LLaVA-1.6"
  - label: "GitHub"
    value: "github.com/B-logg/EfficiencyVLM"
    url: "https://github.com/B-logg/EfficiencyVLM"
---

## Overview

A vision-language model answering a question about a video first preprocesses the frames and runs its vision encoder (ViT) on them. When several questions are asked about the **same video**, this work is repeated for every question although its result never changes.

I split the pipeline in two (diagram above). **Offline**, frames are sampled, encoded once and saved as a feature cache. **Online**, each question loads the cache, skips preprocessing and the ViT, and only the projector and the LLM run. FastV token pruning in the LLM can be added on top.

## Results

<div class="pstats">
  <div class="pstat"><b>−30%</b><span>video query latency, InternVL3.5 on MVBench (3.28 → 2.31 s, 100 queries)</span></div>
  <div class="pstat"><b>8.3×</b><span>faster first token at 2520 × 2520 input, Qwen2-VL (1.52 → 0.18 s)</span></div>
  <div class="pstat"><b>−61%</b><span>true TTFT with cache + FastV on VQAv2 (111.4 → 53.3 → 43.0 ms)</span></div>
</div>

{% include project-charts/p5_ttft.html %}

Encoding a video offline takes about 1.4 s and is paid once; every later question reuses it. The saving grows with input resolution, since the vision encoder's share of the latency grows with it.

## Conclusion

- **Caching the visual encoding cuts latency for repeated questions** across three model families, without changing the model weights.
- **It combines with token pruning.** Cache and FastV address different stages (vision encoder vs. LLM prefill), so their savings add up.
