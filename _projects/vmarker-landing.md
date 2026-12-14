---
title: "Object Detection and Tracking for Precision Landing Guidance of Robotic Aircraft"
subtitle: "Onboard landing-marker detection software for a VTOL drone: YOLO11 detectors quantized with TensorRT and profiled on a Jetson."
order: 6
keywords: ["Object Detection", "YOLO11", "TensorRT", "Edge AI"]
card_summary: "An onboard landing-marker detector for a VTOL drone, with YOLO11 models quantized with TensorRT and profiled on a Jetson."
card_video: /assets/projects/vmarker-landing/card.mp4
card_poster: /assets/projects/vmarker-landing/card_poster.webp
hero_video: /assets/projects/vmarker-landing/hero.mp4
hero_poster: /assets/projects/vmarker-landing/hero_poster.webp
hero_caption: "Flight footage with YOLO11n and YOLO11s detections of the landing markers."
facts:
  - label: "Type"
    value: "Team project (VTOL precision landing)"
  - label: "Hardware"
    value: "NVIDIA Jetson Orin Nano (JetPack 6)"
  - label: "GitHub"
    value: "github.com/B-logg/V_marker_detection"
    url: "https://github.com/B-logg/V_marker_detection"
---

## Overview

To land precisely, the VTOL drone has to find its landing markers (V-marker, landing basket, red-cross marker) in its own camera images, on its onboard computer. I developed this detector: starting from YOLO11n and YOLO11s trained on our marker dataset, I checked that they run in real time, set up the Jetson Orin Nano, converted each model to ONNX and to FP16 and INT8 TensorRT engines, and measured accuracy, latency and power on the board.

{% include project-charts/p6_flow.html %}

## Results

{% include project-charts/p6_latency.html %}

<div class="pstats">
  <div class="pstat"><b>34.3 FPS</b><span>end to end on the Jetson with FP16 YOLO11n, 1.35× the PyTorch model</span></div>
  <div class="pstat"><b>0.993</b><span>mAP50 kept after FP16 conversion (PyTorch: 0.995)</span></div>
  <div class="pstat"><b>−28%</b><span>board power, 9.2 → 6.6 W (FP16 vs. PyTorch, YOLO11n)</span></div>
</div>

**FP16 YOLO11n** is the deployable choice: it keeps the original accuracy while running faster and drawing less power. In flight footage, markers mistaken for the landing basket and detections lost in wind remain to be fixed.

A separate ArUco-marker pipeline (camera calibration and live marker pose) was also part of the landing system, developed mainly by teammates ([aruco-marker-team](https://github.com/B-logg/aruco-marker-team)).
