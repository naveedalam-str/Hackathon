---
title: Global vs Local Path Planning
sidebar_position: 2
description: Understanding the differences and integration between global and local path planning for humanoid robots
---

# Global vs Local Path Planning

## Learning Objectives

By the end of this lesson, you will be able to:
- Distinguish between global and local path planning in humanoid navigation
- Explain how global and local planners work together for humanoid robots
- Understand the specific challenges of path planning for bipedal locomotion
- Describe dynamic replanning strategies for humanoid navigation

## Introduction

Path planning for humanoid robots involves two complementary systems: global planning for long-term route finding and local planning for immediate obstacle avoidance and path following. These systems work together to enable safe and efficient navigation, with each addressing different aspects of the navigation challenge. For humanoid robots, both global and local planning must account for the unique constraints of bipedal locomotion, balance maintenance, and human-scale navigation requirements.

The distinction between global and local planning is particularly important for humanoid robots because their navigation capabilities are fundamentally different from wheeled robots. Humanoid robots must consider balance, foot placement, and bipedal dynamics in both global and local planning, creating unique challenges and requirements that differ significantly from traditional mobile robot navigation.

## Global Path Planning for Humanoid Robots

### Long-Term Route Planning

Global path planning in humanoid robots focuses on finding a feasible route from start to goal:

**High-Level Route Finding**
- Computing routes that consider humanoid-scale constraints
- Taking into account human environments and navigation patterns
- Planning for traversable terrain suitable for bipedal locomotion
- Considering social navigation requirements

**Humanoid-Aware Cost Functions**
- Integration of balance and stability factors
- Consideration of surface properties for walking
- Assessment of terrain difficulty for bipedal locomotion
- Social space and human interaction considerations

### Global Planner Characteristics

**Computation Time**
- Global planning can take longer due to complexity
- Runs less frequently (typically 0.5-2 Hz)
- Allows for more comprehensive search algorithms
- Can incorporate detailed environmental models

**Path Quality**
- Focus on overall route optimality
- Consideration of long-term safety and efficiency
- Integration of semantic and topological information
- Path smoothing for humanoid-appropriate trajectories

### Humanoid-Specific Global Planning Challenges

**Traversability Assessment**
- Evaluating terrain for bipedal locomotion
- Identifying appropriate foot placement areas
- Assessing surface stability and slipperiness
- Considering obstacle height and reachability

**Balance-Aware Path Optimization**
- Paths that maintain center of mass stability
- Consideration of turning radius and maneuverability
- Planning for balance recovery zones
- Integration with footstep planning constraints

## Local Path Planning for Humanoid Robots

### Immediate Navigation Control

Local path planning focuses on immediate obstacle avoidance and path following:

**Short-Term Path Adjustment**
- Real-time obstacle detection and avoidance
- Path following with dynamic obstacle consideration
- Immediate response to unexpected situations
- Integration with balance control systems

**Dynamic Obstacle Handling**
- Prediction of human and robot movement patterns
- Social navigation compliance
- Safe distance maintenance from dynamic obstacles
- Coordination with social behavior patterns

### Local Planner Characteristics

**Real-Time Performance**
- High-frequency operation (10-20 Hz)
- Fast response to environmental changes
- Immediate obstacle avoidance
- Continuous path adjustment

**Safety Focus**
- Prioritizing collision avoidance
- Maintaining safe operating margins
- Emergency stopping capabilities
- Balance preservation during navigation

### Humanoid-Specific Local Planning Challenges

**Bipedal Kinematic Constraints**
- Foot placement limitations during navigation
- Turning and maneuvering constraints
- Balance maintenance during path adjustments
- Integration with walking pattern generators

**Dynamic Stability**
- Maintaining stability during path following
- Consideration of walking dynamics
- Balance-aware obstacle avoidance
- Coordination with balance control systems

## Integration Between Global and Local Planning

### Coordination Mechanisms

Global and local planners must work together seamlessly:

**Path Hierarchy**
- Global path provides high-level guidance
- Local planner provides immediate adjustments
- Coordination between planning frequencies
- Consistent path representation across systems

**Feedback Integration**
- Local planner reports obstacles to global planner
- Global planner updates path based on local feedback
- Recovery from local planning failures
- Continuous replanning when needed

### Information Flow

**Global to Local**
- High-level path and goal information
- Environmental context and constraints
- Predicted obstacle information
- Social navigation requirements

**Local to Global**
- Obstacle detection and mapping updates
- Traversability assessment feedback
- Local planning success/failure reports
- Request for global replanning when needed

## Humanoid-Specific Planning Considerations

### Bipedal Locomotion Constraints

Path planning for humanoid robots must account for bipedal dynamics:

**Footstep Planning Integration**
- Global planning considering footstep feasibility
- Local planning with foot placement constraints
- Integration of footstep planning with path planning
- Balance-aware path following

**Balance Maintenance**
- Paths that maintain dynamic stability
- Consideration of center of mass dynamics
- Balance recovery planning during navigation
- Coordination between planning and balance control

### Human Environment Navigation

**Human-Scale Constraints**
- Navigation at human eye level and perspective
- Consideration of human-sized obstacles and doorways
- Human-aware path planning
- Social navigation compliance

**Social Navigation Requirements**
- Respect for personal space and social norms
- Navigation patterns that match human expectations
- Consideration of social context and behavior
- Integration with human activity patterns

## Dynamic Replanning Strategies

### When to Replan

Both global and local planners need to replan under certain conditions:

**Global Replanning Triggers**
- Significant changes in environment map
- Discovery of impassable terrain
- Changes in goal location or requirements
- Failure of local planner to progress

**Local Replanning Triggers**
- Detection of new obstacles
- Local planning failure or oscillation
- Deviation from global path exceeding thresholds
- Changes in robot state or balance

### Replanning Algorithms

**Incremental Updates**
- Efficient updates to existing plans
- Local modifications to global paths
- Minimal computational overhead
- Maintaining plan consistency

**Complete Replanning**
- Full replanning when necessary
- Consideration of all new information
- Comprehensive path optimization
- Systematic replanning procedures

## Navigation2 Implementation

### Global Planner in Nav2

Navigation2 provides configurable global planners:

**NavFn and A* Planners**
- Grid-based path planning algorithms
- Consideration of costmap information
- Configurable cost functions
- Integration with humanoid-specific costs

**Custom Global Planners**
- Humanoid-aware planning algorithms
- Integration with footstep planning
- Balance-aware path optimization
- Social navigation considerations

### Local Planner in Nav2

Navigation2 includes local planning capabilities:

**DWB (Dynamic Window Approach)**
- Real-time obstacle avoidance
- Velocity-based planning
- Integration with robot dynamics
- Configurable for humanoid constraints

**TEB (Timed Elastic Band)**
- Trajectory optimization approach
- Consideration of timing constraints
- Smooth trajectory generation
- Humanoid-aware trajectory planning

## Performance Considerations

### Computational Requirements

**Global Planning**
- Higher computational complexity
- Less frequent execution
- More comprehensive algorithms
- Detailed environmental modeling

**Local Planning**
- Real-time computational requirements
- High-frequency execution
- Fast response algorithms
- Efficient obstacle processing

### Memory and Resource Management

**Map Storage**
- Global map storage and management
- Local costmap maintenance
- Efficient map representation
- Memory optimization for embedded systems

**Processing Allocation**
- Balanced resource allocation
- Priority management between planners
- Adaptive resource allocation
- Efficient multi-core utilization

## Short Recap

Global and local path planning work together to enable humanoid robot navigation, with global planning providing long-term route guidance and local planning handling immediate obstacle avoidance. For humanoid robots, both systems must account for bipedal locomotion constraints, balance maintenance, and human environment requirements. The integration between global and local planning requires careful coordination and information flow. Navigation2 provides configurable planners that can be adapted for humanoid-specific requirements. Dynamic replanning strategies ensure robust navigation in changing environments. Performance considerations include computational requirements and resource management for embedded platforms.