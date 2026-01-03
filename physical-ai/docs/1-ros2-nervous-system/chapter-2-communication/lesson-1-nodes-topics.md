---
title: "Nodes and Topics - Sensor Data Flow"
sidebar_position: 1
---

# Nodes and Topics - Sensor Data Flow

## Learning Objectives

By the end of this lesson, you will be able to:
- Implement ROS 2 nodes that publish sensor data effectively
- Design topic-based communication for sensor-to-processing data flow
- Apply Quality of Service (QoS) settings for different sensor types
- Understand how sensor data flow mirrors nervous system sensory pathways

## Understanding Nodes in Sensor Systems

### Sensor Node Architecture
In humanoid robots, sensor nodes function like sensory neurons in biological systems. They:
- Collect data from physical sensors (cameras, IMUs, joint encoders)
- Preprocess data for efficient transmission
- Publish data to topics for consumption by processing nodes
- Maintain consistent timing and reliability

### Node Design Principles for Sensors
1. **Single Responsibility**: Each sensor node handles one type of sensor or sensor group
2. **Consistent Timing**: Publish data at appropriate rates for the sensor type
3. **Data Validation**: Ensure sensor data quality before publishing
4. **Error Handling**: Gracefully handle sensor failures or invalid data

### Example Sensor Node Structure
```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import JointState, Imu, Image

class HumanoidSensorNode(Node):
    def __init__(self):
        super().__init__('humanoid_sensor_node')

        # Publishers for different sensor types
        self.joint_pub = self.create_publisher(JointState, 'joint_states', 10)
        self.imu_pub = self.create_publisher(Imu, 'imu_data', 10)
        self.camera_pub = self.create_publisher(Image, 'camera/image_raw', 10)

        # Timer for consistent sensor reading
        self.timer = self.create_timer(0.01, self.sensor_callback)  # 100 Hz

    def sensor_callback(self):
        # Read sensor data
        joint_data = self.read_joint_encoders()
        imu_data = self.read_imu()
        camera_data = self.read_camera()

        # Publish data
        self.joint_pub.publish(joint_data)
        self.imu_pub.publish(imu_data)
        self.camera_pub.publish(camera_data)
```

## Topics for Sensor Data Flow

### Topic Characteristics for Sensors
- **Continuous Publication**: Sensors typically publish data continuously
- **High Frequency**: Many sensors require high-frequency updates
- **Multiple Subscribers**: Same sensor data often consumed by multiple processing nodes
- **Timing Critical**: Some sensor data has strict timing requirements

### Common Sensor Topics in Humanoid Robots
- `/joint_states`: Joint position, velocity, and effort data
- `/imu/data`: Inertial measurement unit data for balance
- `/camera/image_raw`: Raw camera images for vision processing
- `/scan`: LIDAR scan data for obstacle detection
- `/tf`: Transform data for coordinate system relationships

### Topic Naming Conventions
- Use descriptive, consistent names
- Group related topics under common prefixes
- Follow ROS 2 naming conventions (lowercase, underscores)
- Include robot-specific prefixes when needed

## Quality of Service (QoS) for Sensor Data

### QoS Settings for Different Sensor Types

#### Critical Safety Sensors (IMU, Joint Encoders)
```python
from rclpy.qos import QoSProfile, QoSReliabilityPolicy, QoSHistoryPolicy

# For critical safety data
critical_qos = QoSProfile(
    reliability=QoSReliabilityPolicy.RELIABLE,
    history=QoSHistoryPolicy.KEEP_LAST,
    depth=10,
    deadline=Duration(seconds=0.1)  # Must arrive within 100ms
)
```

#### High-Frequency Data (Camera Images)
```python
# For high-frequency, less critical data
high_freq_qos = QoSProfile(
    reliability=QoSReliabilityPolicy.BEST_EFFORT,
    history=QoSHistoryPolicy.KEEP_LAST,
    depth=1,
    durability=QoSDurabilityPolicy.VOLATILE
)
```

#### Diagnostic Data
```python
# For diagnostic or logging data
diagnostic_qos = QoSProfile(
    reliability=QoSReliabilityPolicy.BEST_EFFORT,
    history=QoSHistoryPolicy.KEEP_ALL,
    durability=QoSDurabilityPolicy.TRANSIENT_LOCAL
)
```

## Sensor Data Flow Patterns

### Unidirectional Flow (Simple)
```
[Sensor Node] → [Topic] → [Processing Node]
```
- Used for simple sensor-to-processor communication
- Example: IMU data → Balance processor

### Broadcast Flow (Multiple Consumers)
```
[Sensor Node] → [Topic] → [Processor 1]
                    ↓
               [Processor 2]
                    ↓
               [Processor 3]
```
- One sensor feeds multiple processing nodes
- Example: Camera image → Vision processing, obstacle detection, SLAM

### Filtered Flow (Multiple Levels)
```
[Raw Sensor] → [Topic] → [Filter Node] → [Topic] → [Application Nodes]
```
- Raw data filtered before consumption
- Example: Raw joint data → Kalman filter → Smoothed joint data

## Nervous System Analogies

### Sensory Pathways
- **Sensory Receptors**: Physical sensors (cameras, IMUs, encoders)
- **Sensory Neurons**: ROS 2 sensor nodes
- **Nerve Fibers**: Topic communication channels
- **Sensory Processing Centers**: ROS 2 processing nodes

### Sensory Processing Principles
- **Parallel Processing**: Multiple sensors operate simultaneously
- **Hierarchical Processing**: Raw → filtered → interpreted data
- **Integration**: Multiple sensor inputs combined for complete understanding
- **Timing**: Critical sensors have strict timing requirements

## Practical Humanoid Robot Example

### Balance Control Sensor System
```python
class BalanceSensorNode(Node):
    def __init__(self):
        super().__init__('balance_sensor_node')

        # Publishers for balance-related sensors
        self.imu_pub = self.create_publisher(
            Imu, 'balance/imu_data',
            qos_profile=QoSProfile(
                reliability=QoSReliabilityPolicy.RELIABLE,
                history=QoSHistoryPolicy.KEEP_LAST,
                depth=5,
                deadline=Duration(seconds=0.05)  # 50ms deadline
            )
        )

        self.ft_pub = self.create_publisher(
            WrenchStamped, 'balance/force_torque',
            qos_profile=QoSProfile(
                reliability=QoSReliabilityPolicy.RELIABLE,
                history=QoSHistoryPolicy.KEEP_LAST,
                depth=5
            )
        )

        # Timer for consistent sensor reading (200 Hz for balance)
        self.timer = self.create_timer(0.005, self.balance_sensor_callback)

    def balance_sensor_callback(self):
        # Read balance-related sensors
        imu_data = self.read_imu_sensors()
        ft_data = self.read_force_torque_sensors()

        # Publish with appropriate timing
        self.imu_pub.publish(imu_data)
        self.ft_pub.publish(ft_data)
```

This sensor node feeds data to multiple balance processing nodes that might include:
- Center of mass estimation
- Zero moment point calculation
- Fall detection
- Gait adjustment algorithms

## Quality Considerations for Humanoid Robots

### Safety-Critical Sensors
- Use RELIABLE QoS policy
- Set appropriate deadlines
- Implement sensor validation
- Plan for sensor failure scenarios

### Performance Considerations
- Balance data quality with communication overhead
- Use appropriate message types and compression
- Consider network bandwidth limitations
- Optimize for real-time constraints

## Key Concepts Summary

- **Sensor Nodes**: Collect and publish sensor data following nervous system principles
- **Topics**: Enable one-to-many communication for sensor data distribution
- **QoS Settings**: Configure communication behavior for different sensor types
- **Data Flow Patterns**: Design efficient pathways from sensors to processing nodes

## Exercises

1. Design a sensor node for a humanoid robot's vision system with appropriate QoS settings
2. Create a topic communication diagram for a humanoid robot's perception system
3. Explain how you would handle sensor failure in your sensor node design

## Quiz

1. What is the difference between RELIABLE and BEST_EFFORT QoS policies?
2. Why might you use different QoS settings for IMU data versus camera images?
3. What are the advantages of using topics for sensor data distribution?