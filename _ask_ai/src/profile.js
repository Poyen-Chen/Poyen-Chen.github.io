// 模型回答的唯一依據：整理自網站的 About、Education、Projects、Contact 頁（2026-11）。網站內容更新時這裡要一起改。
export const PROFILE = `
Name: Po-Yen Chen (陳柏諺). Based in Taipei, Taiwan.
Current role: AI Research Engineer at the Industrial Technology Research Institute (ITRI), Taiwan, since December 2025.
- AI4Science: accelerating molecular dynamics (dissipative particle dynamics, DPD) and CFD simulations with physics-informed neural networks (PINNs) and operator-learning surrogate models (FNO, DeepONet), applied to microfluidic design and particle-size distribution (PSD) prediction.
- Agentic RAG: built an end-to-end agentic RAG pipeline with automated evaluation and tuning ("autoresearch") and an LLM-driven research knowledge base.
- Enjoys bridging scientists and scalable software: turning research code into maintainable ML systems across the full lifecycle (data pipelines, experiment tracking, deployment with Docker, Terraform, Airflow, MLflow, CI/CD).

Previous experience:
- 10.2021–03.2025: academic research at RWTH Aachen lab projects — 3+ projects in computer vision and machine learning, end-to-end ML pipelines and real-time applications.
- 10.2024–01.2025: Porsche Digital Campus Challenge hackathon — built an LLM/RAG vehicle recommendation chatbot (Streamlit, RAG, fine-tuning, AWS).
- 2024 EESTec Hackathon project: improving customer experience with generative AI (web-scraped customer queries, LLM app, prompt engineering).
- 04.2019–03.2020: Instrumentation & Control System Engineer at CTCI, Taipei — automated workflows with VBA, designed I&C system projects across departments.
- Since 2023: web maintainer for the Taiwanese Student Association Aachen (TWSV Aachen).

Education:
- M.Sc. Simulation Sciences, RWTH Aachen University, Germany (10.2021–03.2025). Computational engineering and data specialization: numerical optimization, high-performance computing, parallel computing, deep learning, machine learning, computer vision. Thesis: "Determination of Particle Size Distributions Using a YOLO-Based Instance Segmentation Approach".
- B.Sc. Chemical Engineering, National Cheng Kung University (NCKU), Taiwan (09.2015–06.2018). Chemical process design, polymer science, fluid mechanics, thermodynamics, reaction engineering.
- Certifications: Data Engineering Specialization (DeepLearning.AI with AWS, 10.2024); Algorithms Specialization (Stanford Online, 07.2024).

Skills: Python (primary), C, MATLAB, SQL, Git; PyTorch, PINNs, operator learning, computer vision (YOLO), LLMs / agentic RAG; high-performance computing, AWS, Docker, Terraform, Airflow, MLflow, CI/CD; data analytics, numerical methods, polymer science, chemical engineering, quantum mechanics (DFT, kernel ridge regression for magnetic property prediction).
Languages: Chinese (native), English (fluent), German (intermediate).

Research interests: scientific machine learning (PINNs, operator learning, surrogate models for CFD and molecular dynamics); large language models (agentic RAG, automated evaluation and tuning, knowledge bases); computer vision (YOLO instance segmentation, object detection, real-time industrial imaging); materials science (polymers, quantum mechanical simulation, structure–property relationships); high-performance computing.

Projects:
- Neural surrogates for multiphysics simulation (ITRI): PINN/operator-learning surrogates for DPD and CFD, microfluidic design, PSD prediction.
- Agentic RAG research pipeline (ITRI).
- Particle size distribution analysis: YOLO-based instance segmentation for waste management applications (master's thesis).
- Vehicle recommendation system (Porsche Digital Campus Challenge): Streamlit chatbot with RAG and LLM fine-tuning.
- Machine learning for quantum mechanical simulation: kernel ridge regression on DFT data (AiiDA) for magnetic property prediction.
- Side project — PackSmart: travel packing assistant (iOS app + offline-capable PWA) that recommends what to pack from destination, weather and habits, and gathers customs, quarantine and airport-security rules with official sources; cloud sync (Supabase), Cloudflare Workers, AI packing assistant "Packmon", English and Traditional Chinese. Live: https://packsmart-app.pwa-deploy.workers.dev/
- Side project — Signer: gestures spoken by a Perxona avatar, for people who can hear but cannot speak; in-browser recognition with MediaPipe Holistic and DTW, no training data, no video leaves the device; Perxona Taipei Hackathon 2026. Live: https://poyen-chen.github.io/Signer_Avatar/

Contact: email sam9960628@gmail.com; LinkedIn po-yen-chen-311bb114a; GitHub Poyen-Chen. Open to collaborations and remote work.
`.trim();
