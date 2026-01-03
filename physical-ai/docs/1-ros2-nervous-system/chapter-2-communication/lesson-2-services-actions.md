---
title: "Services and Actions - Command & Control"
sidebar_position: 2
---

# Services and Actions - Command & Control

## Learning Objectives

By the end of this lesson, you will be able to:
- Implement ROS 2 services for request-response communication in humanoid robots
- Design and create ROS 2 actions for goal-oriented behaviors
- Choose between services and actions based on robot control requirements
- Apply command and control patterns to humanoid robot applications

## Services for Request-Response Communication

### Understanding Services
Services in ROS 2 provide synchronous request-response communication, similar to direct neural pathways that provide immediate responses. They're ideal for:
- Querying robot state
- Requesting specific actions with immediate results
- Configuration changes
- Synchronous operations

### Service Implementation Structure
```python
import rclpy
from rclpy.node import Node
from example_interfaces.srv import SetBool, Trigger

class HumanoidController(Node):
    def __init__(self):
        super().__init__('humanoid_controller')

        # Service servers
        self.enable_service = self.create_service(
            SetBool, 'robot/enable', self.enable_callback)
        self.reset_service = self.create_service(
            Trigger, 'robot/reset', self.reset_callback)

    def enable_callback(self, request, response):
        # Process enable/disable request
        if request.data:
            self.get_logger().info('Robot enabled')
            response.success = True
            response.message = 'Robot enabled successfully'
        else:
            self.get_logger().info('Robot disabled')
            response.success = True
            response.message = 'Robot disabled successfully'

        return response

    def reset_callback(self, request, response):
        # Reset robot to safe state
        self.reset_robot()
        response.success = True
        response.message = 'Robot reset completed'
        return response
```

### Service Client Implementation
```python
class RobotCommander(Node):
    def __init__(self):
        super().__init__('robot_commander')
        self.enable_client = self.create_client(SetBool, 'robot/enable')

    def enable_robot(self, enable):
        while not self.enable_client.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('Service not available, waiting again...')

        request = SetBool.Request()
        request.data = enable
        future = self.enable_client.call_async(request)
        rclpy.spin_until_future_complete(self, future)
        return future.result()
```

## Actions for Goal-Oriented Behaviors

### Understanding Actions
Actions provide asynchronous goal-feedback-result communication for long-running operations, similar to complex motor programs with continuous feedback. They're ideal for:
- Walking to a location
- Executing complex manipulation tasks
- Running calibration sequences
- Performing diagnostic procedures

### Action Implementation Structure
```python
import rclpy
from rclpy.action import ActionServer, GoalResponse, CancelResponse
from rclpy.callback_groups import ReentrantCallbackGroup
from rclpy.executors import MultiThreadedExecutor
from nav2_msgs.action import NavigateToPose

class HumanoidWalkController(Node):
    def __init__(self):
        super().__init__('humanoid_walk_controller')

        # Action server
        self._action_server = ActionServer(
            self,
            NavigateToPose,
            'walk_to_pose',
            execute_callback=self.execute_walk_callback,
            goal_callback=self.goal_callback,
            cancel_callback=self.cancel_callback,
            callback_group=ReentrantCallbackGroup())

    def goal_callback(self, goal_request):
        # Accept or reject goal
        return GoalResponse.ACCEPT

    def cancel_callback(self, goal_handle):
        # Accept or reject cancel request
        return CancelResponse.ACCEPT

    def execute_walk_callback(self, goal_handle):
        # Execute the walking goal with feedback
        feedback_msg = NavigateToPose.Feedback()
        result = NavigateToPose.Result()

        # Simulate walking progress
        for i in range(100):
            if goal_handle.is_cancel_requested:
                goal_handle.canceled()
                result.error_code = -1
                return result

            # Update feedback
            feedback_msg.current_pose = self.get_current_pose()
            feedback_msg.distance_remaining = self.calculate_distance_remaining(
                goal_handle.request.pose)

            goal_handle.publish_feedback(feedback_msg)

            # Simulate walking
            self.move_towards_goal(goal_handle.request.pose)
            time.sleep(0.1)

        goal_handle.succeed()
        result.result = feedback_msg.current_pose
        return result
```

## When to Use Services vs Actions

### Use Services When:
- Operation completes quickly (milliseconds to seconds)
- Synchronous response is needed
- Simple request-response pattern
- No intermediate feedback required
- Operation is atomic (all-or-nothing)

**Examples**:
- Enable/disable robot
- Get current joint positions
- Set configuration parameters
- Trigger calibration

### Use Actions When:
- Operation takes a long time (seconds to minutes)
- Progress feedback is needed
- Operation can be canceled
- Multiple intermediate states
- Asynchronous execution is preferred

**Examples**:
- Walking to a location
- Executing a manipulation sequence
- Running diagnostics
- Performing complex calibration

## Command and Control Patterns

### Emergency Stop Pattern
```python
# Service for immediate emergency stop
def emergency_stop_callback(self, request, response):
    self.get_logger().info('EMERGENCY STOP ACTIVATED')
    self.stop_all_motors()
    self.set_safe_position()
    response.success = True
    response.message = 'Emergency stop executed'
    return response
```

### Multi-Stage Command Pattern
```python
# Action for complex multi-stage operations
def execute_manipulation_callback(self, goal_handle):
    feedback_msg = Manipulation.Feedback()

    # Stage 1: Move to pre-grasp position
    feedback_msg.stage = "Moving to pre-grasp"
    goal_handle.publish_feedback(feedback_msg)
    self.move_to_pre_grasp(goal_handle.request.target)

    # Stage 2: Execute grasp
    feedback_msg.stage = "Executing grasp"
    goal_handle.publish_feedback(feedback_msg)
    self.execute_grasp(goal_handle.request.target)

    # Stage 3: Lift object
    feedback_msg.stage = "Lifting object"
    goal_handle.publish_feedback(feedback_msg)
    self.lift_object()

    goal_handle.succeed()
    result = Manipulation.Result()
    result.success = True
    return result
```

## Nervous System Analogies

### Direct Neural Pathways (Services)
- **Simple reflexes**: Quick, direct responses (like service calls)
- **Motor commands**: Direct activation of specific muscles
- **Status checks**: Immediate feedback on system state
- **Synchronous**: Response required before proceeding

### Complex Motor Programs (Actions)
- **Walking**: Complex sequence with continuous feedback
- **Reaching**: Multi-stage movement with intermediate states
- **Speaking**: Coordinated sequence of muscle activations
- **Asynchronous**: Can proceed while other activities occur

## Humanoid Robot Command Examples

### Walking Action Server
```python
class WalkingActionServer(Node):
    def __init__(self):
        super().__init__('walking_action_server')
        self._action_server = ActionServer(
            self,
            WalkToGoal,
            'walking/goal',
            execute_callback=self.execute_walk_callback)

    def execute_walk_callback(self, goal_handle):
        result = WalkToGoal.Result()

        # Validate goal
        if not self.is_walkable(goal_handle.request.target):
            goal_handle.abort()
            result.success = False
            result.message = "Goal not walkable"
            return result

        # Execute walking with continuous feedback
        while not self.is_at_goal(goal_handle.request.target):
            if goal_handle.is_cancel_requested:
                self.stop_walking()
                goal_handle.canceled()
                result.success = False
                result.message = "Walk canceled"
                return result

            # Publish feedback
            feedback = WalkToGoal.Feedback()
            feedback.current_position = self.get_robot_position()
            feedback.remaining_distance = self.calculate_remaining_distance(
                goal_handle.request.target)
            goal_handle.publish_feedback(feedback)

            # Take a step
            self.take_step_towards(goal_handle.request.target)

        goal_handle.succeed()
        result.success = True
        result.message = "Walk completed successfully"
        return result
```

### Service for Joint Control
```python
def set_joint_positions_callback(self, request, response):
    try:
        # Validate joint positions
        if not self.validate_joint_positions(request.positions):
            response.success = False
            response.message = "Invalid joint positions"
            return response

        # Move joints to requested positions
        self.move_joints_to_position(request.positions)

        response.success = True
        response.message = "Joints moved successfully"
    except Exception as e:
        response.success = False
        response.message = f"Error moving joints: {str(e)}"

    return response
```

## Best Practices for Command and Control

### Service Best Practices
- Keep service calls fast (under 1 second if possible)
- Validate inputs before processing
- Handle errors gracefully
- Use appropriate service types
- Consider thread safety for concurrent access

### Action Best Practices
- Provide meaningful feedback during execution
- Implement proper cancellation handling
- Break complex tasks into manageable steps
- Monitor execution and handle failures
- Use appropriate QoS settings for goal/result communication

## Key Concepts Summary

- **Services**: Synchronous request-response for quick operations
- **Actions**: Asynchronous goal-feedback-result for long-running operations
- **Pattern Selection**: Choose based on timing, feedback, and cancellation needs
- **Humanoid Applications**: Different patterns for different control requirements

## Exercises

1. Design a service interface for a humanoid robot's safety system
2. Create an action definition for a complex manipulation task
3. Explain when you would use a service vs. an action for a specific robot behavior

## Quiz

1. What is the main difference between services and actions in ROS 2?
2. When would you choose an action over a service for robot control?
3. Name three elements of an action interface.