---
title: "Nodes, Executors, and Lifecycle Management"
sidebar_position: 3
---

# Nodes, Executors, and Lifecycle Management

## Learning Objectives

By the end of this lesson, you will be able to:
- Create and structure ROS 2 nodes following best practices
- Understand the role of executors in node execution
- Implement lifecycle management for robust robot systems
- Apply the nervous system analogy to node design and management

## Understanding ROS 2 Nodes

### What is a Node?
A node in ROS 2 is a process that performs computation, similar to how a neuron performs specific processing functions in a nervous system. Nodes are the fundamental building blocks of ROS 2 applications.

### Node Characteristics
- **Single Responsibility**: Each node should perform one specific function
- **Communication Interface**: Nodes communicate through Topics, Services, and Actions
- **Resource Management**: Nodes manage their own resources and lifecycle
- **Isolation**: Nodes run independently, providing fault tolerance

### Node Implementation Structure
A typical ROS 2 node includes:
- **Node Class**: Inherits from rclcpp::Node or rclpy.Node
- **Communication Interfaces**: Publishers, subscribers, services, actions
- **Processing Logic**: The core functionality of the node
- **Parameter Interface**: Configuration options
- **Lifecycle Management**: Initialization and cleanup

## Executors: The Neural Network Coordinator

### What is an Executor?
An executor manages the execution of nodes, similar to how the central nervous system coordinates neural activity. It determines which nodes run and when.

### Types of Executors
1. **Single-threaded Executor**: Executes all nodes in a single thread
2. **Multi-threaded Executor**: Distributes node execution across multiple threads
3. **Static Single-threaded Executor**: Optimized single-threaded executor

### Executor Selection for Humanoid Robots
- **Single-threaded**: Good for simple nodes or when determinism is critical
- **Multi-threaded**: Better for complex systems with multiple concurrent operations
- **Static Single-threaded**: Most efficient for fixed sets of nodes

## Lifecycle Management

### Why Lifecycle Management?
Humanoid robots require robust startup, operation, and shutdown sequences. Lifecycle management provides:
- **Predictable States**: Clear state transitions during startup/shutdown
- **Dependency Management**: Proper ordering of node initialization
- **Error Recovery**: Graceful handling of failures
- **Resource Cleanup**: Proper release of resources

### Lifecycle States
- **Unconfigured**: Node created but not configured
- **Inactive**: Configured but not active
- **Active**: Running and processing data
- **Finalized**: Node has been shut down

### Lifecycle Transitions
```
Unconfigured → Inactive → Active → Inactive → Unconfigured
     ↓           ↓         ↓        ↓          ↓
Finalized ←─────┴─────────┴────────┴──────────┘
```

## Practical Node Implementation

### Node Creation Pattern
```python
import rclpy
from rclpy.lifecycle import LifecycleNode
from rclpy.lifecycle import TransitionCallbackReturn

class HumanoidSensorNode(LifecycleNode):
    def __init__(self):
        super().__init__('humanoid_sensor_node')
        self.publisher = None
        self.timer = None

    def on_configure(self, state):
        # Initialize resources, create publishers/subscribers
        self.publisher = self.create_publisher(SensorData, 'sensor_data', 10)
        return TransitionCallbackReturn.SUCCESS

    def on_activate(self, state):
        # Activate publishers/subscribers, start timers
        self.timer = self.create_timer(0.1, self.timer_callback)
        return TransitionCallbackReturn.SUCCESS

    def on_deactivate(self, state):
        # Stop timers, deactivate publishers/subscribers
        self.timer.destroy()
        return TransitionCallbackReturn.SUCCESS

    def on_cleanup(self, state):
        # Clean up resources
        self.publisher.destroy()
        return TransitionCallbackReturn.SUCCESS
```

## Nervous System Analogy for Node Design

### Node as Neuron
- **Input**: Subscribers receive messages (like dendrites receive signals)
- **Processing**: Node logic processes data (like cell body processes signals)
- **Output**: Publishers send messages (like axon sends signals)
- **Modulation**: Parameters can modify node behavior (like neuromodulators)

### Executor as Neural Network Coordinator
- **Synchronization**: Ensures proper timing of neural activity
- **Resource Allocation**: Manages computational resources
- **Coordination**: Coordinates activity between different neural populations

### Lifecycle as Neural Development
- **Configuration**: Like neural development and synaptogenesis
- **Activation**: Like neural activation and firing
- **Deactivation**: Like neural adaptation and recovery
- **Cleanup**: Like neural pruning and regeneration

## Real-world Humanoid Robot Example

Consider a balance control node in a humanoid robot:

```python
class BalanceController(LifecycleNode):
    def __init__(self):
        super().__init__('balance_controller')
        self.imu_subscriber = None
        self.joint_publisher = None
        self.balance_timer = None

    def on_configure(self, state):
        # Subscribe to IMU data for balance information
        self.imu_subscriber = self.create_subscription(
            Imu, 'imu_data', self.imu_callback, 10)
        # Publisher for balance correction commands
        self.joint_publisher = self.create_publisher(
            JointCommand, 'joint_commands', 10)
        return TransitionCallbackReturn.SUCCESS
```

This node would be part of a larger system where multiple nodes coordinate to maintain balance, similar to how multiple neural circuits work together to maintain posture.

## Key Concepts Summary

- **Nodes**: Fundamental processing units that perform specific robot functions
- **Executors**: Manage the execution of nodes across threads/processes
- **Lifecycle Management**: Provides structured state management for robust operation
- **Best Practices**: Single responsibility, proper resource management, clear interfaces

## Exercises

1. Design a node structure for a humanoid robot's walking controller, identifying appropriate node responsibilities
2. Choose appropriate executor types for different components of your walking controller
3. Design a lifecycle management strategy for your walking controller nodes

## Quiz

1. What is the difference between a single-threaded and multi-threaded executor?
2. Name the four lifecycle states in ROS 2 and explain their purpose
3. Why is lifecycle management important for humanoid robot applications?