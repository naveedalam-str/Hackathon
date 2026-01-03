---
title: "URDF Structure for Humanoid Robots"
sidebar_position: 3
---

# URDF Structure for Humanoid Robots

## Learning Objectives

By the end of this lesson, you will be able to:
- Create URDF (Unified Robot Description Format) models for humanoid robots
- Understand the structure and components of humanoid robot descriptions
- Design URDF files that accurately represent humanoid robot kinematics
- Apply URDF principles to robot modeling for ROS 2 applications

## Understanding URDF

### What is URDF?
URDF (Unified Robot Description Format) is an XML-based format used to describe robot models in ROS. For humanoid robots, URDF defines:
- Physical structure and geometry
- Kinematic chains and joints
- Inertial properties
- Visual and collision properties
- Sensor placements

### Why URDF is Important for Humanoid Robots
- **Simulation**: Enables physics simulation in Gazebo and other simulators
- **Visualization**: Provides 3D models for RViz and other visualization tools
- **Kinematics**: Defines forward and inverse kinematics relationships
- **Collision Detection**: Specifies collision geometry for safety
- **Control**: Provides joint limits and properties for controllers

## URDF Structure Components

### Basic URDF Structure
```xml
<?xml version="1.0"?>
<robot name="humanoid_robot">
  <!-- Links define rigid bodies -->
  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.5 0.5 0.2"/>
      </geometry>
      <material name="blue">
        <color rgba="0 0 1 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <box size="0.5 0.5 0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.0"/>
      <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Joints connect links -->
  <joint name="joint_name" type="revolute">
    <parent link="base_link"/>
    <child link="child_link"/>
    <origin xyz="0 0 1" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
  </joint>

  <!-- Additional links and joints -->
</robot>
```

## Humanoid Robot URDF Structure

### Typical Humanoid Robot Structure
A humanoid robot typically has this kinematic structure:
```
base_link (torso)
├── head_link
├── left_arm_base_link
│   ├── left_shoulder_link
│   ├── left_elbow_link
│   └── left_hand_link
├── right_arm_base_link
│   ├── right_shoulder_link
│   ├── right_elbow_link
│   └── right_hand_link
├── left_leg_base_link
│   ├── left_hip_link
│   ├── left_knee_link
│   └── left_foot_link
└── right_leg_base_link
    ├── right_hip_link
    ├── right_knee_link
    └── right_foot_link
```

### Complete Humanoid URDF Example
```xml
<?xml version="1.0"?>
<robot name="simple_humanoid">
  <!-- Base/Torso Link -->
  <link name="base_link">
    <visual>
      <origin xyz="0 0 0.5" rpy="0 0 0"/>
      <geometry>
        <box size="0.3 0.2 1.0"/>
      </geometry>
      <material name="light_gray">
        <color rgba="0.7 0.7 0.7 1"/>
      </material>
    </visual>
    <collision>
      <origin xyz="0 0 0.5" rpy="0 0 0"/>
      <geometry>
        <box size="0.3 0.2 1.0"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="10.0"/>
      <origin xyz="0 0 0.5" rpy="0 0 0"/>
      <inertia ixx="0.5" ixy="0" ixz="0" iyy="0.5" iyz="0" izz="0.2"/>
    </inertial>
  </link>

  <!-- Head -->
  <link name="head_link">
    <visual>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
      <material name="skin_color">
        <color rgba="0.9 0.8 0.6 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="2.0"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.01"/>
    </inertial>
  </link>

  <joint name="neck_joint" type="revolute">
    <parent link="base_link"/>
    <child link="head_link"/>
    <origin xyz="0 0 1.0" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-0.78" upper="0.78" effort="10" velocity="2"/>
    <dynamics damping="0.5" friction="0.1"/>
  </joint>

  <!-- Left Arm -->
  <link name="left_shoulder_link">
    <visual>
      <geometry>
        <cylinder length="0.2" radius="0.05"/>
      </geometry>
      <material name="arm_color">
        <color rgba="0.6 0.6 0.6 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.2" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.0"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.005"/>
    </inertial>
  </link>

  <joint name="left_shoulder_joint" type="revolute">
    <parent link="base_link"/>
    <child link="left_shoulder_link"/>
    <origin xyz="-0.15 0 0.8" rpy="0 0 -1.57"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.57" upper="1.57" effort="50" velocity="2"/>
  </joint>

  <link name="left_elbow_link">
    <visual>
      <geometry>
        <cylinder length="0.3" radius="0.04"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.3" radius="0.04"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.8"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.003"/>
    </inertial>
  </link>

  <joint name="left_elbow_joint" type="revolute">
    <parent link="left_shoulder_link"/>
    <child link="left_elbow_link"/>
    <origin xyz="0 0 -0.2" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-2.35" upper="0" effort="40" velocity="2"/>
  </joint>

  <!-- Right Arm (similar structure) -->
  <link name="right_shoulder_link">
    <visual>
      <geometry>
        <cylinder length="0.2" radius="0.05"/>
      </geometry>
      <material name="arm_color">
        <color rgba="0.6 0.6 0.6 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.2" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.0"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.005"/>
    </inertial>
  </link>

  <joint name="right_shoulder_joint" type="revolute">
    <parent link="base_link"/>
    <child link="right_shoulder_link"/>
    <origin xyz="0.15 0 0.8" rpy="0 0 1.57"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.57" upper="1.57" effort="50" velocity="2"/>
  </joint>

  <link name="right_elbow_link">
    <visual>
      <geometry>
        <cylinder length="0.3" radius="0.04"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.3" radius="0.04"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.8"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.003"/>
    </inertial>
  </link>

  <joint name="right_elbow_joint" type="revolute">
    <parent link="right_shoulder_link"/>
    <child link="right_elbow_link"/>
    <origin xyz="0 0 -0.2" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-2.35" upper="0" effort="40" velocity="2"/>
  </joint>

  <!-- Left Leg -->
  <link name="left_hip_link">
    <visual>
      <geometry>
        <cylinder length="0.2" radius="0.06"/>
      </geometry>
      <material name="leg_color">
        <color rgba="0.5 0.5 0.5 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.2" radius="0.06"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.5"/>
      <inertia ixx="0.02" ixy="0" ixz="0" iyy="0.02" iyz="0" izz="0.006"/>
    </inertial>
  </link>

  <joint name="left_hip_joint" type="revolute">
    <parent link="base_link"/>
    <child link="left_hip_link"/>
    <origin xyz="-0.05 0 0" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-1.57" upper="1.57" effort="80" velocity="2"/>
  </joint>

  <link name="left_knee_link">
    <visual>
      <geometry>
        <cylinder length="0.4" radius="0.05"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.4" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.2"/>
      <inertia ixx="0.02" ixy="0" ixz="0" iyy="0.02" iyz="0" izz="0.004"/>
    </inertial>
  </link>

  <joint name="left_knee_joint" type="revolute">
    <parent link="left_hip_link"/>
    <child link="left_knee_link"/>
    <origin xyz="0 0 -0.2" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="0" upper="2.35" effort="80" velocity="2"/>
  </joint>

  <link name="left_foot_link">
    <visual>
      <geometry>
        <box size="0.2 0.1 0.05"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <box size="0.2 0.1 0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.5"/>
      <inertia ixx="0.001" ixy="0" ixz="0" iyy="0.002" iyz="0" izz="0.002"/>
    </inertial>
  </link>

  <joint name="left_ankle_joint" type="revolute">
    <parent link="left_knee_link"/>
    <child link="left_foot_link"/>
    <origin xyz="0 0 -0.4" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-0.78" upper="0.78" effort="40" velocity="2"/>
  </joint>

  <!-- Right Leg (similar structure) -->
  <link name="right_hip_link">
    <visual>
      <geometry>
        <cylinder length="0.2" radius="0.06"/>
      </geometry>
      <material name="leg_color">
        <color rgba="0.5 0.5 0.5 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.2" radius="0.06"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.5"/>
      <inertia ixx="0.02" ixy="0" ixz="0" iyy="0.02" iyz="0" izz="0.006"/>
    </inertial>
  </link>

  <joint name="right_hip_joint" type="revolute">
    <parent link="base_link"/>
    <child link="right_hip_link"/>
    <origin xyz="0.05 0 0" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-1.57" upper="1.57" effort="80" velocity="2"/>
  </joint>

  <link name="right_knee_link">
    <visual>
      <geometry>
        <cylinder length="0.4" radius="0.05"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.4" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.2"/>
      <inertia ixx="0.02" ixy="0" ixz="0" iyy="0.02" iyz="0" izz="0.004"/>
    </inertial>
  </link>

  <joint name="right_knee_joint" type="revolute">
    <parent link="right_hip_link"/>
    <child link="right_knee_link"/>
    <origin xyz="0 0 -0.2" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="0" upper="2.35" effort="80" velocity="2"/>
  </joint>

  <link name="right_foot_link">
    <visual>
      <geometry>
        <box size="0.2 0.1 0.05"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <box size="0.2 0.1 0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.5"/>
      <inertia ixx="0.001" ixy="0" ixz="0" iyy="0.002" iyz="0" izz="0.002"/>
    </inertial>
  </link>

  <joint name="right_ankle_joint" type="revolute">
    <parent link="right_knee_link"/>
    <child link="right_foot_link"/>
    <origin xyz="0 0 -0.4" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-0.78" upper="0.78" effort="40" velocity="2"/>
  </joint>
</robot>
```

## URDF Joint Types for Humanoid Robots

### Joint Types and Their Uses

#### Revolute Joints
- **Use**: Single-axis rotation
- **Humanoid Applications**: Elbows, knees, ankles, shoulder joints
- **Example**:
```xml
<joint name="elbow_joint" type="revolute">
  <parent link="upper_arm"/>
  <child link="lower_arm"/>
  <axis xyz="0 0 1"/>
  <limit lower="-2.35" upper="0" effort="40" velocity="2"/>
</joint>
```

#### Continuous Joints
- **Use**: Unlimited rotation around axis
- **Humanoid Applications**: Rotating joints that need full rotation
- **Example**:
```xml
<joint name="continuous_joint" type="continuous">
  <parent link="base"/>
  <child link="rotor"/>
  <axis xyz="0 0 1"/>
</joint>
```

#### Prismatic Joints
- **Use**: Linear motion along axis
- **Humanoid Applications**: Sliding mechanisms, telescoping parts
- **Example**:
```xml
<joint name="slider_joint" type="prismatic">
  <parent link="base"/>
  <child link="slider"/>
  <axis xyz="0 1 0"/>
  <limit lower="0" upper="0.1" effort="100" velocity="1"/>
</joint>
```

#### Fixed Joints
- **Use**: Rigid connection (no movement)
- **Humanoid Applications**: Mounting sensors, attaching accessories
- **Example**:
```xml
<joint name="sensor_mount" type="fixed">
  <parent link="head"/>
  <child link="camera_link"/>
  <origin xyz="0.05 0 0.05" rpy="0 0 0"/>
</joint>
```

## Inertial Properties

### Understanding Inertial Properties
For proper physics simulation, each link needs inertial properties:
- **Mass**: The mass of the link
- **Center of Mass**: The point where mass is concentrated
- **Inertia Matrix**: Resistance to rotational motion

### Calculating Inertial Properties
```xml
<inertial>
  <mass value="1.0"/>
  <origin xyz="0 0 0.1" rpy="0 0 0"/>
  <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.2"/>
</inertial>
```

For simple shapes:
- **Box**: `ixx = m/12 * (h² + d²)`, `iyy = m/12 * (w² + d²)`, `izz = m/12 * (w² + h²)`
- **Cylinder**: `ixx = iyy = m/12 * (3*r² + h²)`, `izz = m/2 * r²`
- **Sphere**: `ixx = iyy = izz = 2/5 * m * r²`

## URDF Best Practices for Humanoid Robots

### Naming Conventions
- Use consistent naming (e.g., `left_shoulder_joint`, `right_knee_link`)
- Use descriptive names that indicate function and side
- Follow ROS naming conventions (lowercase, underscores)

### Kinematic Chain Design
- Ensure proper parent-child relationships
- Consider joint limits that reflect human anatomy
- Design for the intended range of motion

### Collision and Visual Separation
- Use simplified geometry for collision to improve performance
- Use detailed geometry for visual representation
- Consider both safety and visualization needs

### Performance Considerations
- Simplify collision geometry for better simulation performance
- Use appropriate mesh resolution
- Consider the number of links and joints for computational efficiency

## URDF Integration with ROS 2

### Using URDF with ROS 2
```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import JointState
from tf2_ros import TransformBroadcaster
import math

class URDFRobotController(Node):
    def __init__(self):
        super().__init__('urdf_robot_controller')

        # Joint state publisher
        self.joint_state_publisher = self.create_publisher(
            JointState, 'joint_states', 10)

        # TF broadcaster for transforms
        self.tf_broadcaster = TransformBroadcaster(self)

        # Timer for publishing transforms
        self.timer = self.create_timer(0.05, self.publish_joint_states)

    def publish_joint_states(self):
        # Create joint state message
        msg = JointState()
        msg.name = [
            'left_shoulder_joint', 'left_elbow_joint',
            'right_shoulder_joint', 'right_elbow_joint'
        ]
        msg.position = [
            math.sin(self.get_clock().now().nanoseconds * 1e-9),
            math.cos(self.get_clock().now().nanoseconds * 1e-9),
            math.sin(self.get_clock().now().nanoseconds * 1e-9 + math.pi),
            math.cos(self.get_clock().now().nanoseconds * 1e-9 + math.pi)
        ]
        msg.header.stamp = self.get_clock().now().to_msg()

        self.joint_state_publisher.publish(msg)
```

## Key Concepts Summary

- **URDF**: XML format for describing robot models in ROS
- **Links**: Rigid bodies that make up the robot structure
- **Joints**: Connections between links that define movement
- **Inertial Properties**: Mass and inertia for physics simulation
- **Humanoid Structure**: Bilateral symmetry with arms, legs, and torso

## Exercises

1. Create a URDF model for a simple humanoid robot with 12 degrees of freedom
2. Design appropriate joint limits for humanoid robot joints based on human anatomy
3. Calculate and assign inertial properties for different robot parts

## Quiz

1. What are the three main components of a URDF robot description?
2. Name the different joint types and their appropriate uses in humanoid robots.
3. Why are inertial properties important for URDF models?