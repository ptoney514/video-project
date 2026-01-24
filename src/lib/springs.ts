// Spring configurations for natural animations
import { spring, SpringConfig } from 'remotion';

// Pre-defined spring configs
export const SPRING_CONFIGS = {
  // Smooth - good for general reveals and fades
  smooth: {
    damping: 20,
    mass: 1,
    stiffness: 100,
    overshootClamping: false,
  } satisfies SpringConfig,

  // Snappy - good for quick UI interactions
  snappy: {
    damping: 15,
    mass: 0.8,
    stiffness: 200,
    overshootClamping: false,
  } satisfies SpringConfig,

  // Bouncy - good for celebration effects and emphasis
  bouncy: {
    damping: 8,
    mass: 1,
    stiffness: 150,
    overshootClamping: false,
  } satisfies SpringConfig,

  // Gentle - good for slow, elegant reveals
  gentle: {
    damping: 30,
    mass: 1.2,
    stiffness: 80,
    overshootClamping: false,
  } satisfies SpringConfig,

  // Quick - good for fast responsive animations
  quick: {
    damping: 25,
    mass: 0.5,
    stiffness: 300,
    overshootClamping: false,
  } satisfies SpringConfig,

  // Heavy - good for large objects or dramatic reveals
  heavy: {
    damping: 35,
    mass: 2,
    stiffness: 120,
    overshootClamping: false,
  } satisfies SpringConfig,
} as const;

// Helper to create a spring with custom fps
export function createSpring({
  frame,
  fps,
  config = SPRING_CONFIGS.smooth,
  from = 0,
  to = 1,
  durationInFrames,
  delay = 0,
}: {
  frame: number;
  fps: number;
  config?: SpringConfig;
  from?: number;
  to?: number;
  durationInFrames?: number;
  delay?: number;
}): number {
  const adjustedFrame = Math.max(0, frame - delay);

  const springValue = spring({
    frame: adjustedFrame,
    fps,
    config,
    durationInFrames,
  });

  return from + (to - from) * springValue;
}

// Common animation patterns
export function fadeIn(frame: number, fps: number, delay = 0): number {
  return createSpring({
    frame,
    fps,
    config: SPRING_CONFIGS.smooth,
    from: 0,
    to: 1,
    delay,
  });
}

export function fadeOut(frame: number, fps: number, startFrame: number, duration: number): number {
  if (frame < startFrame) return 1;
  const progress = (frame - startFrame) / duration;
  return Math.max(0, 1 - progress);
}

export function scaleIn(frame: number, fps: number, delay = 0): number {
  return createSpring({
    frame,
    fps,
    config: SPRING_CONFIGS.bouncy,
    from: 0,
    to: 1,
    delay,
  });
}

export function slideInFromLeft(frame: number, fps: number, distance = 100, delay = 0): number {
  const progress = createSpring({
    frame,
    fps,
    config: SPRING_CONFIGS.snappy,
    from: 0,
    to: 1,
    delay,
  });
  return -distance * (1 - progress);
}

export function slideInFromRight(frame: number, fps: number, distance = 100, delay = 0): number {
  const progress = createSpring({
    frame,
    fps,
    config: SPRING_CONFIGS.snappy,
    from: 0,
    to: 1,
    delay,
  });
  return distance * (1 - progress);
}

export function slideInFromBottom(frame: number, fps: number, distance = 100, delay = 0): number {
  const progress = createSpring({
    frame,
    fps,
    config: SPRING_CONFIGS.snappy,
    from: 0,
    to: 1,
    delay,
  });
  return distance * (1 - progress);
}

export function slideInFromTop(frame: number, fps: number, distance = 100, delay = 0): number {
  const progress = createSpring({
    frame,
    fps,
    config: SPRING_CONFIGS.snappy,
    from: 0,
    to: 1,
    delay,
  });
  return -distance * (1 - progress);
}

export function bounce(frame: number, fps: number, delay = 0): number {
  return createSpring({
    frame,
    fps,
    config: SPRING_CONFIGS.bouncy,
    from: 0,
    to: 1,
    delay,
  });
}

// Stagger helper for multiple items
export function getStaggerDelay(index: number, staggerAmount = 5): number {
  return index * staggerAmount;
}
