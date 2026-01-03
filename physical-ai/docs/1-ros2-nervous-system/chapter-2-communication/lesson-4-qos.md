---
title: "QoS Policies for Humanoid Robot Safety"
sidebar_position: 4
---

# QoS Policies for Humanoid Robot Safety

## Learning Objectives

By the end of this lesson, you will be able to:
- Configure Quality of Service (QoS) policies for different humanoid robot communication needs
- Apply safety-critical QoS settings for humanoid robot applications
- Understand the trade-offs between reliability and performance
- Design QoS strategies that ensure humanoid robot safety while maintaining performance

## Understanding Quality of Service (QoS)

### What is QoS?
Quality of Service (QoS) in ROS 2 defines how messages are transmitted and delivered between nodes. It's particularly critical for humanoid robots where safety and timing requirements can vary dramatically across different communication channels.

### Why QoS Matters for Humanoid Robots
- **Safety**: Critical safety messages must be delivered reliably
- **Timing**: Balance control requires timely sensor data
- **Performance**: High-frequency data needs efficient transmission
- **Reliability**: Different systems have different reliability requirements

## QoS Policies and Settings

### Reliability Policy
Controls whether messages are guaranteed to be delivered:

**Reliable Policy**
- Guarantees message delivery
- Retransmits lost messages
- Higher latency due to confirmation overhead
- Use for: Safety-critical data, configuration commands, emergency stops

```python
from rclpy.qos import QoSProfile, QoSReliabilityPolicy

safety_qos = QoSProfile(
    reliability=QoSReliabilityPolicy.RELIABLE,
    depth=10
)
```

**Best Effort Policy**
- No guarantee of message delivery
- Lower latency, higher throughput
- Use for: High-frequency sensor data, video streams, diagnostics

```python
performance_qos = QoSProfile(
    reliability=QoSReliabilityPolicy.BEST_EFFORT,
    depth=1
)
```

### Durability Policy
Controls message persistence:

**Volatile Durability**
- Messages are only available to currently connected nodes
- Lower memory usage
- Use for: Real-time data, continuous streams

**Transient Local Durability**
- Messages are stored and available to late-joining nodes
- Higher memory usage
- Use for: Configuration data, static transforms, maps

### History Policy
Controls how many messages are stored:

**Keep Last**
- Stores the most recent N messages
- Configurable depth
- Use for: Sensor data, state updates

**Keep All**
- Stores all messages (limited by memory)
- Use for: Log data, diagnostic history

## QoS for Safety-Critical Communications

### Emergency Stop System
```python
# QoS for emergency stop - must be delivered reliably
emergency_stop_qos = QoSProfile(
    reliability=QoSReliabilityPolicy.RELIABLE,
    durability=QoSDurabilityPolicy.VOLATILE,
    history=QoSHistoryPolicy.KEEP_LAST,
    depth=1,
    deadline=Duration(seconds=0.01)  # Must arrive within 10ms
)

# Publisher
self.emergency_stop_pub = self.create_publisher(
    Bool, 'emergency_stop', emergency_stop_qos)
```

### Balance Control System
```python
# QoS for balance-critical sensor data
balance_sensor_qos = QoSProfile(
    reliability=QoSReliabilityPolicy.RELIABLE,
    durability=QoSDurabilityPolicy.VOLATILE,
    history=QoSHistoryPolicy.KEEP_LAST,
    depth=5,
    deadline=Duration(seconds=0.05)  # 50ms deadline for balance data
)

# Publisher for IMU data
self.imu_pub = self.create_publisher(Imu, 'balance/imu_data', balance_sensor_qos)
```

### Joint Safety Limits
```python
# QoS for joint safety monitoring
joint_monitor_qos = QoSProfile(
    reliability=QoSReliabilityPolicy.RELIABLE,
    durability=QoSDurabilityPolicy.VOLATILE,
    history=QoSHistoryPolicy.KEEP_LAST,
    depth=10,
    deadline=Duration(seconds=0.1)  # 100ms for safety monitoring
)

# Publisher for joint state monitoring
self.joint_monitor_pub = self.create_publisher(
    JointState, 'safety/joint_monitor', joint_monitor_qos)
```

## QoS for Performance Communications

### High-Frequency Sensor Data
```python
# QoS for high-frequency, less critical data
camera_qos = QoSProfile(
    reliability=QoSReliabilityPolicy.BEST_EFFORT,
    durability=QoSDurabilityPolicy.VOLATILE,
    history=QoSHistoryPolicy.KEEP_LAST,
    depth=1  # Only keep most recent image
)

lidar_qos = QoSProfile(
    reliability=QoSReliabilityPolicy.BEST_EFFORT,
    durability=QoSDurabilityPolicy.VOLATILE,
    history=QoSHistoryPolicy.KEEP_LAST,
    depth=5  # Keep last 5 scans for processing
)
```

### Diagnostic and Logging Data
```python
# QoS for diagnostic information
diagnostic_qos = QoSProfile(
    reliability=QoSReliabilityPolicy.BEST_EFFORT,
    durability=QoSDurabilityPolicy.TRANSIENT_LOCAL,
    history=QoSHistoryPolicy.KEEP_ALL,
    lifespan=Duration(seconds=3600)  # Keep for 1 hour
)
```

## Humanoid Robot Communication Hierarchy

### Safety-Critical Tier (Reliable + Deadline)
- Emergency stop commands
- Joint limit violations
- Balance loss detection
- Collision detection

### Time-Critical Tier (Reliable + Deadline)
- Balance control sensor data
- Joint position commands
- Real-time state updates
- Safety monitoring data

### Performance Tier (Best Effort)
- Camera images
- LIDAR scans
- Diagnostic information
- Logging data

### Configuration Tier (Reliable + Transient Local)
- Robot configuration
- Static transforms
- Map data
- Calibration parameters

## Practical Implementation Example

### Safety Manager Node
```python
import rclpy
from rclpy.node import Node
from rclpy.qos import QoSProfile, QoSReliabilityPolicy, QoSHistoryPolicy, QoSDurabilityPolicy
from builtin_interfaces.msg import Duration
from std_msgs.msg import Bool, Float64MultiArray
from sensor_msgs.msg import JointState
from geometry_msgs.msg import Twist

class HumanoidSafetyManager(Node):
    def __init__(self):
        super().__init__('humanoid_safety_manager')

        # Safety-critical QoS profiles
        self.emergency_qos = QoSProfile(
            reliability=QoSReliabilityPolicy.RELIABLE,
            durability=QoSDurabilityPolicy.VOLATILE,
            history=QoSHistoryPolicy.KEEP_LAST,
            depth=1,
            deadline=Duration(nanoseconds=10000000)  # 10ms
        )

        self.balance_qos = QoSProfile(
            reliability=QoSReliabilityPolicy.RELIABLE,
            durability=QoSDurabilityPolicy.VOLATILE,
            history=QoSHistoryPolicy.KEEP_LAST,
            depth=5,
            deadline=Duration(nanoseconds=50000000)  # 50ms
        )

        self.performance_qos = QoSProfile(
            reliability=QoSReliabilityPolicy.BEST_EFFORT,
            durability=QoSDurabilityPolicy.VOLATILE,
            history=QoSHistoryPolicy.KEEP_LAST,
            depth=1
        )

        # Publishers with appropriate QoS
        self.emergency_stop_pub = self.create_publisher(
            Bool, 'emergency_stop', self.emergency_qos)
        self.safety_status_pub = self.create_publisher(
            Bool, 'safety/status', self.emergency_qos)
        self.balance_violation_pub = self.create_publisher(
            Bool, 'safety/balance_violation', self.emergency_qos)

        # Subscribers with matching QoS
        self.joint_state_sub = self.create_subscription(
            JointState, 'joint_states', self.joint_callback, self.balance_qos)
        self.imu_sub = self.create_subscription(
            Imu, 'imu/data', self.imu_callback, self.balance_qos)

    def joint_callback(self, msg):
        # Check joint safety limits
        if self.check_balance_violation(msg):
            self.publish_balance_violation()
        if self.check_joint_limits_violation(msg):
            self.publish_emergency_stop()

    def imu_callback(self, msg):
        # Check balance and orientation
        if self.check_fall_detected(msg):
            self.publish_emergency_stop()
```

## QoS Configuration Strategies

### Safety-First Approach
1. Start with the most conservative QoS settings
2. Test system performance with conservative settings
3. Gradually relax settings where safety allows
4. Monitor system behavior during relaxation

### Performance Optimization
1. Identify critical vs. non-critical communications
2. Apply strict QoS to critical paths only
3. Optimize non-critical paths for performance
4. Validate that safety is maintained

## Trade-offs and Considerations

### Reliability vs. Latency
- Higher reliability increases latency
- Use reliable only where necessary
- Balance safety requirements with performance

### Memory Usage
- Keep-all history uses more memory
- Transient durability persists data longer
- Consider memory constraints on robot hardware

### Network Bandwidth
- Reliable transmission uses more bandwidth
- Best-effort allows higher throughput
- Consider network limitations in multi-robot systems

## Key Concepts Summary

- **Reliability Policy**: Choose between guaranteed delivery and performance
- **Deadline**: Set timing requirements for critical communications
- **Safety Hierarchy**: Apply different QoS levels based on safety requirements
- **Trade-offs**: Balance safety, performance, and resource usage

## Exercises

1. Design QoS profiles for a humanoid robot's walking controller
2. Create a QoS strategy for a humanoid robot's manipulation system
3. Explain how you would validate your QoS configuration for safety

## Quiz

1. What is the difference between RELIABLE and BEST_EFFORT reliability policies?
2. When would you use TRANSIENT_LOCAL durability?
3. Why are deadline QoS settings important for humanoid robot safety?