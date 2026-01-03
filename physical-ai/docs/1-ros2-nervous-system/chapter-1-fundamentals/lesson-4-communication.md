---
title: "ROS 2 Communication Paradigms Overview"
sidebar_position: 4
---

# ROS 2 Communication Paradigms Overview

## Learning Objectives

By the end of this lesson, you will be able to:
- Compare and contrast the three main ROS 2 communication patterns
- Choose appropriate communication patterns for different humanoid robot scenarios
- Understand when to use Topics, Services, and Actions
- Apply communication pattern selection to real-world robot applications

## Three Communication Patterns

ROS 2 provides three primary communication patterns, each suited for different types of interactions:

### Topics (Publish-Subscribe)
**Pattern**: One-to-many, asynchronous communication
**Use Case**: Continuous data streams like sensor data, robot state
**Nervous System Analogy**: Sensory pathways that continuously send information to the brain

**Characteristics**:
- Asynchronous: Publisher and subscriber don't need to run simultaneously
- Many-to-many: Multiple publishers and subscribers can exist
- Data flow: Unidirectional from publisher to subscriber
- Timing: Best for continuous, periodic data

**Example for Humanoid Robot**:
- Joint encoder values published continuously
- IMU data for balance feedback
- Camera image streams
- Robot state (position, velocity, etc.)

### Services (Request-Response)
**Pattern**: One-to-one, synchronous communication
**Use Case**: Request-specific information or perform specific action
**Nervous System Analogy**: Direct neural pathways for immediate responses

**Characteristics**:
- Synchronous: Client waits for response from server
- One-to-one: Single client talks to single server
- Request-response: Client sends request, server responds
- Timing: Blocking until response received

**Example for Humanoid Robot**:
- Request current joint positions
- Set robot to safe position
- Calibrate sensors
- Get robot status

### Actions (Goal-Feedback-Result)
**Pattern**: One-to-one, asynchronous with feedback
**Use Case**: Long-running operations with progress updates
**Nervous System Analogy**: Complex motor programs with continuous feedback

**Characteristics**:
- Asynchronous: Client doesn't block waiting
- Goal-feedback-result: Send goal, receive feedback, get final result
- Cancelable: Operations can be canceled
- Progress tracking: Continuous feedback during execution

**Example for Humanoid Robot**:
- Walking to a specific location
- Executing a complex manipulation task
- Performing a calibration sequence
- Running a diagnostic procedure

## Communication Pattern Selection Guide

### When to Use Topics
- **Continuous data streams**: Sensor data, robot state
- **Broadcasting**: Information that multiple nodes need
- **Real-time requirements**: Low-latency, high-frequency updates
- **No response needed**: Data that doesn't require acknowledgment

### When to Use Services
- **One-time queries**: Request specific information
- **Simple commands**: Execute action and get immediate result
- **Synchronous operations**: When you need to wait for completion
- **Request-response scenarios**: Clear input-output relationship

### When to Use Actions
- **Long-running operations**: Tasks that take time to complete
- **Progress monitoring**: When you need feedback during execution
- **Cancelable operations**: When tasks might need interruption
- **Complex goals**: Multi-step processes with intermediate results

## Real-World Humanoid Robot Communication Patterns

### Walking Controller Example
```
[Path Planner] → Topic → [Walk Controller] → Action → [Leg Controller]
      ↓                    ↓                      ↓
[Obstacle Data]      [Balance Data]        [Joint Commands]
```

- **Topics**: Path planner continuously sends path data; walk controller sends balance data
- **Actions**: Walk controller sends walking goals to leg controller with feedback on progress
- **Services**: Could be used for emergency stop or mode switching

### Sensor Fusion Example
```
[IMU] → Topic → [State Estimator] ← Topic ← [Joint Encoders]
   ↓                    ↓                      ↓
[Accel Data]      [Pose Estimate]      [Position Data]
```

- **Topics**: All sensor data flows as continuous streams to state estimator
- **Services**: Could request current state estimate on demand
- **Actions**: Could be used for complex calibration procedures

## Quality of Service (QoS) Considerations

Each communication pattern can have different QoS settings:

### Topics
- **Reliability**: Reliable for critical data, best-effort for high-frequency data
- **Durability**: Volatile for real-time data, transient for historical data
- **History**: Keep last N samples or keep all samples

### Services
- **Reliability**: Usually reliable for guaranteed delivery
- **Deadline**: Time limits for service responses
- **Liveliness**: Detect when service servers are available

### Actions
- **Reliability**: Reliable for goal and result, may use different settings for feedback
- **Deadline**: Time limits for action completion
- **Liveliness**: Detect when action servers are available

## Practical Implementation Example

### Topic Implementation
```python
# Publisher
self.imu_publisher = self.create_publisher(Imu, 'imu_data', 10)

# Subscriber
def imu_callback(self, msg):
    # Process IMU data for balance control
    pass
```

### Service Implementation
```python
# Server
self.get_position_service = self.create_service(
    GetPosition, 'get_joint_position', self.get_position_callback)

# Client
self.position_client = self.create_client(GetPosition, 'get_joint_position')
```

### Action Implementation
```python
# Server
self.walk_action_server = ActionServer(
    self, WalkToGoal, 'walk_to_goal',
    self.execute_walk_callback)

# Client
self.walk_action_client = ActionClient(
    self, WalkToGoal, 'walk_to_goal')
```

## Communication Pattern Trade-offs

### Topics vs Services vs Actions

| Pattern | Latency | Throughput | Reliability | Feedback | Use Case |
|---------|---------|------------|-------------|----------|----------|
| Topics | Low | High | Configurable | No | Streaming data |
| Services | Medium | Medium | High | No | Request-response |
| Actions | Low | Low | High | Yes | Long operations |

## Key Concepts Summary

- **Topics**: Best for continuous data streams and broadcasting
- **Services**: Best for request-response interactions
- **Actions**: Best for long-running operations with feedback
- **QoS Settings**: Customize communication behavior for specific requirements
- **Pattern Selection**: Choose based on timing, reliability, and interaction needs

## Exercises

1. Design communication patterns for a humanoid robot's object manipulation task
2. Identify which QoS settings would be appropriate for each communication in your design
3. Create a communication diagram showing how different patterns work together

## Quiz

1. What is the main difference between Topics and Services in ROS 2?
2. When would you choose an Action over a Service?
3. Name three factors to consider when selecting communication patterns for humanoid robots.