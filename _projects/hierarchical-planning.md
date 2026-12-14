---
title: "Hierarchical Planning with Latent World Models in Franka Kitchen"
subtitle: "An improved two-level planner: one world model imagines an intermediate subgoal, and a second world model selects the action that reaches it, using camera images only."
order: 1
keywords: ["World Model", "Hierarchical Planning", "Model Predictive Control", "Robot Manipulation"]
card_summary: "One world model imagines the next subgoal and another plans the action that reaches it, solving episodes on which a flat planner fails."
card_video: /assets/projects/hierarchical-planning/card_v2.mp4
card_poster: /assets/projects/hierarchical-planning/card_v2_poster.webp
hero_video: /assets/projects/hierarchical-planning/hero.mp4
hero_poster: /assets/projects/hierarchical-planning/hero_poster.webp
hero_caption: "One held-out top-burner episode: same start state, goal image and step budget for every planner. Left to right: the demonstration (its last frame is the goal), a flat planner, the hierarchical planner with HWM's planning objective, and the hierarchical planner with our recipe. Of the three planners, only ours turns the burner knob, at step 19 of 30."
facts:
  - label: "Type"
    value: "Research project"
  - label: "Environment"
    value: "Franka Kitchen (MuJoCo), 7 manipulation tasks"
  - label: "Input"
    value: "Current image + goal image only"
---

## Overview

A world model lets a robot plan by imagining the outcomes of candidate actions. In kitchen tasks, however, the goal image is many contact-rich steps away, and a planner that searches one action at a time toward it receives little guidance.

Hierarchical planning addresses this by inserting imagined subgoals between the current state and the goal. I rebuilt the hierarchical world-model planner of [HWM](https://arxiv.org/abs/2604.03208) on discrete image tokens, improved two of its components, and compared it with a flat planner that shares the same low-level world model, search procedure and step budget.

## Objectives

- **Plan from pixels.** Reach a goal image from the current camera image alone, without simulator state or rewards at decision time.
- **Improve hierarchical planning.** Identify which world-model and planner choices actually raise task success.
- **Test the hierarchy fairly.** Measure its gain over a flat planner with everything else fixed, and locate the remaining failures.

## Architecture & method

{% include project-charts/p1_arch.html %}

- **Two world models on image tokens.** The high-level model predicts the scene 1–7 steps ahead from a learned macro-action; the low-level model predicts the next frame from a single joint action.
- **Nested search, replanned every step.** The cross-entropy method (CEM) on the high level selects the subgoal that brings the scene closest to the goal; CEM on the low level selects the action that best reaches that subgoal. The robot executes one action and replans from the new image.
- **Improvements over HWM.**
  1. *Iterative low-level decoding:* next-frame tokens are predicted in four MaskGIT refinement steps instead of in one shot.
  2. *Variable waypoint gap:* the high-level model is trained on random 1–7-step gaps instead of a fixed gap.
- **Fair comparison.** All planners share the start states, goal images, success rule and step budget (twice the demonstration length).

<figure class="project-media">
  <video autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/projects/hierarchical-planning/imagination_poster.webp' | relative_url }}" aria-label="Current observation, goal, imagined subgoal, imagined next frame and actual next frame while the hierarchical planner solves the top-burner episode">
    <source src="{{ '/assets/projects/hierarchical-planning/imagination.mp4' | relative_url }}" type="video/mp4">
  </video>
  <figcaption>Inside the planner, on the episode shown at the top. Orange panels are decoded from latent tokens: the subgoal imagined by the high-level model and the next frame predicted by the low-level model for the selected action.</figcaption>
</figure>

## Results

<div class="pstats">
  <div class="pstat"><b>54 / 140</b><span>test episodes solved by the full recipe (7 tasks × 20)</span></div>
  <div class="pstat"><b>+10 pp</b><span>over a flat planner with the same low-level model, in a separate paired evaluation (49 vs. 35 of 140 runs, Holm p = 0.002)</span></div>
  <div class="pstat"><b>4× search</b><span>gave the flat planner no gain (20% → 20%)</span></div>
</div>

{% include project-charts/p1_ablation.html %}

Reverting to one-shot decoding or to a fixed 2-step gap costs significantly more episodes than it wins back. HWM's terminal L1 planning cost, by contrast, matches ours on aggregate (23 vs. 23 of 70 runs), so the gains come from the world models rather than from the cost.

{% include project-charts/p1_task_success.html %}

{% include project-charts/p1_frontier.html %}

<figure class="project-media project-media--narrow">
  <video autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/projects/hierarchical-planning/rollouts_poster.webp' | relative_url }}" aria-label="Four successful hierarchical planner rollouts on bottom burner, light switch and top burner episodes">
    <source src="{{ '/assets/projects/hierarchical-planning/rollouts.mp4' | relative_url }}" type="video/mp4">
  </video>
  <figcaption>Four more episodes that the flat planner failed and the hierarchical planner solved (same start state, goal and budget).</figcaption>
</figure>

{% include project-charts/p1_bottleneck.html %}

## Conclusion

- **The hierarchy helps, and two world-model choices drive it.** Iterative low-level decoding and a variable waypoint gap gave the best recipe (54/140); more search did not let the flat planner catch up.
- **Two bottlenecks remain.** Imagined subgoals are harder to reach than real demonstration waypoints (58% vs. 79%), and imagined futures rank actions worse than real future frames (regret 0.47 vs. 0.32).

## Additional experiment: VLA-guided planning

Outside the main study, I fine-tuned SmolVLA, a vision-language-action policy, on Franka Kitchen demonstrations and combined it with the world-model planners in several ways: as extra action proposals inside the search, as the only source of candidates for the world model to choose from, and on its own.

{% include project-charts/p1_vla.html %}

{% include project-charts/p1_vla_table.html %}

<figure class="project-media">
  <img src="{{ '/assets/projects/hierarchical-planning/vla_microwave.webp' | relative_url }}" alt="The same microwave episode with MPPI, MPPI with SmolVLA proposals and SmolVLA alone, at the start, mid-run and final frame" loading="lazy">
  <figcaption>The same microwave episode with three methods. With random samples, MPPI leaves the door closed; with SmolVLA proposals, and with SmolVLA alone, the robot opens it.</figcaption>
</figure>

On these tasks the fine-tuned policy alone is the strongest, and the world model is most useful for ranking the policy's proposals rather than for searching from random samples.
