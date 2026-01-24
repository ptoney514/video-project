// Hook for staggered animations across multiple items
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { SPRING_CONFIGS } from '../lib/springs';

interface StaggeredAnimationOptions {
  itemCount: number;
  staggerDelayFrames?: number;
  animationDurationFrames?: number;
  startFrame?: number;
  springConfig?: keyof typeof SPRING_CONFIGS;
}

interface StaggeredAnimationResult {
  getItemOpacity: (index: number) => number;
  getItemScale: (index: number) => number;
  getItemTranslateY: (index: number) => number;
  getItemProgress: (index: number) => number;
  isItemVisible: (index: number) => boolean;
}

export function useStaggeredAnimation({
  staggerDelayFrames = 8,
  animationDurationFrames = 30,
  startFrame = 0,
  springConfig = 'bouncy',
}: StaggeredAnimationOptions): StaggeredAnimationResult {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const getItemStartFrame = (index: number): number => {
    return startFrame + index * staggerDelayFrames;
  };

  const getItemProgress = (index: number): number => {
    const itemStart = getItemStartFrame(index);
    const localFrame = frame - itemStart;

    if (localFrame < 0) return 0;

    return spring({
      frame: localFrame,
      fps,
      config: SPRING_CONFIGS[springConfig],
      durationInFrames: animationDurationFrames,
    });
  };

  const getItemOpacity = (index: number): number => {
    const progress = getItemProgress(index);
    return interpolate(progress, [0, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  };

  const getItemScale = (index: number): number => {
    const progress = getItemProgress(index);
    return interpolate(progress, [0, 1], [0.8, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  };

  const getItemTranslateY = (index: number): number => {
    const progress = getItemProgress(index);
    return interpolate(progress, [0, 1], [30, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  };

  const isItemVisible = (index: number): boolean => {
    return frame >= getItemStartFrame(index);
  };

  return {
    getItemOpacity,
    getItemScale,
    getItemTranslateY,
    getItemProgress,
    isItemVisible,
  };
}

// Hook for a single item with entry/exit animation
interface SingleAnimationOptions {
  entryStartFrame?: number;
  entryDuration?: number;
  exitStartFrame?: number;
  exitDuration?: number;
  springConfig?: keyof typeof SPRING_CONFIGS;
}

export function useSingleAnimation({
  entryStartFrame = 0,
  entryDuration = 30,
  exitStartFrame,
  exitDuration = 20,
  springConfig = 'smooth',
}: SingleAnimationOptions) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entry animation
  const entryLocalFrame = frame - entryStartFrame;
  const entryProgress =
    entryLocalFrame < 0
      ? 0
      : spring({
          frame: entryLocalFrame,
          fps,
          config: SPRING_CONFIGS[springConfig],
          durationInFrames: entryDuration,
        });

  // Exit animation (optional)
  let exitProgress = 0;
  if (exitStartFrame !== undefined) {
    const exitLocalFrame = frame - exitStartFrame;
    exitProgress =
      exitLocalFrame < 0
        ? 0
        : interpolate(exitLocalFrame, [0, exitDuration], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
  }

  // Combined opacity
  const opacity = interpolate(entryProgress, [0, 1], [0, 1]) * (1 - exitProgress);

  // Scale with bounce on entry
  const scale = interpolate(entryProgress, [0, 1], [0.9, 1]);

  // Translate Y for slide-up effect
  const translateY = interpolate(entryProgress, [0, 1], [20, 0]);

  return {
    opacity,
    scale,
    translateY,
    entryProgress,
    exitProgress,
    isVisible: entryProgress > 0 && exitProgress < 1,
  };
}
