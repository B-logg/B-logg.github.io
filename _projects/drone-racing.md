---
title: "World Model-Based End-to-End Autonomous Drone Racing"
subtitle: "A single world-model policy flies a self-built racing quadrotor through gates from a gate mask and IMU readings, sending thrust and attitude commands to a commercial flight controller, after training only in a simulator built from our own flight logs."
order: 3
keywords: ["World Model", "End-to-End Control", "Sim-to-Real", "Drone Racing"]
card_summary: "One world-model policy replaces perception, planning and control: it flies a self-built quadrotor through racing gates from a gate mask and IMU, on top of a commercial flight controller."
card_video: /assets/projects/drone-racing/card.mp4?v=2
card_poster: /assets/projects/drone-racing/card_poster.webp?v=2
hero_video: /assets/projects/drone-racing/hero.mp4?v=2
hero_poster: /assets/projects/drone-racing/hero_poster.webp?v=2
hero_caption: "The same policy in simulation (three laps) and on our quadrotor: autonomous take-off and passage through the first gate."
facts:
  - label: "Type"
    value: "Team capstone project (3 members)"
  - label: "Platform"
    value: "Self-built quadrotor, Jetson Orin Nano, Betaflight FC"
  - label: "Input"
    value: "Gate mask, IMU and FC attitude (no position)"
  - label: "GitHub"
    value: "github.com/B-logg/E2E-Autonomous-DroneRacing"
    url: "https://github.com/B-logg/E2E-Autonomous-DroneRacing"
---

## Overview

Autonomous drone racing asks a quadrotor to fly through a sequence of gates at several meters per second using only onboard sensing. Champion systems such as [Swift](https://www.nature.com/articles/s41586-023-06419-4) split the problem into perception, state estimation, planning and control modules that are designed and tuned separately. Recent end-to-end world-model policies remove these modules, but they either command the motors directly, which needs an identified propulsion model and motor-RPM sensing ([SkyDreamer](https://arxiv.org/abs/2510.14783)), or learn from photorealistic renders (Dream to Fly).

Our team built a racing quadrotor, an indoor split-S track and a pipeline in which **one world-model policy** maps a gate mask and IMU readings to collective thrust and attitude commands (CTBA), while a **commercial Betaflight flight controller** keeps the attitude stable. I designed this policy–controller interface, built the simulator from our own flight logs and trained the policy with demonstrations and a four-stage curriculum; my teammates built the onboard ROS 2 software, the GateNet gate detector and the track. The policy was evaluated on 600 randomized simulated flights and then deployed on the real drone without modification.

## Objectives

- **One policy from camera to commands.** Replace perception, state estimation, planning and control with a single world-model policy that sees only a gate mask and IMU readings.
- **A simulator matched to our drone.** Reproduce our flight controller, thrust, delays, camera and airframe from flight logs and measurements, without a motor test stand or motion capture.
- **Deployment without modification.** Give the simulator and the real drone the same inputs and outputs, so that the trained policy runs onboard unchanged.

## Architecture & method

{% include project-charts/p3_arch.html %}

- **Gate masks instead of images.** GateNet, trained on gate footage we recorded and labeled, turns each onboard camera frame into a binary gate mask. In simulation the same mask is rendered from the camera pose, so no photorealistic renderer is needed.
- **World-model policy.** An Informed DreamerV3 agent encodes the mask, the IMU, the flight controller's attitude estimate and the next-gate information into a latent state. During training only, decoders reconstruct the true position, velocity and delays from that state, so in flight the latent state serves as the state estimator.
- **CTBA on a commercial flight controller.** The policy sends collective thrust, roll and pitch angles and yaw rate at 100 Hz; Betaflight's angle mode closes the attitude and rate loops, so the policy needs no motor model.
- **Simulator built from flight logs.** Betaflight's attitude estimator, attitude response and thrust were identified from logs of manual flights; mass, camera pose and onboard latencies were measured. Physics, delays and disturbances are randomized in every episode, and training adds demonstrations and a four-stage curriculum.
- **Differences from prior racing systems.** Ours is the only one of the five that runs a single policy from camera to commands on a commercial flight controller without a photorealistic renderer (table below).

<div class="ptable-wrap">
<table class="ptable">
  <thead><tr><th>System</th><th>Approach</th><th>Single policy</th><th>Commercial FC</th><th>No photoreal renderer</th></tr></thead>
  <tbody>
    <tr><td>Swift (Nature 2023)</td><td>Modular</td><td>✗ separate estimator</td><td>✓</td><td>✓</td></tr>
    <tr><td>MonoRace (Sci. Robotics 2026)</td><td>Modular</td><td>✗ separate estimator</td><td>✗ direct motors</td><td>✓</td></tr>
    <tr><td>Dream to Fly (ICRA 2026)</td><td>End-to-end</td><td>✓</td><td>✓</td><td>✗ photoreal renders</td></tr>
    <tr><td>SkyDreamer (arXiv 2025)</td><td>End-to-end</td><td>✓</td><td>✗ motors + RPM sensing</td><td>✓</td></tr>
    <tr class="is-ours"><td>Ours</td><td>End-to-end</td><td>✓</td><td>✓</td><td>✓</td></tr>
  </tbody>
</table>
</div>

<figure class="project-media">
  <img src="{{ '/assets/projects/drone-racing/platform.webp' | relative_url }}" alt="The self-built quadrotor with its camera, Jetson Orin Nano, Betaflight flight controller, battery and motors labeled, and the indoor track with four red gates and the flight order G1, G2, G3, G4" loading="lazy">
  <figcaption>Our quadrotor and track. The 0.95 kg airframe has a thrust-to-weight ratio of about 5.5, a camera tilted 30° up, a Jetson Orin Nano and a Betaflight flight controller. The track has four gates with 1.2 m openings, including a stacked split-S (G2–G3), in an 8 × 11 × 3.5 m indoor arena.</figcaption>
</figure>

<figure class="project-media">
  <img src="{{ '/assets/projects/drone-racing/mask_match.webp' | relative_url }}" alt="Onboard camera frame of gate G1, GateNet's mask, the mask at the policy's input resolution, the simulator's render at the same pose, and their overlay" loading="lazy">
  <figcaption>The real input matches the simulated one. Before take-off on the real track, the onboard camera frame is turned into a GateNet mask and resized to the policy's input; the simulator renders the same gate from the same (fitted) camera pose. 94% of the real mask's pixels lie within one pixel of the render.</figcaption>
</figure>

<figure class="project-media project-media--narrow">
  <img src="{{ '/assets/projects/drone-racing/replay.webp' | relative_url }}" alt="Roll and pitch over eight seconds of a manual flight: the flight log, the simulator replaying the same commands, and the commands themselves" loading="lazy">
  <figcaption>The simulated flight controller responds like the real one. The stick commands of a manual flight (gray) are replayed through the simulator: its roll and pitch (orange, dashed) overlap the logged attitude (black), R² = 0.997 on both axes.</figcaption>
</figure>

<figure class="project-media">
  <video autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/projects/drone-racing/wm_poster.webp' | relative_url }}" aria-label="The gate mask the policy receives and, in a 3D view of the track, the true position of the drone against the position decoded from the world model's latent state">
    <source src="{{ '/assets/projects/drone-racing/wm.mp4' | relative_url }}" type="video/mp4">
  </video>
  <figcaption>Inside the policy, during the three-lap flight shown at the top. <b>Left:</b> the gate mask it receives. <b>Right:</b> the true position (black) and the position decoded from the world model's latent state (blue, dashed); position and velocity are never inputs. Over 16 simulated flights the median position error is 16 cm.</figcaption>
</figure>

## Results

<div class="pstats">
  <div class="pstat"><b>79.7%</b><span>three consecutive laps (12 gates) in 600 randomized simulated flights, from a floor take-off</span></div>
  <div class="pstat"><b>91.7%</b><span>first lap completed, in the same 600 flights</span></div>
  <div class="pstat"><b>6.0 m/s</b><span>peak speed of the three-lap flight at the top (13.9 s)</span></div>
</div>

A gate counts only if the whole airframe passes inside its opening, and every flight randomizes the physics, delays and disturbances.

{% include project-charts/p3_curriculum.html %}

### Real flight

<figure class="project-media">
  <video autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/projects/drone-racing/hero_poster.webp?v=2' | relative_url }}" aria-label="The final policy flying three laps in simulation, next to the second real flight of the same policy seen from an external camera and from the drone's own camera with the GateNet mask">
    <source src="{{ '/assets/projects/drone-racing/hero.mp4?v=2' | relative_url }}" type="video/mp4">
  </video>
  <figcaption>The same policy in simulation and on the real quadrotor (the video at the top). <b>Left:</b> in simulation it completes three laps, 12 gates, in 13.9 s. <b>Middle and right:</b> the second real flight, at half speed, from an external camera and from the drone's own camera with the GateNet mask. Placed on the floor about 2 m in front of G1, the drone took off by itself and flew through G1 from the gate mask and IMU alone, with GateNet and the policy running on the Jetson Orin Nano. It touched the gate's top bar 0.82 s after lift-off, and the flight was ended.</figcaption>
</figure>

## Conclusion

- **One end-to-end policy can race on top of a commercial flight controller.** Without position input, a motor model or photorealistic rendering, it completed three laps in 79.7% of 600 randomized simulated flights under a strict airframe-in-gate rule.
- **It runs on the real drone unchanged, but has not yet flown a full lap there.** In the second real flight it took off and passed the first gate from onboard sensing alone, but touched the gate's top bar.
- <span style="display:inline-block;margin-right:6px;padding:1px 8px;border:1px solid var(--pj-chip-border);border-radius:999px;background:var(--pj-chip-bg);color:var(--pj-muted);font-size:0.7rem;font-weight:600;line-height:1.5;vertical-align:1px">Ongoing</span>**Three-lap real flight.** Completing three consecutive autonomous laps on the real track, to confirm the simulated performance on hardware.

<section class="project-details" markdown="1">

## Details

<dl>
  <dt>Hardware</dt>
  <dd>Self-built 5-inch quadrotor, 0.95 kg with a 6S battery, thrust-to-weight ratio about 5.5. Pi Camera v2 tilted 30° up, Jetson Orin Nano, SpeedyBee F405 flight controller running Betaflight 4.4 in angle mode, commanded over MSP.</dd>
  <dt>Policy</dt>
  <dd>Informed DreamerV3, built by patching the open-source DreamerV3. Inputs: gate mask, IMU, the flight controller's attitude estimate and next-gate information; output: CTBA at 100 Hz. Trained for 16M simulator steps, about 4 days on one RTX A5000 GPU with parallel simulation.</dd>
  <dt>Simulator</dt>
  <dd>Written in JAX. Betaflight's attitude estimator, angle and rate loops and thrust response identified from manual flight logs; airframe, camera and onboard latencies measured on our drone; physics, delays and disturbances randomized per episode.</dd>
  <dt>Onboard</dt>
  <dd>ROS 2 on the Jetson (eight packages, from camera input to the flight-controller link), with GateNet and the policy running in real time. A transmitter switch hands control to the policy and back to the pilot.</dd>
  <dt>Code and paper</dt>
  <dd><a href="https://github.com/B-logg/E2E-Autonomous-DroneRacing">github.com/B-logg/E2E-Autonomous-DroneRacing</a>. A paper on this work was submitted to KRoC 2027 (Korea Robotics Society Annual Conference).</dd>
</dl>

</section>
