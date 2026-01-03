# Data Model: Vision-Language-Action (VLA) Textbook Content

## Content Structure Entities

### Module Entity
- **name**: String (required) - The module identifier and title
- **description**: String (required) - Brief summary of the module's focus
- **chapters**: Array<Chapter> (required) - Collection of chapters in the module
- **integration_points**: Array<String> (optional) - References to other modules that this module connects with
- **position**: Integer (required) - The sequential position in the textbook (e.g., 4 for Module 4)

### Chapter Entity
- **id**: String (required) - Unique identifier for the chapter (e.g., "chapter-1", "chapter-2", "chapter-3")
- **title**: String (required) - Display title of the chapter
- **description**: String (required) - Brief summary of the chapter's focus and objectives
- **lessons**: Array<Lesson> (required) - Collection of lessons in the chapter
- **prerequisites**: Array<String> (optional) - Other modules or chapters that should be completed first
- **position**: Integer (required) - The sequential position within the module (1-3)

### Lesson Entity
- **id**: String (required) - Unique identifier for the lesson (e.g., "lesson-1.1", "lesson-2.3")
- **title**: String (required) - Display title of the lesson
- **content_type**: Enum (required) - Type of content ("conceptual", "theoretical", "architectural", "practical")
- **objectives**: Array<String> (required) - Learning objectives for the lesson
- **dependencies**: Array<String> (optional) - Other lessons or concepts that should be understood first
- **position**: Integer (required) - The sequential position within the chapter (1-4)
- **duration**: String (optional) - Estimated time to complete (e.g., "30 minutes", "45 minutes")

## Docusaurus-Specific Attributes

### Navigation Entity
- **sidebar_label**: String (optional) - Alternative label for sidebar navigation
- **sidebar_position**: Integer (optional) - Position in the sidebar hierarchy
- **tableOfContents**: Boolean (optional) - Whether to include a table of contents for this page
- **toc_min_heading_level**: Integer (optional) - Minimum heading level to include in table of contents
- **toc_max_heading_level**: Integer (optional) - Maximum heading level to include in table of contents

## Content Metadata

### Learning Objective Entity
- **id**: String (required) - Unique identifier for the objective
- **description**: String (required) - Clear statement of what the learner will be able to do
- **type**: Enum (required) - Type of learning outcome ("knowledge", "comprehension", "application", "analysis", "synthesis", "evaluation")
- **difficulty**: Enum (required) - Level of cognitive complexity ("basic", "intermediate", "advanced")

### Content Relationship Entity
- **source_id**: String (required) - ID of the source content item
- **target_id**: String (required) - ID of the related content item
- **relationship_type**: Enum (required) - Type of relationship ("prerequisite", "follows", "related", "contrasts", "builds_on")
- **description**: String (optional) - Explanation of how the content items relate

## Validation Rules

### Module Validation
- Each module must have exactly 3 chapters
- Module position must be a positive integer
- All chapter IDs within a module must be unique

### Chapter Validation
- Each chapter must have exactly 4 lessons
- Chapter position within a module must be between 1 and 3
- All lesson IDs within a chapter must be unique

### Lesson Validation
- Lesson position within a chapter must be between 1 and 4
- Content type must be one of the defined enum values
- Each lesson must have at least one learning objective

## State Transitions (if applicable)

### Content Development States
- **draft**: Initial creation state
- **review**: Content is under review
- **revised**: Content has been updated based on feedback
- **approved**: Content is ready for publication
- **published**: Content is live in the textbook

## Relationships

### Module → Chapter
- One-to-many relationship (one module contains multiple chapters)
- Each chapter belongs to exactly one module

### Chapter → Lesson
- One-to-many relationship (one chapter contains multiple lessons)
- Each lesson belongs to exactly one chapter

### Lesson → Learning Objective
- One-to-many relationship (one lesson has multiple learning objectives)
- Each learning objective belongs to exactly one lesson

### Lesson → Content Relationship
- One-to-many relationship (one lesson can have multiple relationships to other content)
- Content relationships enable cross-referencing between lessons in different chapters/modules