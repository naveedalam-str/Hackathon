# Physical AI: ROS 2 Textbook for Humanoid Robotics

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator. It hosts educational content for robotics students, AI engineers, and developers learning ROS 2 through the lens of humanoid robotics.

## About This Project

This site contains comprehensive educational materials focused on ROS 2 development for humanoid robots. The content is structured as progressive modules that build from fundamental concepts to advanced applications, using the "robotic nervous system" analogy to explain ROS 2 architecture and functionality.

## Current Content

### ROS 2 Textbook Module 1: The Robotic Nervous System
A complete educational module covering:
- ROS 2 fundamentals and architecture
- Communication primitives (Topics, Services, Actions)
- Python-based intelligent agents
- Robot description (URDF) and coordinate management (TF)
- Safety-critical QoS policies for humanoid applications

## Installation

```bash
yarn
```

## Local Development

```bash
yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true yarn deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
