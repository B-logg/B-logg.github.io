---
title: "Optimizing VLM Encoding for Efficient Video Question Answering"
subtitle: "Encode once, answer many: a video's visual features are computed once, cached, and reused for every question asked about it."
order: 5
keywords: ["Vision-Language Models", "Inference Efficiency", "Feature Caching", "Video QA"]
card_summary: "Encode a video once, cache its visual features, and answer every later question without running the vision encoder again."
card_poster: /assets/projects/vlm-encoding/card_poster.webp?v=2
hero_include: project-charts/p5_hero.html
hero_caption: "Offline, frames are encoded once and cached; online, each question loads the cache and goes straight to the LLM."
facts:
  - label: "Type"
    value: "Research project"
  - label: "Models"
    value: "Qwen2-VL, InternVL3.5, LLaVA-1.6"
  - label: "GitHub"
    value: "github.com/B-logg/EfficiencyVLM"
    url: "https://github.com/B-logg/EfficiencyVLM"
---

## Overview

A vision-language model answering a question about a video first preprocesses the frames and runs its vision encoder (ViT) on them. When several questions are asked about the **same video**, this work is repeated for every question although its result never changes.

I split the pipeline in two (diagram above). **Offline**, frames are encoded once and saved as a feature cache. **Online**, each question loads the cache and only the projector and the LLM run. To measure gains of a few milliseconds reliably, I timed every stage separately (CPU stages by wall clock, GPU stages by CUDA events) and defined the true time to first token (TTFT) from request to first token.

## Architecture analysis

How much caching can save depends on where a model spends its time, so I first analysed the three architectures and predicted each one's bottleneck, then measured them with the same cache point (right after the ViT, before the projector).

{% include project-charts/p5_arch.html %}

{% include project-charts/p5_res.html %}

## Results

<div class="pstats">
  <div class="pstat"><b>−30%</b><span>video query latency, InternVL3.5 on MVBench (3.28 → 2.31 s, 100 queries)</span></div>
  <div class="pstat"><b>8.3×</b><span>faster first token at 2520 × 2520 input, Qwen2-VL (1.52 → 0.18 s)</span></div>
  <div class="pstat"><b>−61%</b><span>true TTFT with cache + FastV on VQAv2 (111.4 → 43.0 ms)</span></div>
</div>

{% include project-charts/p5_video.html %}

Encoding a video offline takes about 1.4 s and is paid once; even with a single question per video the cached path is no slower than end-to-end.

{% include project-charts/p5_fastv.html %}

## Conclusion

- **The gain from caching follows the model's bottleneck.** The architecture analysis predicted the ranking (Qwen2-VL > InternVL3.5 > LLaVA-NeXT), and the measurements confirmed it.
- **For video, caching cuts query latency by 30%,** and combined with token pruning it removes 61% of the first-token latency, because the two act on different stages.
