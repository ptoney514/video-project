// Highlight component - Glow effects for emphasis
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { colors } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface HighlightProps {
  x: number;
  y: number;
  width: number;
  height: number;
  startFrame?: number;
  duration?: number;
  color?: string;
  borderRadius?: number;
  type?: 'glow' | 'outline' | 'fill' | 'pulse';
  pulseSpeed?: number;
}

export const Highlight: React.FC<HighlightProps> = ({
  x,
  y,
  width,
  height,
  startFrame = 0,
  duration = 120,
  color = colors.accent,
  borderRadius = 8,
  type = 'glow',
  pulseSpeed = 60,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0 || localFrame > duration) return null;

  // Entry animation
  const entryProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 20,
  });

  // Exit animation
  const exitStart = duration - 20;
  const exitProgress =
    localFrame > exitStart
      ? interpolate(localFrame, [exitStart, duration], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  // Pulse animation for 'pulse' type
  const pulsePhase = (localFrame % pulseSpeed) / pulseSpeed;
  const pulseScale = type === 'pulse' ? 1 + Math.sin(pulsePhase * Math.PI * 2) * 0.05 : 1;
  const pulseOpacity =
    type === 'pulse' ? 0.5 + Math.sin(pulsePhase * Math.PI * 2) * 0.3 : 1;

  const baseOpacity = entryProgress * (1 - exitProgress);

  // Style based on type
  const getStyle = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      position: 'absolute',
      left: x - 4,
      top: y - 4,
      width: width + 8,
      height: height + 8,
      borderRadius,
      transform: `scale(${entryProgress * pulseScale})`,
      transformOrigin: 'center',
      pointerEvents: 'none',
    };

    switch (type) {
      case 'glow':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          boxShadow: `0 0 20px ${color}80, 0 0 40px ${color}40, 0 0 60px ${color}20`,
          border: `2px solid ${color}`,
          opacity: baseOpacity * 0.8,
        };
      case 'outline':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          border: `3px solid ${color}`,
          opacity: baseOpacity,
        };
      case 'fill':
        return {
          ...baseStyle,
          backgroundColor: `${color}20`,
          border: `2px solid ${color}`,
          opacity: baseOpacity,
        };
      case 'pulse':
        return {
          ...baseStyle,
          backgroundColor: `${color}15`,
          border: `2px solid ${color}`,
          boxShadow: `0 0 ${20 * pulseOpacity}px ${color}60`,
          opacity: baseOpacity * pulseOpacity,
        };
      default:
        return baseStyle;
    }
  };

  return <div style={getStyle()} />;
};
