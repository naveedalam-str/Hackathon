---
title: "Links, Joints, Frames, and TF Concepts"
sidebar_position: 4
---

# Links, Joints, Frames, and TF Concepts

## Learning Objectives

By the end of this lesson, you will be able to:
- Understand the relationship between links, joints, frames, and transforms
- Implement TF (Transform) systems for humanoid robot coordinate management
- Create and maintain coordinate frame trees for complex humanoid robots
- Apply TF concepts to robot perception, navigation, and manipulation

## Understanding Frames and Transforms

### What are Frames and TF?
TF (Transform) is ROS's system for tracking coordinate frame relationships over time. In humanoid robotics, TF is essential for:
- Maintaining relationships between robot parts
- Converting data between different coordinate systems
- Enabling perception, navigation, and manipulation tasks
- Supporting multi-sensor integration

### The Relationship Between Components
- **Links**: Physical rigid bodies in URDF (e.g., arm, leg, torso)
- **Joints**: Connections between links that define movement
- **Frames**: Coordinate systems attached to links
- **Transforms**: Mathematical relationships between frames

## TF Tree Structure

### Hierarchical Frame Organization
For a humanoid robot, the TF tree typically looks like:
```
map (world frame)
└── odom (odometry frame)
    └── base_link (robot's base frame)
        ├── torso_link
        ├── head_link
        ├── left_shoulder_link
        │   ├── left_elbow_link
        │   └── left_hand_link
        ├── right_shoulder_link
        │   ├── right_elbow_link
        │   └── right_hand_link
        ├── left_hip_link
        │   ├── left_knee_link
        │   └── left_foot_link
        └── right_hip_link
            ├── right_knee_link
            └── right_foot_link
```

### Frame Naming Conventions
- Use descriptive names that indicate purpose
- Follow ROS naming conventions (lowercase, underscores)
- Be consistent across the robot
- Use meaningful prefixes for clarity

## TF Implementation in ROS 2

### TF Broadcaster
```python
import rclpy
from rclpy.node import Node
from tf2_ros import TransformBroadcaster
from geometry_msgs.msg import TransformStamped
import math

class HumanoidTFBroadcaster(Node):
    def __init__(self):
        super().__init__('humanoid_tf_broadcaster')

        # Create transform broadcaster
        self.tf_broadcaster = TransformBroadcaster(self)

        # Timer for broadcasting transforms
        self.timer = self.create_timer(0.05, self.broadcast_transforms)

    def broadcast_transforms(self):
        # Get current time
        now = self.get_clock().now().to_msg()

        # Example: Broadcasting head movement
        t = TransformStamped()
        t.header.stamp = now
        t.header.frame_id = 'torso_link'
        t.child_frame_id = 'head_link'

        # Calculate head movement (nodding)
        angle = math.sin(self.get_clock().now().nanoseconds * 1e-9) * 0.2
        t.transform.translation.x = 0.0
        t.transform.translation.y = 0.0
        t.transform.translation.z = 0.3
        t.transform.rotation.x = 0.0
        t.transform.rotation.y = math.sin(angle/2.0)
        t.transform.rotation.z = 0.0
        t.transform.rotation.w = math.cos(angle/2.0)

        # Send transform
        self.tf_broadcaster.sendTransform(t)

        # Broadcast other transforms similarly...
        self.broadcast_arm_transforms(now)
        self.broadcast_leg_transforms(now)

    def broadcast_arm_transforms(self, timestamp):
        # Example: Left arm movement
        t = TransformStamped()
        t.header.stamp = timestamp
        t.header.frame_id = 'torso_link'
        t.child_frame_id = 'left_shoulder_link'

        # Fixed transform for shoulder position
        t.transform.translation.x = -0.15  # Left side
        t.transform.translation.y = 0.0
        t.transform.translation.z = 0.8   # Shoulder height
        t.transform.rotation.x = 0.0
        t.transform.rotation.y = 0.0
        t.transform.rotation.z = 0.0
        t.transform.rotation.w = 1.0

        self.tf_broadcaster.sendTransform(t)

        # Elbow transform (moving)
        t.child_frame_id = 'left_elbow_link'
        t.transform.translation.x = 0.0
        t.transform.translation.y = -0.2  # Arm length
        t.transform.translation.z = 0.0
        # Calculate elbow rotation based on joint angles
        elbow_angle = math.sin(self.get_clock().now().nanoseconds * 1e-9 + math.pi/4)
        t.transform.rotation.x = 0.0
        t.transform.rotation.y = 0.0
        t.transform.rotation.z = math.sin(elbow_angle/2.0)
        t.transform.rotation.w = math.cos(elbow_angle/2.0)

        self.tf_broadcaster.sendTransform(t)

    def broadcast_leg_transforms(self, timestamp):
        # Similar implementation for leg transforms
        pass
```

### TF Listener
```python
import rclpy
from rclpy.node import Node
from tf2_ros import TransformListener, Buffer
from geometry_msgs.msg import PointStamped
import tf2_geometry_msgs

class HumanoidTFListener(Node):
    def __init__(self):
        super().__init__('humanoid_tf_listener')

        # Create TF buffer and listener
        self.tf_buffer = Buffer()
        self.tf_listener = TransformListener(self.tf_buffer, self)

        # Timer for TF operations
        self.timer = self.create_timer(0.1, self.process_tf_data)

    def process_tf_data(self):
        try:
            # Look up transform from head to base
            transform = self.tf_buffer.lookup_transform(
                'base_link',
                'head_link',
                rclpy.time.Time())  # Latest available

            # Process the transform
            self.get_logger().info(
                f'Head position relative to base: '
                f'x={transform.transform.translation.x:.2f}, '
                f'y={transform.transform.translation.y:.2f}, '
                f'z={transform.transform.translation.z:.2f}')

        except Exception as e:
            self.get_logger().warn(f'Transform lookup failed: {e}')

    def transform_point_to_frame(self, point, target_frame):
        # Transform a point from one frame to another
        point_stamped = PointStamped()
        point_stamped.header.frame_id = 'sensor_frame'  # Original frame
        point_stamped.header.stamp = self.get_clock().now().to_msg()
        point_stamped.point.x = point.x
        point_stamped.point.y = point.y
        point_stamped.point.z = point.z

        try:
            # Transform to target frame
            transformed_point = self.tf_buffer.transform(
                point_stamped,
                target_frame,
                timeout=rclpy.duration.Duration(seconds=1.0))
            return transformed_point.point
        except Exception as e:
            self.get_logger().warn(f'Point transformation failed: {e}')
            return None
```

## TF for Humanoid Robot Applications

### Perception Tasks
```python
class PerceptionTFManager(Node):
    def __init__(self):
        super().__init__('perception_tf_manager')
        self.tf_buffer = Buffer()
        self.tf_listener = TransformListener(self.tf_buffer, self)

        # Camera and sensor subscribers
        self.camera_sub = self.create_subscription(
            Image, 'camera/image_raw', self.camera_callback, 10)

    def camera_callback(self, msg):
        try:
            # Get transform from camera to base
            cam_to_base = self.tf_buffer.lookup_transform(
                'base_link', 'camera_link', msg.header.stamp)

            # Use transform for 3D reconstruction
            self.process_3d_data(cam_to_base)

        except Exception as e:
            self.get_logger().warn(f'Perception TF error: {e}')
```

### Navigation Tasks
```python
class NavigationTFManager(Node):
    def __init__(self):
        super().__init__('navigation_tf_manager')
        self.tf_buffer = Buffer()
        self.tf_listener = TransformListener(self.tf_buffer, self)

    def get_robot_pose_in_map(self):
        try:
            # Get transform from map to base
            transform = self.tf_buffer.lookup_transform(
                'map', 'base_link', rclpy.time.Time())

            return {
                'x': transform.transform.translation.x,
                'y': transform.transform.translation.y,
                'z': transform.transform.translation.z,
                'orientation': transform.transform.rotation
            }
        except Exception as e:
            self.get_logger().warn(f'Navigation TF error: {e}')
            return None
```

### Manipulation Tasks
```python
class ManipulationTFManager(Node):
    def __init__(self):
        super().__init__('manipulation_tf_manager')
        self.tf_buffer = Buffer()
        self.tf_listener = TransformListener(self.tf_buffer, self)

    def calculate_grasp_pose(self, object_pose_in_camera, hand_frame='left_hand_link'):
        try:
            # Transform object pose from camera frame to base frame
            object_pose_stamped = PoseStamped()
            object_pose_stamped.header.frame_id = 'camera_link'
            object_pose_stamped.header.stamp = self.get_clock().now().to_msg()
            object_pose_stamped.pose = object_pose_in_camera

            object_in_base = self.tf_buffer.transform(
                object_pose_stamped, 'base_link')

            # Calculate grasp pose relative to hand
            hand_to_object = self.tf_buffer.lookup_transform(
                hand_frame, 'base_link', rclpy.time.Time())

            # Calculate grasp transformation
            grasp_pose = self.calculate_grasp_transformation(
                object_in_base.pose, hand_to_object)

            return grasp_pose

        except Exception as e:
            self.get_logger().warn(f'Manipulation TF error: {e}')
            return None
```

## Advanced TF Concepts

### Static Transforms
Static transforms are constant and don't change over time:

```python
from tf2_ros import StaticTransformBroadcaster

class StaticTFManager(Node):
    def __init__(self):
        super().__init__('static_tf_manager')

        # Static transform broadcaster for fixed relationships
        self.static_broadcaster = StaticTransformBroadcaster(self)

        # Publish static transforms once
        self.publish_static_transforms()

    def publish_static_transforms(self):
        # Example: Sensor mount on robot
        t = TransformStamped()
        t.header.stamp = self.get_clock().now().to_msg()
        t.header.frame_id = 'head_link'
        t.child_frame_id = 'camera_link'
        t.transform.translation.x = 0.1  # 10cm in front of head
        t.transform.translation.y = 0.0
        t.transform.translation.z = 0.05  # 5cm above center
        t.transform.rotation.x = 0.0
        t.transform.rotation.y = 0.0
        t.transform.rotation.z = 0.0
        t.transform.rotation.w = 1.0

        self.static_broadcaster.sendTransform(t)
```

### TF Time Management
```python
class TFWitTimeManager(Node):
    def __init__(self):
        super().__init__('tf_with_time_manager')
        self.tf_buffer = Buffer()
        self.tf_listener = TransformListener(self.tf_buffer, self)

    def get_past_transform(self, target_time):
        try:
            # Get transform at specific time in the past
            transform = self.tf_buffer.lookup_transform(
                'base_link', 'head_link',
                target_time - rclpy.duration.Duration(seconds=1.0))
            return transform
        except Exception as e:
            self.get_logger().warn(f'Past transform error: {e}')
            return None

    def get_extrapolated_transform(self):
        try:
            # Get transform with extrapolation (if needed)
            transform = self.tf_buffer.lookup_transform(
                'base_link', 'head_link',
                rclpy.time.Time(),
                timeout=rclpy.duration.Duration(seconds=0.1))
            return transform
        except Exception as e:
            self.get_logger().warn(f'Extrapolation error: {e}')
            return None
```

## TF Best Practices for Humanoid Robots

### Frame Design Principles
1. **Consistency**: Use consistent naming and orientation conventions
2. **Hierarchy**: Maintain a clear parent-child relationship tree
3. **Stability**: Ensure transforms are updated at appropriate rates
4. **Accuracy**: Use precise transforms for safety-critical applications

### Performance Considerations
- Use static transforms for fixed relationships
- Update dynamic transforms at appropriate frequencies
- Limit the number of transforms being published
- Use appropriate buffer sizes for historical data

### Safety Considerations
- Validate transforms for reasonable values
- Implement timeouts for transform lookups
- Handle transform failures gracefully
- Monitor TF tree health

## TF Tools and Debugging

### TF Visualization
```bash
# View TF tree
ros2 run tf2_tools view_frames

# Echo specific transform
ros2 run tf2_ros tf2_echo base_link head_link

# View TF in RViz2
ros2 run rviz2 rviz2
```

### TF Monitoring
```python
class TFMonitor(Node):
    def __init__(self):
        super().__init__('tf_monitor')
        self.tf_buffer = Buffer()
        self.tf_listener = TransformListener(self.tf_buffer, self)

        # Timer to check TF health
        self.timer = self.create_timer(1.0, self.check_tf_health)

    def check_tf_health(self):
        try:
            # Test critical transforms
            self.tf_buffer.lookup_transform('base_link', 'left_foot_link', rclpy.time.Time())
            self.tf_buffer.lookup_transform('base_link', 'right_foot_link', rclpy.time.Time())
            self.get_logger().info('TF tree healthy')
        except Exception as e:
            self.get_logger().error(f'TF tree issue: {e}')
```

## Key Concepts Summary

- **Frames**: Coordinate systems attached to robot parts
- **Transforms**: Mathematical relationships between frames
- **TF Tree**: Hierarchical structure of frame relationships
- **TF Broadcaster**: Publishes transform data
- **TF Listener**: Subscribes and queries transform data
- **Static vs Dynamic**: Fixed vs changing transforms

## Exercises

1. Design a TF tree for a humanoid robot with 20 joints
2. Implement TF broadcasters for all moving joints
3. Create a TF listener that calculates end-effector position in world coordinates

## Quiz

1. What is the difference between TF broadcaster and listener?
2. Why is the TF tree important for humanoid robot applications?
3. When should you use static vs dynamic transforms?