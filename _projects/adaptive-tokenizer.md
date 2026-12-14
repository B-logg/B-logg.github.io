---
title: "Adaptive Tokenizer for Latent World Models"
subtitle: "A world model that decides, image by image, how many tokens it needs to plan with — and a task-aware tokenizer that makes those few tokens describe the objects that matter."
order: 2
keywords: ["Adaptive Tokenization", "World Model", "Efficient Planning", "FlexTok"]
card_summary: "Spend tokens only where the scene needs them: same success as 256 fixed tokens at 6–8× less planning time."
card_video: /assets/projects/adaptive-tokenizer/card.mp4
card_poster: /assets/projects/adaptive-tokenizer/card_poster.webp
hero_video: /assets/projects/adaptive-tokenizer/hero.mp4
hero_poster: /assets/projects/adaptive-tokenizer/hero_poster.webp
hero_caption: "The same bottom-burner episode planned with 256 fixed tokens (left) and with adaptive token counts (right), replayed in real planning time at 20× speed. The bar shows how many of the 256 available tokens each decision used."
facts:
  - label: "Type"
    value: "Research project"
  - label: "Environment"
    value: "Franka Kitchen (MuJoCo), 7 manipulation tasks"
  - label: "Built on"
    value: "FlexTok (1D ordered image tokens)"
---

## Overview

Latent world models usually describe every image with the **same number of tokens**. Yet the moment the robot touches an object is much harder to predict than a quiet frame where little changes. A fixed budget wastes compute on easy frames, and every extra token multiplies the cost of planning, which has to simulate many candidate futures.

In this project I built a world model on top of **FlexTok**, a tokenizer whose tokens are ordered from coarse to fine, so any prefix of the sequence is itself a valid description of the image. On top of it, the planner **chooses the number of tokens per image**. I then asked what those few tokens actually look at, and made the tokenizer **task-aware** so that they carry the state of the objects the robot has to move.

## Objectives & Goals

- **One model for every budget.** Use a single world model that predicts the future at any token count from 1 to 256, instead of training a separate model per size.
- **Adaptive token count.** Pick the token count automatically for each observation, keeping the planning quality of 256 tokens at a fraction of the compute.
- **Task-relevant tokens.** Measure what the kept tokens depend on, and steer them toward task-relevant object state.

## What I built

- **Domain-adapted FlexTok.** I fine-tuned an ImageNet-pretrained FlexTok on Franka Kitchen frames. Reconstruction improved sharply at every token count (e.g. PSNR 18.0 → 32.1 dB with 256 tokens).
- **Nested world model.** A transformer world model trained on random token prefixes, so one network predicts the next frame's first *k* tokens for any *k*.
- **Input-adaptive token selection.** For each observation, the planner tries prefixes of 1, 2, 4, … 256 tokens and keeps the smallest one that reconstructs the image almost as well as all 256. It then plans with only those tokens.
- **Task-aware tokenizer.** While fine-tuning, a small head must read the positions of the kitchen objects from the first tokens. This pushes object state into the early tokens; the world model was then retrained on the new tokens.
- **Evaluation.** I ran goal-image planning on 140 held-out episodes, measured action-selection quality offline, and used occlusion sensitivity to see which image regions the kept tokens depend on.

## Results

<div class="pstats">
  <div class="pstat"><b>6.5× faster</b><span>per planning decision than 256 fixed tokens (1.57 s vs 10.25 s)</span></div>
  <div class="pstat"><b>36 / 140</b><span>episodes solved — the best of all five models (256 fixed: 30)</span></div>
  <div class="pstat"><b>35% → 18%</b><span>share of token sensitivity spent on the robot arm</span></div>
</div>

{% include project-charts/p2_efficiency.html %}

<div class="ptable-wrap">
<table class="ptable">
  <thead><tr><th>World model</th><th>Tokens / decision</th><th>Selected-action regret ↓</th><th>Success rate</th><th>Time / decision</th></tr></thead>
  <tbody>
    <tr><td>8 tokens (fixed)</td><td>8</td><td>0.473</td><td>26/140 (18.6%)</td><td>0.76 s</td></tr>
    <tr><td>64 tokens (fixed)</td><td>64</td><td>0.396</td><td>29/140 (20.7%)</td><td>2.56 s</td></tr>
    <tr><td>256 tokens (fixed)</td><td>256</td><td>0.370</td><td>30/140 (21.4%)</td><td>10.25 s</td></tr>
    <tr><td>Adaptive (generic tokenizer)</td><td>11.1</td><td>0.406</td><td>28/140 (20.0%)</td><td>1.33 s</td></tr>
    <tr class="is-ours"><td>Task-aware adaptive (ours)</td><td>19.5</td><td>0.340</td><td>36/140 (25.7%)</td><td>1.57 s</td></tr>
  </tbody>
</table>
</div>

The regret column measures how much worse the action picked by each world model's imagined futures is than the best of the same candidate actions (56 held-out states; lower is better). Ours ranks actions best, while using 8% of the world-model compute of the 256-token model.

{% include project-charts/p2_timeline.html %}

{% include project-charts/p2_focus.html %}

## Conclusion

- **Adaptive token counts work.** One world model with a per-image token count reached the success of 256 fixed tokens (28 vs 30 of 140) using 4.5% of the world-model compute, at 1.3 s instead of 10.3 s per decision.
- **Making the tokenizer task-aware helped further.** It solved the most episodes (36/140), ranked actions best (regret 0.406 → 0.340), and halved how much the kept tokens depend on the robot arm. The success gain over the generic adaptive model is a trend (McNemar p = 0.13), so a larger evaluation is the next step.
- **Low prediction error is not the same as good planning.** I also fine-tuned the tokenizer and world model jointly end-to-end. The world model's prediction error dropped by more than half, but planning collapsed to 5/140: the tokenizer learned tokens that are easy to predict rather than tokens that are useful for choosing actions. Training signals for the tokenizer need to come from the task, not only from the world-model loss.
- **Next steps.** More object-centric token objectives, and learning when to spend tokens directly from planning outcomes rather than from reconstruction error.

<section class="project-details" markdown="1">

## Details

<dl>
  <dt>Tokenizer</dt>
  <dd>FlexTok (d12–d12) encodes a 256×256 image into up to 256 ordered 1D tokens from a 64,000-code FSQ vocabulary and decodes any prefix with a rectified-flow decoder. It was fine-tuned on 107k Franka Kitchen frames from 474 training trajectories. The task-aware variant adds an object-state prediction head on the first tokens during fine-tuning.</dd>
  <dt>World model</dt>
  <dd>A 12-layer transformer trained with masked discrete diffusion predicts the next frame's tokens from the current frame's tokens and the robot action. Training samples token prefixes of length 1–256, so one model serves every budget.</dd>
  <dt>Choosing the token count</dt>
  <dd>For each observation, the planner uses the smallest k in {1, 2, 4, …, 256} whose reconstruction error is within 2× of the full 256-token reconstruction. The same rule is used for both adaptive models.</dd>
  <dt>Planner</dt>
  <dd>Cross-entropy-method search (80 candidates, 3 iterations, 5 elites, horizon up to 16 steps) scores candidates by the distance between predicted and goal tokens. It replans after every executed action.</dd>
  <dt>Evaluation</dt>
  <dd>140 held-out test episodes (7 tasks × 20) with goal images from demonstrations. Selected-action regret is measured on 56 held-out states with a shared candidate bank. Times are wall-clock seconds per decision on the same hardware.</dd>
</dl>

</section>
