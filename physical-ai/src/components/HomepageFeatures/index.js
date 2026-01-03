import React from 'react';
import clsx from 'clsx';
import styles from './HomepageFeatures.module.css';

const FeatureList = [
  {
    title: 'ROS 2 Fundamentals',
    Svg: '/img/robot-hero.svg',
    description: (
      <>
        Comprehensive guide to ROS 2 architecture, communication patterns, and middleware concepts
        essential for humanoid robotics development.
      </>
    ),
  },
  {
    title: 'AI Integration',
    Svg: '/img/robot-hero.svg',
    description: (
      <>
        Learn how to bridge artificial intelligence with ROS 2 controllers for intelligent robot behavior
        and decision-making capabilities.
      </>
    ),
  },
  {
    title: 'Simulation & Perception',
    Svg: '/img/robot-hero.svg',
    description: (
      <>
        Master physics simulation with Gazebo and Unity, and develop perception systems using
        synthetic data generation for robust robot operation.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <img src={Svg} className={styles.featureSvg} alt={title} />
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}