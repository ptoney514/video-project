// Arrow component - Animated pointing arrows
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { colors } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface ArrowProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  startFrame?: number;
  color?: string;
  strokeWidth?: number;
  headSize?: number;
  curved?: boolean;
  dashed?: boolean;
  animationDuration?: number;
}

export const Arrow: React.FC<ArrowProps> = ({
  startX,
  startY,
  endX,
  endY,
  startFrame = 0,
  color = colors.primary,
  strokeWidth = 3,
  headSize = 12,
  curved = false,
  dashed = false,
  animationDuration = 30,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  const progress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: animationDuration,
  });

  // Calculate angle for arrow head
  const angle = Math.atan2(endY - startY, endX - startX);
  const angleDeg = (angle * 180) / Math.PI;

  // Calculate total length for dash animation
  const dx = endX - startX;
  const dy = endY - startY;
  const length = Math.sqrt(dx * dx + dy * dy);

  // Control point for curved arrow
  const midX = (startX + endX) / 2;
  const midY = (startY + endY) / 2;
  const perpX = -(endY - startY) * 0.2;
  const perpY = (endX - startX) * 0.2;
  const controlX = midX + perpX;
  const controlY = midY + perpY;

  const pathD = curved
    ? `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`
    : `M ${startX} ${startY} L ${endX} ${endY}`;

  // Animate stroke dashoffset
  const dashOffset = interpolate(progress, [0, 1], [length, 0]);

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
      {/* Main line */}
      <path
        d={pathD}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={dashed ? '8 4' : length}
        strokeDashoffset={dashed ? 0 : dashOffset}
        opacity={progress}
      />

      {/* Arrow head */}
      <g
        transform={`translate(${endX}, ${endY}) rotate(${angleDeg})`}
        opacity={progress}
      >
        <polygon
          points={`0,0 ${-headSize},-${headSize / 2} ${-headSize},${headSize / 2}`}
          fill={color}
        />
      </g>
    </svg>
  );
};
