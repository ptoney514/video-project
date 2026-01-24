// CheckmarkPop component - SVG stroke animation + scale bounce
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { colors } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface CheckmarkPopProps {
  startFrame?: number;
  x?: number;
  y?: number;
  size?: number;
  color?: string;
  backgroundColor?: string;
  strokeWidth?: number;
}

export const CheckmarkPop: React.FC<CheckmarkPopProps> = ({
  startFrame = 0,
  x = 0,
  y = 0,
  size = 40,
  color = colors.white,
  backgroundColor = colors.accent,
  strokeWidth = 3,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Circle scale animation with bounce
  const circleProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 30,
  });

  // Checkmark stroke animation (starts after circle)
  const checkDelay = 15;
  const checkProgress = spring({
    frame: Math.max(0, localFrame - checkDelay),
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 20,
  });

  // Calculate checkmark path length for stroke animation
  const checkmarkPathLength = 30; // Approximate path length
  const strokeDashoffset = interpolate(
    checkProgress,
    [0, 1],
    [checkmarkPathLength, 0]
  );

  const scale = interpolate(circleProgress, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale})`,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40">
        {/* Background circle */}
        <circle
          cx="20"
          cy="20"
          r="18"
          fill={backgroundColor}
          opacity={circleProgress}
        />

        {/* Checkmark */}
        <path
          d="M12 20 L17 25 L28 14"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          strokeDasharray={checkmarkPathLength}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
    </div>
  );
};
