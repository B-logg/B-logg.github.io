---
title: "Adaptive Tokenizer for Latent World Models"
subtitle: "A world model that decides, image by image, how many tokens it needs to plan with, and a task-aware tokenizer that makes those few tokens describe the objects that matter."
order: 2
keywords: ["Adaptive Tokenization", "World Model", "Efficient Planning", "FlexTok"]
card_summary: "Spend tokens only where the scene needs them: the world model chooses how many tokens each image gets, and a task-aware tokenizer focuses them on the objects that matter."
card_video: /assets/projects/adaptive-tokenizer/card.mp4
card_poster: /assets/projects/adaptive-tokenizer/card_poster.webp
hero_video: /assets/projects/adaptive-tokenizer/hero.mp4
hero_poster: /assets/projects/adaptive-tokenizer/hero_poster.webp
hero_caption: "A bottom-burner episode planned with 256 fixed tokens and with our task-aware adaptive tokens, alongside where our tokens look."
facts:
  - label: "Type"
    value: "Research project"
  - label: "Environment"
    value: "Franka Kitchen (MuJoCo), 7 manipulation tasks"
  - label: "Built on"
    value: "FlexTok (1D ordered image tokens)"
---

## Overview

Latent world models usually describe every image with the **same number of tokens**, although a frame in which the robot contacts an object is far harder to predict than a frame in which little changes. A fixed budget wastes compute on easy frames, and every extra token multiplies the cost of planning, which must simulate many candidate futures.

I built a world model on **FlexTok**, whose tokens are ordered from coarse to fine so that any prefix is itself a valid description of the image. The planner then **chooses the token count per image**, and a **task-aware** tokenizer makes the few kept tokens carry the state of the objects the robot must move.

## Objectives

- **One model for every budget.** A single world model that predicts the future at any token count from 1 to 256.
- **Adaptive token count.** Select the count per observation, keeping the planning quality of 256 tokens at a fraction of the compute.
- **Task-relevant tokens.** Measure what the kept tokens depend on, and steer them toward task-relevant object state.

## Architecture & method

{% include project-charts/p2_arch.html %}

- **Domain-adapted FlexTok.** I fine-tuned an ImageNet-pretrained FlexTok on Franka Kitchen frames, so that even a one-token prefix describes the scene (below).
- **Nested world model.** A transformer trained on random token prefixes predicts the next frame's first *k* tokens for any *k*.
- **Per-image token count.** For each observation, the planner keeps the smallest prefix that reconstructs the image almost as well as all 256 tokens.
- **Task-aware tokenizer.** During fine-tuning, a small head must read the object positions from the first tokens, pushing object state into the early tokens; the world model is then retrained on the new tokens.

<figure class="project-media">
  <img src="{{ '/assets/projects/adaptive-tokenizer/recon_strip.webp' | relative_url }}" alt="Reconstructions of one kitchen frame from the first 1, 4, 16, 64 and 256 tokens, by the ImageNet-pretrained and the fine-tuned FlexTok" loading="lazy">
  <figcaption>One held-out frame decoded from the first k tokens. The ImageNet-pretrained tokenizer (top) turns short prefixes into unrelated ImageNet-like scenes and is still unfaithful at 256 tokens; after fine-tuning (bottom), a single token already reproduces the layout.</figcaption>
</figure>

{% include project-charts/p2_recon.html %}

## Results

<div class="pstats">
  <div class="pstat"><b>6.5× faster</b><span>per planning decision than 256 fixed tokens (1.57 s vs. 10.25 s)</span></div>
  <div class="pstat"><b>36 / 140</b><span>episodes solved, the best of all five models (256 fixed: 30)</span></div>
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

Regret measures how much worse the selected action is than the best of the same candidate actions (56 held-out states; lower is better). Ours ranks actions best while using 8% of the world-model compute of the 256-token model.

{% include project-charts/p2_task.html %}

<figure class="project-media project-media--narrow">
  <video autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/projects/adaptive-tokenizer/pairs_poster.webp' | relative_url }}" aria-label="Two test episodes, bottom burner and slide cabinet, planned with 256 fixed tokens and with our task-aware adaptive tokens">
    <source src="{{ '/assets/projects/adaptive-tokenizer/pairs.mp4' | relative_url }}" type="video/mp4">
  </video>
  <figcaption>Two test episodes that 256 fixed tokens fail within the step budget and ours solves (same start state, goal and budget).</figcaption>
</figure>

{% include project-charts/p2_timeline.html %}

### What the kept tokens look at

<figure class="project-media">
  <video autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/projects/adaptive-tokenizer/hero_poster.webp' | relative_url }}" aria-label="Bottom-burner episode with 256 fixed tokens and with ours; on the right, the goal image and, for each decision, the image regions that the kept tokens depend on most">
    <source src="{{ '/assets/projects/adaptive-tokenizer/hero.mp4' | relative_url }}" type="video/mp4">
  </video>
  <figcaption>One held-out bottom-burner episode, one frame per planning decision (the same episode as at the top). <b>Left:</b> the planner with 256 fixed tokens reaches the goal at step 17. <b>Middle:</b> our task-aware adaptive planner reaches it at step 13 while keeping only 16–64 tokens per decision; the bar shows the share of the 256 available tokens. <b>Right:</b> the goal image and, below it, where our kept tokens look at each decision. To compute this, each of the 16 × 16 image patches is occluded in turn, the image is re-encoded, and the change in the kept tokens is measured; the patches that account for half of the total sensitivity are shown clearly and the rest are faded. The focus stays mostly on the robot arm and the burner-knob panel that the task depends on.</figcaption>
</figure>

{% include project-charts/p2_focus.html %}

{% include project-charts/p2_e2e.html %}

## Conclusion

- **Adaptive token counts work.** One world model with a per-image token count matched 256 fixed tokens (28 vs. 30 of 140) at 1.3 s instead of 10.3 s per decision.
- **A task-aware tokenizer helps further.** It solved the most episodes (36/140), ranked actions best (regret 0.406 → 0.340) and halved the kept tokens' dependence on the robot arm. The gain over the generic adaptive model is a trend (McNemar p = 0.13), so a larger evaluation is the next step.
- **Low prediction error is not good planning.** Joint end-to-end training made the tokens easier to predict but much worse for choosing actions (5/140), so the tokenizer's training signal must come from the task.
- **Next steps.** More object-centric token objectives, and learning when to spend tokens directly from planning outcomes rather than from reconstruction error.

<section class="project-details" markdown="1">

## Details

<dl>
  <dt>Tokenizer</dt>
  <dd>FlexTok (d12–d12): up to 256 ordered 1D tokens from a 64,000-code FSQ vocabulary, decoded by a rectified-flow decoder from any prefix. Fine-tuned on 107k frames from 474 training trajectories.</dd>
  <dt>World model</dt>
  <dd>A 12-layer transformer trained with masked discrete diffusion on token prefixes of length 1–256, conditioned on the current tokens and the robot action.</dd>
  <dt>Planner</dt>
  <dd>Cross-entropy method (80 candidates, 3 iterations, 5 elites, horizon up to 16 steps) scored by token distance to the goal, replanning after every action. Token count: smallest k in {1, 2, 4, …, 256} with reconstruction error within 2× of the full 256-token reconstruction.</dd>
  <dt>Evaluation</dt>
  <dd>140 held-out episodes (7 tasks × 20) with demonstration goal images. Regret on 56 held-out states with a shared candidate bank. Wall-clock time per decision on the same hardware.</dd>
</dl>

</section>
