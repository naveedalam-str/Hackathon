---
id: 001
title: Update Constitution
stage: constitution
date: 2025-12-28
surface: agent
model: Claude Sonnet 4.5
feature: none
branch: master
user: Claude Code
command: sp.constitution
labels: [constitution, textbook, robotics]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
 - .specify/templates/plan-template.md
 - .specify/templates/spec-template.md
 - .specify/templates/tasks-template.md
tests:
 - null
---

## Prompt

```text
Project: Physical AI & Humanoid Robotics — AI-Native Textbook (Docusaurus) + Integrated RAG Chatbot. Core Principles: - High technical accuracy across ROS 2, Gazebo, Unity, NVIDIA Isaac, VLA systems. - Spec-driven authorship via Claude Code + Spec-Kit Plus. - Clear, consistent educational writing (grade 9–12). - explanations, defination must reflect official tooling documentation. - Production-ready RAG implementation using FastAPI, Qdrant, and Openai agent Sdk. Key Standards: - 12 chapters × 4 lessons (48 lessons total), each with definitions, examples, diagrams, exercises, and a quiz. - Robotics content aligned with ROS 2 Humble + Isaac/NAV2 APIs. - RAG chatbot must support full-book retrieval and "answer from selected text only." - Docusaurus v3-compatible structure, deployable to GitHub Pages. - Python 3.10+ code, clean modular architecture, documented. Constraints: - Unified terminology across all chapters. - All examples runnable in ROS 2 or simulation environments. - Chatbot UI embedded directly into Docusaurus. - All sections must remain concise, consistent, and technically traceable. Success Criteria: - Book builds cleanly with no broken links. - Chatbot retrieves accurately, stores logs in Neon, and answers only from book data. - Robotics modules match verified APIs and real system behavior. - Capstone "Autonomous Humanoid" project is coherent and executable.
```

## Response snapshot

Updated the project constitution for the Physical AI & Humanoid Robotics textbook project to reflect the specific requirements and principles. The constitution now includes:

Core Principles:
1. Technical Accuracy & Documentation
2. Spec-Driven Authorship
3. Educational Clarity (NON-NEGOTIABLE)
4. Production-Ready RAG Implementation
5. ROS 2 Integration Standards
6. Docusaurus Deployment Compatibility

Also added Content Standards and Development Workflow sections, and updated dependent templates (plan, spec, tasks) to align with the new constitution principles.

## Outcome

- ✅ Impact: Updated constitution to align with Physical AI & Humanoid Robotics textbook project requirements
- 🧪 Tests: N/A (documentation update)
- 📁 Files: Updated constitution.md and 3 template files to maintain consistency
- 🔁 Next prompts: Next steps would involve creating feature specifications based on the new constitution
- 🧠 Reflection: The constitution now properly reflects the project's specific requirements for technical accuracy, educational clarity, and production-ready implementations

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Begin creating feature specifications based on the new constitution