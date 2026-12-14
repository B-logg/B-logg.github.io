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

To land precisely, the VTOL drone has to find its landing markers (V-marker, landing basket, red-cross marker) in its own camera images, on its onboard computer. I developed this detector: starting from YOLO11n and YOLO11s trained on our marker dataset, I converted each to ONNX and to FP16 and INT8 TensorRT engines and measured accuracy, latency and resource use on a Jetson Orin Nano.

## Results

<div class="ptable-wrap">
<table class="ptable">
  <thead><tr><th>Model</th><th>Precision</th><th>mAP50</th><th>Inference</th><th>End-to-end FPS</th></tr></thead>
  <tbody>
    <tr><td>YOLO11n</td><td>PyTorch</td><td>0.995</td><td>34.4 ms</td><td>25.4</td></tr>
    <tr class="is-ours"><td>YOLO11n</td><td>FP16 TensorRT</td><td>0.993</td><td>20.4 ms</td><td>34.3</td></tr>
    <tr><td>YOLO11n</td><td>INT8 TensorRT</td><td>0.000</td><td>16.6 ms</td><td>39.5</td></tr>
    <tr><td>YOLO11s</td><td>PyTorch</td><td>0.995</td><td>33.1 ms</td><td>26.3</td></tr>
    <tr><td>YOLO11s</td><td>FP16 TensorRT</td><td>0.994</td><td>28.1 ms</td><td>25.4</td></tr>
    <tr><td>YOLO11s</td><td>INT8 TensorRT</td><td>0.227</td><td>21.7 ms</td><td>30.3</td></tr>
  </tbody>
</table>
</div>

Jetson Orin Nano, 640 × 640 input, 100 frames per model; end-to-end includes image decoding, inference and drawing the boxes. **FP16 YOLO11n** keeps the accuracy of the original model while running 1.35× faster end to end. The INT8 engines were faster still but lost their accuracy in this build, so they were not used.

A separate ArUco-marker pipeline (camera calibration and live marker pose) was also part of the landing system, developed mainly by a teammate ([aruco-marker-team](https://github.com/B-logg/aruco-marker-team)).
