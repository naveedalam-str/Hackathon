---
title: "Message Definitions and Interfaces"
sidebar_position: 3
---

# Message Definitions and Interfaces

## Learning Objectives

By the end of this lesson, you will be able to:
- Define custom message types for humanoid robot applications
- Understand standard message types and their appropriate use
- Design message interfaces that follow ROS 2 conventions
- Apply message design principles to robot communication systems

## Standard Message Types

### Sensor Messages
ROS 2 provides standard message types for common sensors in humanoid robots:

**Joint State Messages**
```python
# sensor_msgs/msg/JointState
std_msgs/Header header
string[] name
float64[] position
float64[] velocity
float64[] effort
```

**IMU Messages**
```python
# sensor_msgs/msg/Imu
std_msgs/Header header
geometry_msgs/Quaternion orientation
float64[9] orientation_covariance
geometry_msgs/Vector3 angular_velocity
float64[9] angular_velocity_covariance
geometry_msgs/Vector3 linear_acceleration
float64[9] linear_acceleration_covariance
```

**Camera Messages**
```python
# sensor_msgs/msg/Image
std_msgs/Header header
uint32 height
uint32 width
string encoding
uint8 is_bigendian
uint32 step
uint8[] data
```

### Geometry Messages
For spatial relationships and movements:

**Pose Messages**
```python
# geometry_msgs/msg/Pose
geometry_msgs/Point position
geometry_msgs/Quaternion orientation
```

**Twist Messages**
```python
# geometry_msgs/msg/Twist
geometry_msgs/Vector3 linear
geometry_msgs/Vector3 angular
```

**Transform Messages**
```python
# geometry_msgs/msg/Transform
geometry_msgs/Vector3 translation
geometry_msgs/Quaternion rotation
```

## Custom Message Design

### When to Create Custom Messages
Create custom messages when:
- Standard messages don't capture your specific data requirements
- You need to group related data together
- You want to enforce specific data relationships
- You need humanoid-robot-specific information

### Custom Message Example: Humanoid Joint Command
```
# msg/HumanoidJointCommand.msg
std_msgs/Header header
string[] joint_names
float64[] positions
float64[] velocities
float64[] efforts
float64[] stiffness
float64[] damping
```

### Custom Message Example: Balance State
```
# msg/BalanceState.msg
std_msgs/Header header
float64 center_of_mass_x
float64 center_of_mass_y
float64 center_of_mass_z
float64 zero_moment_point_x
float64 zero_moment_point_y
float64[] support_polygon_x
float64[] support_polygon_y
float64 stability_margin
string balance_state  # "stable", "unstable", "falling"
```

### Creating Custom Messages
1. Create a `msg` directory in your package
2. Define your message in a `.msg` file
3. Update your `CMakeLists.txt` or `setup.py` to include the message
4. Build your package to generate the message interfaces

## Message Interface Design Principles

### Data Organization
- Group related data together in messages
- Use arrays for multiple similar elements
- Include metadata (header, timestamp, frame_id) when appropriate
- Consider message size and transmission frequency

### Naming Conventions
- Use descriptive, clear names
- Follow ROS 2 naming conventions
- Use consistent terminology across messages
- Include units in comments when not obvious

### Version Compatibility
- Design for forward compatibility
- Add new fields at the end of messages
- Use optional fields when appropriate
- Plan for message evolution

## Message Communication Patterns

### Sensor Data Pattern
```
[Raw Sensor] → [Sensor Node] → [sensor_msgs/Imu] → [Processing Node]
```

### Control Command Pattern
```
[Controller] → [custom_msgs/HumanoidCommand] → [Actuator Node]
```

### State Monitoring Pattern
```
[Robot] → [custom_msgs/RobotState] → [Monitor Node] → [GUI/Logger]
```

## Humanoid Robot Specific Message Examples

### Walking State Message
```
# msg/WalkingState.msg
std_msgs/Header header
string walking_state  # "standing", "stepping", "walking", "stopping"
float64 step_phase    # 0.0 to 1.0, where 0.0 is start of step
float64[] left_foot_position
float64[] right_foot_position
float64[] center_of_pressure
int32 current_support_foot  # 0=left, 1=right, 2=double
```

### Manipulation State Message
```
# msg/ManipulationState.msg
std_msgs/Header header
string manipulation_state  # "idle", "reaching", "grasping", "holding", "releasing"
string[] active_end_effectors
geometry_msgs/Pose[] end_effector_poses
float64[] gripper_positions
float64[] gripper_efforts
bool[] object_grasped
```

### Safety State Message
```
# msg/SafetyState.msg
std_msgs/Header header
bool emergency_stop
bool joint_limits_exceeded
bool balance_lost
bool collision_detected
string[] active_warnings
string[] active_errors
float64[] joint_temperatures
float64[] motor_currents
```

## Message Validation and Error Handling

### Input Validation
```python
def validate_joint_command(self, command):
    if len(command.joint_names) != len(command.positions):
        raise ValueError("Joint names and positions must have same length")

    for pos in command.positions:
        if pos < self.min_joint_limit or pos > self.max_joint_limit:
            raise ValueError(f"Joint position {pos} out of limits")

    return True
```

### Message Size Considerations
- Large messages can impact real-time performance
- Consider compression for image or point cloud data
- Use appropriate QoS settings for large messages
- Monitor bandwidth usage in multi-robot systems

## Standard Interfaces and Conventions

### Header Usage
Always include headers for:
- Timestamp: For synchronization and filtering
- Frame ID: For coordinate system identification
- Sequence number: For message ordering

### Frame Conventions
- Use consistent frame naming
- Follow REP-105 (Coordinate Frames for Mobile Platforms)
- Define base frames clearly
- Use tf2 for coordinate transformations

### Common Message Packages
- `std_msgs`: Basic data types
- `sensor_msgs`: Sensor data formats
- `geometry_msgs`: Geometric primitives
- `nav_msgs`: Navigation-specific messages
- `trajectory_msgs`: Trajectory definitions
- `actionlib_msgs`: Action interface messages

## Message Design for Humanoid Applications

### Humanoid-Specific Considerations
- Bilateral symmetry (left/right pairs)
- Multiple support points (bipedal walking)
- Balance and stability information
- Multi-modal sensing requirements
- Complex kinematic chains

### Performance Optimization
- Minimize message size for real-time applications
- Use appropriate data types (float32 vs float64)
- Consider message frequency and timing
- Balance information content with performance

## Key Concepts Summary

- **Standard Messages**: Use existing types when possible
- **Custom Messages**: Create when standard types don't meet requirements
- **Design Principles**: Organize data logically, use clear naming
- **Humanoid Specific**: Consider robot-specific requirements and constraints

## Exercises

1. Design a custom message for humanoid robot gait state
2. Create a message interface for a humanoid robot's safety system
3. Explain how you would optimize message design for real-time balance control

## Quiz

1. What are the benefits of using standard message types?
2. When should you create a custom message type?
3. Name three elements that should be included in most message definitions.