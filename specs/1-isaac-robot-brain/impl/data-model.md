# Data Model: Module 3 - The AI-Robot Brain (NVIDIA Isaac™)

**Created**: 2025-12-29
**Feature**: 1-isaac-robot-brain
**Status**: Complete

## Content Entities

### Module
- **name**: String (required) - The module identifier (e.g., "Module 3: The AI-Robot Brain")
- **description**: String (required) - Brief overview of the module content
- **chapters**: Array[Chapter] (required) - The chapters that comprise the module
- **learning_objectives**: Array[String] (required) - High-level learning objectives for the module
- **prerequisites**: Array[String] (optional) - Knowledge required before starting the module

### Chapter
- **id**: String (required) - Unique identifier for the chapter
- **title**: String (required) - Display title for the chapter
- **description**: String (required) - Brief overview of the chapter content
- **lessons**: Array[Lesson] (required) - The lessons that comprise the chapter
- **position**: Integer (required) - Order of the chapter within the module
- **learning_objectives**: Array[String] (required) - Learning objectives specific to the chapter

### Lesson
- **id**: String (required) - Unique identifier for the lesson
- **title**: String (required) - Display title for the lesson
- **content**: String (required) - The main content of the lesson in Markdown format
- **position**: Integer (required) - Order of the lesson within the chapter
- **learning_objectives**: Array[String] (required) - Learning objectives for the lesson
- **prerequisites**: Array[String] (optional) - Knowledge required before the lesson
- **examples**: Array[Example] (optional) - Examples included in the lesson
- **exercises**: Array[Exercise] (optional) - Practice exercises for the lesson

### Example
- **title**: String (required) - Title of the example
- **description**: String (required) - Explanation of the example
- **code**: String (optional) - Code snippet if applicable
- **diagram**: String (optional) - Diagram or image reference

### Exercise
- **title**: String (required) - Title of the exercise
- **description**: String (required) - Description of what the exercise covers
- **difficulty**: String (required) - Difficulty level (e.g., beginner, intermediate, advanced)
- **solution**: String (optional) - Suggested solution or approach

## Docusaurus-Specific Entities

### CategoryConfig
- **label**: String (required) - Display name for the category
- **position**: Integer (required) - Order in the sidebar
- **collapsible**: Boolean (optional) - Whether the category can be collapsed in sidebar
- **collapsed**: Boolean (optional) - Whether the category is collapsed by default

### Frontmatter
- **title**: String (required) - Page title
- **sidebar_position**: Integer (required) - Position in the sidebar
- **description**: String (optional) - Page description for SEO
- **keywords**: Array[String] (optional) - Keywords for search