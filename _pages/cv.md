---
layout: archive
title: ""
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

<style>
.cv-table {
  width: 100%;
  border: none !important;
  border-collapse: collapse;
  background: transparent !important;
  margin-bottom: 2rem;
}

.cv-table tr,
.cv-table th,
.cv-table td {
  border: none !important;
  background: transparent !important;
  color: inherit !important;
  box-shadow: none !important;
}

.cv-table td {
  padding: 0.45rem 0;
  vertical-align: top;
}

.cv-date {
  width: 25%;
  padding-right: 2rem !important;
  white-space: nowrap;
  opacity: 0.65;
}

.cv-content {
  width: 75%;
}

.cv-title {
  font-weight: 600;
  color: inherit !important;
}

.cv-subtitle {
  opacity: 0.7;
  font-size: 0.95em;
  line-height: 1.55;
}

.cv-link {
  margin-top: 0.35rem;
  font-size: 0.9em;
}
</style>

## Education

<table class="cv-table">
  <tr>
    <td class="cv-date">Feb 2022 – Present</td>
    <td class="cv-content">
      <div class="cv-title">B.S. in Artificial Intelligence Engineering</div>
      <div class="cv-subtitle">Inha University, Incheon, South Korea</div>
      <div class="cv-subtitle">GPA: 4.35 / 4.50 · Ranked 1st out of 55 students</div>
    </td>
  </tr>
</table>

## Research Experience

<table class="cv-table">
  <tr>
    <td class="cv-date">Jun 2026 – Oct 2026</td>
    <td class="cv-content">
      <div class="cv-title">Summer Research Fellowship (SURF)</div>
      <div class="cv-subtitle">Computer Vision Lab, POSTECH</div>
      <div class="cv-subtitle">Advised by Prof. Suha Kwak</div>
      <div class="cv-subtitle">
        <strong>Research Topic:</strong> Latent World Models · Efficient AI
      </div>
    </td>
  </tr>

  <tr>
    <td class="cv-date">Dec 2025 – Jun 2026</td>
    <td class="cv-content">
      <div class="cv-title">Research Intern</div>
      <div class="cv-subtitle">NAIS Lab, Inha University</div>
      <div class="cv-subtitle">Advised by Prof. Jaehong Kim</div>
      <div class="cv-subtitle">
        <strong>Research Topic:</strong> Multimodal Learning · Vision-Language Models · Efficient AI
      </div>
    </td>
  </tr>
</table>

## Selected Projects

<table class="cv-table">
  <tr>
    <td class="cv-content">
      <div class="cv-title">
        Hierarchical Planning with Latent World Models for Long-Horizon Manipulation
      </div>
      <div class="cv-subtitle">
        • Applied hierarchical planning in the Franka Kitchen environment and improved the method for complex, long-horizon manipulation tasks.
      </div>
      <div class="cv-subtitle">
        • Keywords: World Model, Hierarchical Planning, VLA-Guided, Franka Manipulation
      </div>
      <div class="cv-link">
        <a href="{{ '/projects/hierarchical-planning/' | relative_url }}">
          View Project ↗
        </a>
      </div>
    </td>
  </tr>

  <tr>
    <td class="cv-content">
      <div class="cv-title">
        Adaptive Visual Tokenization for Latent World Model Planning
      </div>
      <div class="cv-subtitle">
        • Applied the CompACT tokenizer (8, 64, and 256 tokens) and adaptive tokenizers such as FlexTok to a world model in the Franka Kitchen environment, and improved them into a planning-aware tokenizer and world model.
      </div>
      <div class="cv-subtitle">
        • Keywords: World Model, Adaptive Tokenization, Efficient Planning, Franka Manipulation
      </div>
      <div class="cv-link">
        <a href="{{ '/projects/adaptive-tokenizer/' | relative_url }}">
          View Project ↗
        </a>
      </div>
    </td>
  </tr>

  <tr>
    <td class="cv-content">
      <div class="cv-title">
        World Model-Based End-to-End Autonomous Drone Racing
      </div>
      <div class="cv-subtitle">
        • Developed an autonomous drone racing system in which a DreamerV3 world-model policy maps gate masks and IMU data to thrust and attitude commands that a commercial flight controller tracks, handling perception, planning, and control with a single end-to-end policy rather than separate modules.
      </div>
      <div class="cv-subtitle">
        • Keywords: World Model, End-to-End Control, Autonomous Drone Racing, Sim2Real, ROS2 pipeline
      </div>
      <div class="cv-link">
        <a href="{{ '/projects/drone-racing/' | relative_url }}">
          View Project ↗
        </a>
      </div>
    </td>
  </tr>

  <tr>
    <td class="cv-content">
      <div class="cv-title">
        Optimizing VLM Encoding for Efficient Video Question Answering
      </div>
      <div class="cv-subtitle">
        • Analyzed redundant image-token processing and stage-wise inference bottlenecks in Video Question Answering across multiple VLM architectures, implemented an optimization algorithm that reduces image-token processing overhead, and validated it under diverse settings.
      </div>
      <div class="cv-subtitle">
        • Keywords: Vision-language Models, Efficient Inference, Feature Caching, Token Pruning, Video Question Answering
      </div>
      <div class="cv-link">
        <a href="{{ '/projects/vlm-encoding/' | relative_url }}">
          View Project ↗
        </a>
      </div>
    </td>
  </tr>

  <tr>
    <td class="cv-content">
      <div class="cv-title">
        Deep Learning-based Forest Carbon Stock Estimation
      </div>
      <div class="cv-subtitle">
        • Designed and validated an architecture that performs tree-species segmentation and stand-level carbon stock estimation from aerial and drone imagery, and designed a model that explains the results in natural language.
      </div>
      <div class="cv-subtitle">
        • Keywords: Reasoning Segmentation, U-Net, Large Multimodal Model, LoRA Fine-tuning, Quantization
      </div>
      <div class="cv-link">
        <a href="{{ '/projects/forest-carbon/' | relative_url }}">
          View Project ↗
        </a>
      </div>
    </td>
  </tr>

  <tr>
    <td class="cv-content">
      <div class="cv-title">
        Object Detection and Tracking for Precision Landing Guidance of Robotic Aircraft
      </div>
      <div class="cv-subtitle">
        • Designed a staged detection pipeline for the precision landing system of a VTOL aircraft that detects V-Markers at high altitudes and ArUco markers at low altitudes, and deployed YOLO- and OpenCV-based detection models on a Jetson Orin Nano.
      </div>
      <div class="cv-subtitle">
        • Keywords: Object detection, YOLO11, OpenCV, TensorRT, Edge AI
      </div>
      <div class="cv-link">
        <a href="{{ '/projects/vmarker-landing/' | relative_url }}">
          View Project ↗
        </a>
      </div>
    </td>
  </tr>

  <tr>
    <td class="cv-content">
      <div class="cv-title">
        Toxic Comment Detection and Multi-Category Classification
      </div>
      <div class="cv-subtitle">
        • Fine-tuned KLUE-BERT on the UnSmile dataset to develop a model that classifies Korean toxic comments into 11 categories, and evaluated its performance on the unseen Korean HateSpeech dataset.
      </div>
      <div class="cv-subtitle">
        • Keywords: BERT, Multi-label Classification, Fine-tuning
      </div>
      <div class="cv-link">
        <a href="https://github.com/B-logg/Malicious_Comment_Classification" target="_blank">
          View Project ↗
        </a>
      </div>
    </td>
  </tr>

  <tr>
    <td class="cv-content">
      <div class="cv-title">
        Academic Planning and Personalized Course Recommendation Platform
      </div>
      <div class="cv-subtitle">
        • Designed and implemented course planning, graduation requirement management, course search and summarization, and personalized course recommendation features, and built a CI/CD pipeline for deployment using AWS and GitHub Actions.
      </div>
      <div class="cv-subtitle">
        • Keywords: Backend, CI/CD, MySQL, Docker, AWS, Recommendation
      </div>
      <div class="cv-link">
        <a href="https://github.com/B-logg/timeZ" target="_blank">
          View Project ↗
        </a>
      </div>
    </td>
  </tr>
</table>

## Activities

<table class="cv-table">
  <tr>
    <td class="cv-date">Sep 2026 – Present</td>
    <td class="cv-content">
      <div class="cv-title">SINSA</div>
      <div class="cv-subtitle">• Inha University Artificial Intelligence Society</div>
      <div class="cv-subtitle">• Stanford CS231n (Deep Learning for Computer Vision) Study Group</div>
      <div class="cv-subtitle">• MIT S184 (Flow Matching and Diffusion Models) Study Group</div>
    </td>
  </tr>

  <tr>
    <td class="cv-date">Jan 2026 – Present</td>
    <td class="cv-content">
      <div class="cv-title">IN-AIR</div>
      <div class="cv-subtitle">• Inha University Unmanned Aerial Vehicle (UAV) Research Club</div>
      <div class="cv-subtitle">• Precision Landing Guidance for Robotic Aircraft</div>
      <div class="cv-subtitle">• Autonomous Drone Racing</div>
    </td>
  </tr>

  <tr>
    <td class="cv-date">Jan 2025 – Dec 2025</td>
    <td class="cv-content">
      <div class="cv-title">멋쟁이 사자처럼</div>
      <div class="cv-subtitle">• 멋사대학, 연합동아리</div>
      <div class="cv-subtitle">• Service Development</div>
      <div class="cv-subtitle">• Backend Development</div>
    </td>
  </tr>

  <tr>
    <td class="cv-date">Mar 2022 – Dec 2022</td>
    <td class="cv-content">
      <div class="cv-title">INCOM</div>
      <div class="cv-subtitle">• Inha University Computer Science Club</div>
      <div class="cv-subtitle">• Coding Study</div>
    </td>
  </tr>
</table>

## Skills

<table class="cv-table">
  <tr>
    <td class="cv-date">Languages</td>
    <td class="cv-content">Python, C++</td>
  </tr>

  <tr>
    <td class="cv-date">Machine Learning</td>
    <td class="cv-content">PyTorch, scikit-learn, OpenCV</td>
  </tr>

  <tr>
    <td class="cv-date">Data & Tools</td>
    <td class="cv-content">NumPy, Pandas, Git, Docker, Linux, MySQL</td>
  </tr>
</table>

## Awards

<table class="cv-table">
  <tr>
    <td class="cv-date">Aug 2026</td>
    <td class="cv-content">Academic Excellence Award, Inha University</td>
  </tr>

  <tr>
    <td class="cv-date">Feb 2026</td>
    <td class="cv-content">Academic Excellence Award, Inha University</td>
  </tr>

  <tr>
    <td class="cv-date">Aug 2025</td>
    <td class="cv-content">Academic Excellence Award, Inha University</td>
  </tr>

  <tr>
    <td class="cv-date">Aug 2023</td>
    <td class="cv-content">Academic Excellence Award, Inha University</td>
  </tr>

  <tr>
    <td class="cv-date">Aug 2022</td>
    <td class="cv-content">Academic Excellence Award, Inha University</td>
  </tr>
</table>

## Certifications

<table class="cv-table">
  <tr>
    <td class="cv-date">Apr 2023</td>
    <td class="cv-content">정보처리기능사</td>
  </tr>
</table>
