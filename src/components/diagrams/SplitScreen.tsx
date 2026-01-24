// SplitScreen component - 50/50 layout for code + visual
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { colors } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface SplitScreenProps {
  startFrame?: number;
  leftContent: React.ReactNode;
  rightContent: React.ReactNode;
  leftLabel?: string;
  rightLabel?: string;
  splitRatio?: number; // 0.5 = 50/50
  gap?: number;
  animateIn?: 'slide' | 'fade' | 'both';
}

export const SplitScreen: React.FC<SplitScreenProps> = ({
  startFrame = 0,
  leftContent,
  rightContent,
  leftLabel,
  rightLabel,
  splitRatio = 0.5,
  gap = 40,
  animateIn = 'both',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Left panel animation
  const leftProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 45,
  });

  // Right panel animation (slightly delayed)
  const rightProgress = spring({
    frame: Math.max(0, localFrame - 10),
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 45,
  });

  // Calculate animations based on type
  const getLeftStyle = () => {
    const baseStyle: React.CSSProperties = {};

    if (animateIn === 'slide' || animateIn === 'both') {
      baseStyle.transform = `translateX(${interpolate(leftProgress, [0, 1], [-100, 0])}px)`;
    }
    if (animateIn === 'fade' || animateIn === 'both') {
      baseStyle.opacity = leftProgress;
    }

    return baseStyle;
  };

  const getRightStyle = () => {
    const baseStyle: React.CSSProperties = {};

    if (animateIn === 'slide' || animateIn === 'both') {
      baseStyle.transform = `translateX(${interpolate(rightProgress, [0, 1], [100, 0])}px)`;
    }
    if (animateIn === 'fade' || animateIn === 'both') {
      baseStyle.opacity = rightProgress;
    }

    return baseStyle;
  };

  const leftWidth = `calc(${splitRatio * 100}% - ${gap / 2}px)`;
  const rightWidth = `calc(${(1 - splitRatio) * 100}% - ${gap / 2}px)`;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        padding: 60,
        gap,
      }}
    >
      {/* Left panel */}
      <div
        style={{
          width: leftWidth,
          display: 'flex',
          flexDirection: 'column',
          ...getLeftStyle(),
        }}
      >
        {leftLabel && (
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: colors.gray[500],
              textTransform: 'uppercase',
              letterSpacing: 2,
              marginBottom: 16,
            }}
          >
            {leftLabel}
          </div>
        )}
        <div style={{ flex: 1, position: 'relative' }}>{leftContent}</div>
      </div>

      {/* Divider line */}
      <div
        style={{
          width: 2,
          backgroundColor: colors.gray[200],
          opacity: Math.min(leftProgress, rightProgress),
        }}
      />

      {/* Right panel */}
      <div
        style={{
          width: rightWidth,
          display: 'flex',
          flexDirection: 'column',
          ...getRightStyle(),
        }}
      >
        {rightLabel && (
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: colors.gray[500],
              textTransform: 'uppercase',
              letterSpacing: 2,
              marginBottom: 16,
            }}
          >
            {rightLabel}
          </div>
        )}
        <div style={{ flex: 1, position: 'relative' }}>{rightContent}</div>
      </div>
    </div>
  );
};
