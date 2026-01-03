---
title: "Bridging AI Logic to ROS Controllers"
sidebar_position: 2
---

# Bridging AI Logic to ROS Controllers

## Learning Objectives

By the end of this lesson, you will be able to:
- Design interfaces between AI decision-making systems and ROS controllers
- Implement bridge patterns for AI-to-controller communication
- Create control architectures that integrate AI reasoning with robot control
- Apply AI control strategies to humanoid robot applications

## Understanding the AI-Controller Bridge

### The Integration Challenge
In humanoid robotics, AI systems make high-level decisions while ROS controllers handle low-level execution. The bridge between these systems must:
- Translate abstract AI decisions into concrete control commands
- Provide feedback from controllers to AI systems
- Handle timing and synchronization requirements
- Maintain safety and reliability

### Bridge Architecture Components
1. **Decision Interface**: Receives high-level AI decisions
2. **Command Translator**: Converts decisions to control commands
3. **Controller Interface**: Communicates with ROS controllers
4. **State Monitor**: Provides feedback to AI systems
5. **Safety Manager**: Ensures safe operation during AI-Controller interaction

## Bridge Implementation Patterns

### Command Translation Pattern
```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
from geometry_msgs.msg import Twist
from sensor_msgs.msg import JointState
from builtin_interfaces.msg import Duration

class AIToControllerBridge(Node):
    def __init__(self):
        super().__init__('ai_controller_bridge')

        # AI decision input
        self.ai_decision_sub = self.create_subscription(
            String, 'ai/decision', self.ai_decision_callback, 10)

        # Controller interfaces
        self.cmd_vel_pub = self.create_publisher(Twist, 'cmd_vel', 10)
        self.joint_cmd_pub = self.create_publisher(JointState, 'joint_commands', 10)

        # State feedback
        self.joint_state_sub = self.create_subscription(
            JointState, 'joint_states', self.joint_state_callback, 10)
        self.imu_sub = self.create_subscription(
            Imu, 'imu/data', self.imu_callback, 10)

        # Bridge state
        self.current_joint_state = JointState()
        self.current_imu_data = Imu()

    def ai_decision_callback(self, msg):
        # Parse AI decision
        decision = self.parse_ai_decision(msg.data)

        # Translate decision to controller commands
        commands = self.translate_decision_to_commands(decision)

        # Execute commands
        self.execute_commands(commands)

    def parse_ai_decision(self, decision_string):
        # Parse decision string into structured decision
        # Example: "WALK_FORWARD_2M", "TURN_LEFT_90", "GRASP_OBJECT"
        return {
            'action': decision_string.split('_')[0],
            'parameters': self.extract_parameters(decision_string)
        }

    def translate_decision_to_commands(self, decision):
        # Convert AI decision to controller commands
        if decision['action'] == 'WALK':
            return self.create_walk_commands(decision['parameters'])
        elif decision['action'] == 'TURN':
            return self.create_turn_commands(decision['parameters'])
        elif decision['action'] == 'GRASP':
            return self.create_grasp_commands(decision['parameters'])
        else:
            return self.create_stop_commands()

    def execute_commands(self, commands):
        # Publish commands to appropriate controllers
        if 'cmd_vel' in commands:
            self.cmd_vel_pub.publish(commands['cmd_vel'])
        if 'joint_cmd' in commands:
            self.joint_cmd_pub.publish(commands['joint_cmd'])
```

## AI Decision Integration

### High-Level Decision Processing
```python
class AIDecisionProcessor:
    def __init__(self):
        self.behavior_library = {
            'WALK': self.process_walk_decision,
            'TURN': self.process_turn_decision,
            'GRASP': self.process_grasp_decision,
            'BALANCE': self.process_balance_decision
        }

    def process_decision(self, ai_output, robot_state):
        # Validate AI decision
        if not self.validate_decision(ai_output, robot_state):
            return self.create_safe_fallback()

        # Process decision through appropriate handler
        action = ai_output.get('action', 'STOP')
        if action in self.behavior_library:
            return self.behavior_library[action](ai_output, robot_state)
        else:
            return self.create_stop_commands()

    def process_walk_decision(self, ai_output, robot_state):
        # Convert walk decision to trajectory
        target_pose = ai_output.get('target_pose')
        walk_params = ai_output.get('walk_parameters', {})

        # Generate walking trajectory
        trajectory = self.generate_walk_trajectory(
            robot_state.current_pose,
            target_pose,
            walk_params
        )

        return {
            'trajectory': trajectory,
            'control_mode': 'walking'
        }
```

### State Feedback Integration
```python
class StateFeedbackProcessor:
    def __init__(self):
        self.state_history = []
        self.feedback_buffer = {}

    def update_robot_state(self, sensor_data):
        # Update internal state representation
        current_state = self.create_state_representation(sensor_data)

        # Add to history for AI feedback
        self.state_history.append(current_state)
        if len(self.state_history) > 100:  # Keep last 100 states
            self.state_history.pop(0)

        # Prepare feedback for AI system
        ai_feedback = self.create_ai_feedback(current_state)
        return ai_feedback

    def create_ai_feedback(self, current_state):
        # Create feedback structure for AI system
        return {
            'success': self.calculate_success(current_state),
            'progress': self.calculate_progress(current_state),
            'safety': self.calculate_safety(current_state),
            'efficiency': self.calculate_efficiency(current_state)
        }
```

## Controller Integration Patterns

### Joint Controller Bridge
```python
class JointControllerBridge(Node):
    def __init__(self):
        super().__init__('joint_controller_bridge')

        # AI decision input
        self.ai_joint_sub = self.create_subscription(
            JointTrajectory, 'ai/joint_trajectory', self.ai_joint_callback, 10)

        # Controller interface
        self.controller_cmd_pub = self.create_publisher(
            JointTrajectory, 'controller/joint_trajectory', 10)

        # State feedback
        self.joint_state_sub = self.create_subscription(
            JointState, 'joint_states', self.joint_state_callback, 10)

        # Safety validation
        self.safety_validator = JointSafetyValidator()

    def ai_joint_callback(self, msg):
        # Validate trajectory for safety
        if not self.safety_validator.validate_trajectory(msg):
            self.get_logger().error('Unsafe trajectory from AI system')
            return

        # Add safety constraints if needed
        safe_trajectory = self.safety_validator.apply_safety_constraints(msg)

        # Forward to controller
        self.controller_cmd_pub.publish(safe_trajectory)
```

### Balance Controller Bridge
```python
class BalanceControllerBridge(Node):
    def __init__(self):
        super().__init__('balance_controller_bridge')

        # AI decision input for balance
        self.ai_balance_sub = self.create_subscription(
            BalanceCommand, 'ai/balance_command', self.ai_balance_callback, 10)

        # Balance controller interface
        self.balance_cmd_pub = self.create_publisher(
            BalanceState, 'balance_controller/command', 10)

        # Sensor feedback
        self.imu_sub = self.create_subscription(Imu, 'imu/data', self.imu_callback, 10)
        self.ft_sub = self.create_subscription(
            WrenchStamped, 'force_torque', self.ft_callback, 10)

        # Balance controller
        self.balance_controller = AdvancedBalanceController()

    def ai_balance_callback(self, msg):
        # Process AI balance decision
        balance_state = self.balance_controller.process_balance_command(
            msg,
            self.current_imu_data,
            self.current_ft_data
        )

        # Publish to balance controller
        self.balance_cmd_pub.publish(balance_state)
```

## Safety Integration

### Safety Monitor Bridge
```python
class SafetyMonitorBridge(Node):
    def __init__(self):
        super().__init__('safety_monitor_bridge')

        # AI decision input
        self.ai_decision_sub = self.create_subscription(
            AICommand, 'ai/command', self.safety_checked_ai_callback, 10)

        # Safety system interface
        self.safety_pub = self.create_publisher(SafetyStatus, 'safety/status', 10)

        # Controller output
        self.controller_pub = self.create_publisher(
            RobotCommand, 'controller/command', 10)

        # Safety controller
        self.safety_controller = SafetyController()

    def safety_checked_ai_callback(self, msg):
        # Check safety of AI command
        safety_check = self.safety_controller.check_command_safety(msg)

        if safety_check.is_safe:
            # Forward safe command to controller
            self.controller_pub.publish(safety_check.safe_command)
            self.publish_safety_status(SafetyStatus.OK)
        else:
            # Execute safety fallback
            fallback_cmd = self.safety_controller.get_fallback_command()
            self.controller_pub.publish(fallback_cmd)
            self.publish_safety_status(safety_check.safety_status)
```

## Real-World Humanoid Robot Example

### Walking Controller Bridge
```python
class WalkingControllerBridge(Node):
    def __init__(self):
        super().__init__('walking_controller_bridge')

        # AI planning interface
        self.ai_plan_sub = self.create_subscription(
            WalkingPlan, 'ai/walking_plan', self.ai_plan_callback, 10)

        # Walking controller interface
        self.walk_cmd_pub = self.create_publisher(
            WalkCommand, 'walking_controller/command', 10)

        # State feedback
        self.odom_sub = self.create_subscription(
            Odometry, 'odom', self.odom_callback, 10)
        self.imu_sub = self.create_subscription(Imu, 'imu/data', self.imu_callback, 10)

        # Walking controller
        self.walking_controller = HumanoidWalkingController()

    def ai_plan_callback(self, msg):
        # Validate AI walking plan
        if not self.validate_walking_plan(msg):
            self.get_logger().error('Invalid walking plan from AI')
            return

        # Convert AI plan to walking commands
        walk_commands = self.convert_ai_plan_to_walk_commands(msg)

        # Execute walking with safety monitoring
        self.execute_walking_with_safety(walk_commands)

    def convert_ai_plan_to_walk_commands(self, ai_plan):
        # Convert high-level AI plan to detailed walking commands
        commands = []
        for step in ai_plan.steps:
            cmd = WalkCommand()
            cmd.step_type = step.type
            cmd.foot_position = step.foot_position
            cmd.foot_orientation = step.foot_orientation
            cmd.timing = step.timing
            cmd.support_switch = step.support_switch
            commands.append(cmd)

        return commands

    def execute_walking_with_safety(self, commands):
        # Execute walking commands with continuous safety monitoring
        for command in commands:
            # Check if command is safe to execute
            if self.is_command_safe(command):
                self.walk_cmd_pub.publish(command)
                # Wait for step completion or timeout
                if not self.wait_for_step_completion(timeout=2.0):
                    self.emergency_stop()
                    break
            else:
                self.emergency_stop()
                break
```

## Performance Optimization

### Asynchronous Processing
```python
import asyncio
from concurrent.futures import ThreadPoolExecutor

class AsyncAIBridge(Node):
    def __init__(self):
        super().__init__('async_ai_bridge')

        # Use thread pool for CPU-intensive AI processing
        self.executor = ThreadPoolExecutor(max_workers=2)

        # AI input
        self.ai_input_sub = self.create_subscription(
            AIInput, 'ai/input', self.async_ai_callback, 10)

    def async_ai_callback(self, msg):
        # Schedule AI processing in thread pool
        future = self.executor.submit(self.process_ai_decision, msg)
        future.add_done_callback(self.ai_processing_complete)

    def ai_processing_complete(self, future):
        try:
            commands = future.result()
            self.publish_commands(commands)
        except Exception as e:
            self.get_logger().error(f'AI processing failed: {e}')
            self.publish_fallback_command()
```

## Key Concepts Summary

- **Bridge Architecture**: Translates between AI decisions and controller commands
- **Command Translation**: Converts abstract decisions to concrete actions
- **State Feedback**: Provides controller feedback to AI systems
- **Safety Integration**: Ensures safe operation during AI-controller interaction
- **Performance**: Optimizes bridge for real-time operation

## Exercises

1. Design a bridge architecture for humanoid robot manipulation tasks
2. Create a safety monitoring system for AI-controller communication
3. Implement an asynchronous bridge for CPU-intensive AI processing

## Quiz

1. What are the main components of an AI-to-controller bridge?
2. Why is state feedback important in AI-controller integration?
3. How can you ensure safety when bridging AI decisions to robot controllers?