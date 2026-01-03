# Data Model: ROS 2 Textbook Module 1 - The Robotic Nervous System

## Entity Definitions

### Lesson Content Entity
- **Name**: LessonContent
- **Description**: Represents a single lesson within the ROS 2 textbook module
- **Fields**:
  - id: String (unique identifier in format "module-chapter-lesson")
  - title: String (lesson title)
  - objectives: Array of String (learning objectives for the lesson)
  - content: String (main content body in Markdown format)
  - examples: Array of String (humanoid robot examples relevant to the lesson)
  - exercises: Array of String (practice exercises for students)
  - quiz: Array of Object (quiz questions with answers)
  - prerequisites: Array of String (knowledge required before this lesson)
  - dependencies: Array of String (other lessons this lesson depends on)

### Chapter Entity
- **Name**: Chapter
- **Description**: Represents a chapter containing 4 lessons in the ROS 2 textbook module
- **Fields**:
  - id: String (unique identifier in format "module-chapter")
  - title: String (chapter title)
  - description: String (chapter overview)
  - lessons: Array of LessonContent (the 4 lessons in this chapter)
  - learningOutcomes: Array of String (what students should understand after completing the chapter)
  - duration: String (estimated time to complete the chapter)

### Module Entity
- **Name**: Module
- **Description**: Represents the complete Module 1: The Robotic Nervous System
- **Fields**:
  - id: String (unique identifier "module-1")
  - title: String (module title)
  - chapters: Array of Chapter (the 3 chapters in this module)
  - overallObjectives: Array of String (module-level learning objectives)
  - targetAudience: Array of String (robotics students, AI engineers, developers)
  - prerequisites: Array of String (basic Python knowledge, general programming concepts)

### ROS 2 Concept Entity
- **Name**: ROS2Concept
- **Description**: Represents a core ROS 2 concept explained in the textbook
- **Fields**:
  - name: String (concept name like "Node", "Topic", "Service", etc.)
  - definition: String (official definition from ROS 2 documentation)
  - humanoidExample: String (example of how this concept applies to humanoid robots)
  - relatedConcepts: Array of String (other ROS 2 concepts this is related to)
  - implementationNote: String (how this concept is implemented in ROS 2)

## Validation Rules

### Lesson Content Validation
- Each lesson must have at least one learning objective
- Each lesson content must be between 500-2000 words
- Each lesson must include at least one humanoid robot example
- Each lesson must include at least one exercise
- Each lesson must include 3-5 quiz questions

### Chapter Validation
- Each chapter must contain exactly 4 lessons
- Each chapter must have clearly defined learning outcomes
- Chapter content must progress logically from fundamentals to applications

### Module Validation
- Module must contain exactly 3 chapters
- Module must maintain consistent terminology throughout
- Module must align with ROS 2 official standards

## State Transitions

### Lesson State Model
- DRAFT → REVIEW → APPROVED → PUBLISHED
- REVIEW → REVISION → REVIEW (if changes requested)
- APPROVED → REVISION (if issues found post-approval)

### Chapter State Model
- DRAFT → REVIEW → APPROVED (requires all lessons in APPROVED state)
- REVIEW → REVISION (if any lesson requires changes)
- APPROVED → PUBLISHED (when all chapters are approved)