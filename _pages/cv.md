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
        • Built a hierarchical planner on Franka Kitchen, in which a high-level DINO-WM proposes subgoals and a low-level DINO-WM plans actions to reach them. Compared it against flat planning to study how latent world models can effectively plan complex, long-horizon manipulation tasks.
      </div>
      <div class="cv-subtitle">
        • Fine-tuned SmolVLA on the same demonstrations to propose actions for the planner, and compared CEM, MPPI, VLA-guided, and VLA-only planning.
      </div>
    </td>
  </tr>

  <tr>
    <td class="cv-content">
      <div class="cv-title">
        Adaptive Visual Tokenization for Latent World Model Planning
      </div>
      <div class="cv-subtitle">
        • Trained the CompACT tokenizer jointly with a latent world model on Franka Kitchen for planning, then extended the framework to FlexTok, an adaptive tokenizer that allocates a variable number of tokens to each image.
      </div>
      <div class="cv-subtitle">
        • Beyond simply merging the tokenizer and world-model pipelines, designed a new state-probe-based training loss that drives the tokens to encode task-relevant object information, and explored how to focus on the critical regions of each frame at every timestep of a manipulation task while using only as many tokens as needed.
      </div>
    </td>
  </tr>

  <tr>
    <td class="cv-content">
      <div class="cv-title">
        World Model-Based Autonomous Drone Racing with Hierarchical Control
      </div>
      <div class="cv-subtitle">
        • Developed a hierarchical racing system in which a DreamerV3 world-model policy maps gate masks and IMU data to thrust and attitude commands, which a commercial flight controller tracks in angle mode.
      </div>
      <div class="cv-subtitle">
        • Trained the policy with demonstrations and a staged curriculum in a simulator identified from manual flight logs of our self-built quadrotor, completing three consecutive laps of a split-S track in 79.7% of simulated flights.
      </div>
      <div class="cv-link">
        <a href="https://github.com/B-logg/E2E-Autonomous-DroneRacing" target="_blank">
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
        • Analyzed repetitive image-token processing and the encoding bottleneck in Video Question Answering.
      </div>
      <div class="cv-subtitle">
        • Implemented an optimization algorithm to reduce image-token processing overhead and evaluated its effectiveness under various conditions.
      </div>
      <div class="cv-link">
        <a href="https://github.com/B-logg/EfficiencyVLM" target="_blank">
          View Project ↗
        </a>
      </div>
    </td>
  </tr>

  <tr>
    <td class="cv-content">
      <div class="cv-title">
        Forest Carbon Stock Estimation via Reasoning Segmentation Using GLaMM
      </div>
      <div class="cv-subtitle">
        • Designed an architecture for carbon stock estimation that segments vegetation in aerial and drone imagery and generates textual explanations of the segmentation results.
      </div>
      <div class="cv-subtitle">
        • Utilized GLaMM and U-Net, and constructed training data by processing imagery and tree metadata.
      </div>
      <div class="cv-link">
        <a href="https://github.com/B-logg/Forest-Carbon-Stock-Estimation-via-Reasoning-Segmentation-using-GLaMM" target="_blank">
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
        • Developed the computer vision module for a precision landing system.
      </div>
      <div class="cv-subtitle">
        • Designed a staged pipeline for detecting V-Markers at high altitudes and ArUco Markers at low altitudes, and deployed YOLO- and OpenCV-based detection models on a Jetson Orin Nano.
      </div>
      <div class="cv-link">
        <a href="https://github.com/B-logg/V_marker_detection" target="_blank">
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
        • Developed a model that fine-tunes KLUE-BERT on the UnSmile dataset to classify Korean toxic comments into 11 categories.
      </div>
      <div class="cv-subtitle">
        • Compared training configurations and class-wise evaluation metrics, and analyzed prediction results on the unseen Korean HateSpeech dataset.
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
        • Led backend and AI feature development as the team leader of a five-person project.
      </div>
      <div class="cv-subtitle">
        • Designed and implemented course planning, graduation requirement management, lecture search and summarization, and personalized course recommendation features, and built a CI/CD pipeline using AWS and GitHub Actions for deployment.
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
