// ConnectionLine component - Dashed animated lines connecting elements
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { colors } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface ConnectionLineProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  startFrame?: number;
  color?: string;
  strokeWidth?: number;
  dashLength?: number;
  gapLength?: number;
  animated?: boolean;
  animationDuration?: number;
  label?: string;
  labelPosition?: 'start' | 'middle' | 'end';
}

export const ConnectionLine: React.FC<ConnectionLineProps> = ({
  startX,
  startY,
  endX,
  endY,
  startFrame = 0,
  color = colors.primary,
  strokeWidth = 2,
  dashLength = 8,
  gapLength = 4,
  animated = true,
  animationDuration = 45,
  label,
  labelPosition = 'middle',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  const progress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: animationDuration,
  });

  // Calculate total length
  const dx = endX - startX;
  const dy = endY - startY;
  const length = Math.sqrt(dx * dx + dy * dy);

  // Animated dash offset for flowing effect
  const dashPattern = dashLength + gapLength;
  const flowOffset = animated ? (frame % (dashPattern * 2)) * 2 : 0;

  // Draw progress
  const dashOffset = interpolate(progress, [0, 1], [length, 0]);

  // Label position
  let labelX = startX;
  let labelY = startY;
  if (labelPosition === 'middle') {
    labelX = (startX + endX) / 2;
    labelY = (startY + endY) / 2;
  } else if (labelPosition === 'end') {
    labelX = endX;
    labelY = endY;
  }

  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      {/* Connection line */}
      <line
        x1={startX}
        y1={startY}
        x2={endX}
        y2={endY}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={`${dashLength} ${gapLength}`}
        strokeDashoffset={flowOffset - dashOffset}
        strokeLinecap="round"
        opacity={progress}
      />

      {/* Start dot */}
      <circle cx={startX} cy={startY} r={4} fill={color} opacity={progress} />

      {/* End dot */}
      <circle cx={endX} cy={endY} r={4} fill={color} opacity={progress} />

      {/* Label */}
      {label && (
        <g opacity={progress}>
          <rect
            x={labelX - 40}
            y={labelY - 12}
            width={80}
            height={24}
            rx={4}
            fill="white"
            stroke={color}
            strokeWidth={1}
          />
          <text
            x={labelX}
            y={labelY + 4}
            textAnchor="middle"
            fontSize={12}
            fontFamily="Inter, sans-serif"
            fill={color}
          >
            {label}
          </text>
        </g>
      )}
    </svg>
  );
};
