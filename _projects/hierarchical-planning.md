---
title: "Hierarchical Planning with Latent World Models in Franka Kitchen"
subtitle: "A two-level planner in which one world model imagines an intermediate subgoal and a second world model picks the action that reaches it, all from images and inside a learned latent space."
order: 1
keywords: ["World Model", "Hierarchical Planning", "Model Predictive Control", "Robot Manipulation"]
card_summary: "One world model imagines the next subgoal, another plans the action that reaches it. +10 pp success over a flat planner with the same model."
card_video: /assets/projects/hierarchical-planning/card.mp4
card_poster: /assets/projects/hierarchical-planning/card_poster.webp
hero_video: /assets/projects/hierarchical-planning/hero.mp4
hero_poster: /assets/projects/hierarchical-planning/hero_poster.webp
hero_caption: "Same start state, same goal image and the same low-level world model. The flat planner searches actions directly toward the goal and drifts away; the hierarchical planner moves the kettle to the goal in 10 steps."
facts:
  - label: "Type"
    value: "Research project"
  - label: "Environment"
    value: "Franka Kitchen (MuJoCo), 7 manipulation tasks"
  - label: "Input"
    value: "Current image + goal image only"
---

## Overview

A robot that has learned a **world model** can imagine what will happen before it acts, and plan by searching over imagined futures. This works well for short motions, but in kitchen tasks the goal image is many contact-rich steps away. A planner that searches one action at a time toward that distant goal gets weak guidance and often wanders off.

In this project I built a **hierarchical planner** for this setting. A high-level world model imagines an intermediate *subgoal* a few steps ahead, and a low-level world model chooses the next action that moves the robot toward that subgoal. Both run entirely in a learned latent space, so the planner sees nothing but camera images. I compared it with a flat planner that uses exactly the same low-level model, search procedure and step budget.

## Objectives & Goals

- **Plan from pixels.** Given only the current camera image and a goal image, reach the goal without simulator state or hand-written rewards at decision time.
- **Test the hierarchy fairly.** Measure whether adding a high-level world model improves task success over a flat planner, with everything else held fixed.
- **Find the bottleneck.** Locate where the remaining failures come from: subgoals, prediction errors, or the planning cost.

## What I built

- **Two latent world models.** Images are compressed into compact discrete tokens. The *high-level* world model predicts where the scene will be after a short sequence of motions. The *low-level* world model predicts the next frame for a single robot action.
- **Hierarchical model-predictive control.** At every step, a sampling-based search (CEM) on the high-level model picks the most promising imagined subgoal toward the goal image. A second search on the low-level model picks the action that best reaches that subgoal. The robot executes one action, then everything is replanned from the new image.
- **A controlled evaluation protocol.** Both planners share the same start states, goals, step budget (2× the demonstration length), low-level model and success rule. Results are paired across 70 held-out episodes × 2 planner seeds over 7 tasks.
- **Diagnostic tools.** I decoded imagined subgoals and predictions back to images, measured compute–success trade-offs, and built frozen-subgoal and candidate-ranking tests to separate the sources of error.

## How the planner thinks

The orange panels are not camera images. They are what the world models *imagine*, decoded from latent tokens: the subgoal chosen by the high-level model and the next frame predicted by the low-level model for the selected action.

<figure class="project-media">
  <video autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/projects/hierarchical-planning/imagination_poster.webp' | relative_url }}" aria-label="Current observation, goal, imagined subgoal, imagined next frame and actual next frame while the hierarchical planner solves the kettle task">
    <source src="{{ '/assets/projects/hierarchical-planning/imagination.mp4' | relative_url }}" type="video/mp4">
  </video>
  <figcaption>Kettle task, one frame every three planning steps. The imagined subgoal leads the robot toward the goal pose; the low-level prediction stays close to what actually happens.</figcaption>
</figure>

## Results

<div class="pstats">
  <div class="pstat"><b>35% vs 25%</b><span>success, hierarchical vs flat (49/140 vs 35/140 runs)</span></div>
  <div class="pstat"><b>+10.0 pp</b><span>paired difference, 95% CI [+3.6, +16.4], Holm p = 0.002</span></div>
  <div class="pstat"><b>4× search</b><span>gave the flat planner no gain (20% → 20%)</span></div>
</div>

{% include project-charts/p1_task_success.html %}

The gain comes from the multi-stage tasks where the robot must reach, grasp and move an object: **bottom burner 20% → 55%** and **kettle 40% → 65%**. The easy slide cabinet is solved by both, and the hinge cabinet and microwave stay unsolved by both.

{% include project-charts/p1_frontier.html %}

A natural objection is that the hierarchical planner simply spends more compute per decision. When both planners get the same time budget, though, the flat planner does not improve even with four times more search. The structure of the plan matters more than the amount of search.

<figure class="project-media project-media--narrow">
  <video autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/projects/hierarchical-planning/rollouts_poster.webp' | relative_url }}" aria-label="Four successful hierarchical planner rollouts: kettle, bottom burner, light switch and top burner">
    <source src="{{ '/assets/projects/hierarchical-planning/rollouts.mp4' | relative_url }}" type="video/mp4">
  </video>
  <figcaption>More rollouts of the hierarchical planner on episodes where the flat planner failed (same start state and goal).</figcaption>
</figure>

{% include project-charts/p1_bottleneck.html %}

## Conclusion

- **The hierarchy helps.** It raised success from 25% to 35% with the same low-level world model, and extra search could not close that gap.
- **Two bottlenecks remain.** Imagined subgoals are harder for the low-level planner to reach than real demonstration waypoints (58% vs 79%). Imagined futures also rank candidate actions worse than real future frames (regret 0.47 vs 0.32).
- **A shortcut did not work.** Re-ranking subgoals by how reachable they looked did not raise success (25/70 vs 26/70 runs). Long sequences of several tasks in a row also remained out of reach.
- **Next steps.** The next gains should come from better models rather than planner heuristics: more accurate low-level predictions, reachability-aware subgoals, and planning costs that reflect task progress. This directly motivated my next project on [adaptive tokenizers for latent world models]({{ '/projects/adaptive-tokenizer/' | relative_url }}).

<section class="project-details" markdown="1">

## Details

<dl>
  <dt>Environment & data</dt>
  <dd>Franka Kitchen in MuJoCo with seven single-object tasks: slide cabinet, bottom burner, kettle, top burner, light switch, hinge cabinet and microwave. World models were trained on kitchen demonstration and play data. Each test episode starts from a demonstration's initial state, and the goal is the demonstration's final frame.</dd>
  <dt>Representation</dt>
  <dd>A discrete image tokenizer maps each camera frame to a short sequence of quantized latent tokens. All planning happens on these tokens.</dd>
  <dt>World models</dt>
  <dd>The low-level model is a transformer that predicts next-frame tokens from the current tokens and one robot action, decoded with a few steps of iterative masked prediction. The high-level model predicts tokens several steps ahead from a compact macro-action.</dd>
  <dt>Planner</dt>
  <dd>Two nested cross-entropy-method searches. The high level picks a subgoal in latent space toward the goal; the low level picks the action toward the subgoal. One action is executed and the robot replans every step, within a budget of 2× the demonstration length.</dd>
  <dt>Evaluation</dt>
  <dd>Success means the task object reaches its goal configuration. I used 70 held-out episodes (10 per task) × 2 planner seeds, paired bootstrap confidence intervals and Holm-corrected paired tests.</dd>
</dl>

</section>
