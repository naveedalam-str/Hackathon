<!--
Sync Impact Report:
Version change: 1.0.0 → 1.1.0
Modified principles: [PRINCIPLE_1_NAME] → Technical Accuracy & Documentation, [PRINCIPLE_2_NAME] → Spec-Driven Development, [PRINCIPLE_3_NAME] → Educational Clarity, [PRINCIPLE_4_NAME] → Production RAG Implementation, [PRINCIPLE_5_NAME] → ROS 2 Integration Standards, [PRINCIPLE_6_NAME] → Docusaurus Deployment
Added sections: Content Standards, Development Workflow
Removed sections: None
Templates requiring updates: ✅ .specify/templates/plan-template.md, ✅ .specify/templates/spec-template.md, ✅ .specify/templates/tasks-template.md
Follow-up TODOs: None
-->

# Physical AI & Humanoid Robotics Textbook Constitution

## Core Principles

### I. Technical Accuracy & Documentation
All content must maintain the highest technical accuracy across ROS 2, Gazebo, Unity, NVIDIA Isaac, and VLA systems. All explanations and definitions must reflect official tooling documentation to ensure consistency with actual system behavior and APIs.

### II. Spec-Driven Authorship
All development follows spec-driven authorship via Claude Code + Spec-Kit Plus. Every chapter, lesson, and feature must be fully specified before implementation. This ensures comprehensive planning and traceability throughout the development process.

### III. Educational Clarity (NON-NEGOTIABLE)
All content must maintain clear, consistent educational writing appropriate for grades 9-12. Complex robotics concepts must be broken down into digestible explanations with practical examples, diagrams, and exercises that reinforce learning objectives.

### IV. Production-Ready RAG Implementation
The integrated chatbot must use production-ready RAG implementation with FastAPI, Qdrant, and OpenAI agent SDK. The RAG system must support full-book retrieval with "answer from selected text only" functionality and store logs in Neon for observability.

### V. ROS 2 Integration Standards
All robotics content must be aligned with ROS 2 Humble and Isaac/NAV2 APIs. All examples must be runnable in ROS 2 or simulation environments (Gazebo, Unity, Isaac) to ensure practical applicability and verification of concepts.

### VI. Docusaurus Deployment Compatibility
The textbook must maintain Docusaurus v3-compatible structure and be deployable to GitHub Pages. All content organization, navigation, and styling must follow Docusaurus best practices for optimal user experience and maintainability.

## Content Standards

### Structure Requirements
- 12 chapters × 4 lessons (48 lessons total), each with definitions, examples, diagrams, exercises, and a quiz
- Unified terminology across all chapters to maintain consistency
- All sections must remain concise, consistent, and technically traceable
- Python 3.10+ code examples with clean, modular architecture and proper documentation

### Quality Assurance
- All examples must be runnable in ROS 2 or simulation environments
- All explanations must reflect official tooling documentation
- All content must be technically traceable to actual system behavior
- Capstone "Autonomous Humanoid" project must be coherent and executable

## Development Workflow

### Implementation Guidelines
- All changes must follow the smallest viable diff principle - no unrelated edits
- Prefer the smallest viable change; do not refactor unrelated code
- Cite existing code with code references when modifying
- Maintain explicit error paths and constraints in all implementations

### Testing & Validation
- All code examples must be tested in actual ROS 2 environments
- Chatbot retrieval accuracy must be validated against book content
- Book build process must complete cleanly with no broken links
- Robotics modules must match verified APIs and real system behavior

## Governance

This constitution governs all development activities for the Physical AI & Humanoid Robotics textbook project. All contributors must adhere to these principles, and any deviations require explicit approval through the project's governance process. All pull requests and reviews must verify compliance with these principles before merging.

The constitution may be amended through a documented process that includes impact assessment, team review, and approval by project maintainers. Versioning follows semantic versioning principles: MAJOR for principle removals, MINOR for new principles, PATCH for clarifications.

**Version**: 1.1.0 | **Ratified**: 2025-01-01 | **Last Amended**: 2025-12-28
