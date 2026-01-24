// Hand component - Animated hand for interactions
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { SPRING_CONFIGS } from '../../lib/springs';

interface HandProps {
  startFrame?: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  moveDuration?: number;
  rotation?: number;
  scale?: number;
  pointing?: boolean;
}

export const Hand: React.FC<HandProps> = ({
  startFrame = 0,
  startX,
  startY,
  endX,
  endY,
  moveDuration = 60,
  rotation = -15,
  scale = 1,
  pointing = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Entry animation
  const entryProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 20,
  });

  // Movement animation
  const easedMoveProgress = spring({
    frame: Math.max(0, localFrame - 20),
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: moveDuration,
  });

  // Exit animation
  const exitStart = 20 + moveDuration + 30;
  const exitProgress =
    localFrame > exitStart
      ? interpolate(localFrame, [exitStart, exitStart + 20], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  const currentX = interpolate(easedMoveProgress, [0, 1], [startX, endX]);
  const currentY = interpolate(easedMoveProgress, [0, 1], [startY, endY]);

  const opacity = entryProgress * exitProgress;

  return (
    <div
      style={{
        position: 'absolute',
        left: currentX,
        top: currentY,
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`,
        opacity,
        pointerEvents: 'none',
      }}
    >
      {pointing ? <PointingHand /> : <OpenHand />}
    </div>
  );
};

// Open hand SVG (palm facing down, ready to grab/slide)
const OpenHand: React.FC = () => (
  <svg width="80" height="100" viewBox="0 0 80 100" fill="none">
    {/* Arm */}
    <path
      d="M30 100 L30 70 L50 70 L50 100"
      fill="#F5D0C5"
      stroke="#D4A594"
      strokeWidth="1"
    />

    {/* Palm */}
    <ellipse cx="40" cy="55" rx="25" ry="20" fill="#F5D0C5" stroke="#D4A594" strokeWidth="1" />

    {/* Thumb */}
    <path
      d="M15 50 Q10 45 12 38 Q14 32 20 35 Q25 38 22 48"
      fill="#F5D0C5"
      stroke="#D4A594"
      strokeWidth="1"
    />

    {/* Index finger */}
    <path
      d="M25 40 L22 15 Q22 10 27 10 Q32 10 32 15 L30 38"
      fill="#F5D0C5"
      stroke="#D4A594"
      strokeWidth="1"
    />

    {/* Middle finger */}
    <path
      d="M33 38 L32 8 Q32 3 37 3 Q42 3 42 8 L40 38"
      fill="#F5D0C5"
      stroke="#D4A594"
      strokeWidth="1"
    />

    {/* Ring finger */}
    <path
      d="M43 38 L44 12 Q44 7 49 7 Q54 7 54 12 L52 38"
      fill="#F5D0C5"
      stroke="#D4A594"
      strokeWidth="1"
    />

    {/* Pinky finger */}
    <path
      d="M55 42 L58 20 Q58 15 62 15 Q66 15 66 20 L62 42"
      fill="#F5D0C5"
      stroke="#D4A594"
      strokeWidth="1"
    />
  </svg>
);

// Pointing hand SVG
const PointingHand: React.FC = () => (
  <svg width="80" height="100" viewBox="0 0 80 100" fill="none">
    {/* Arm */}
    <path
      d="M25 100 L25 65 L55 65 L55 100"
      fill="#F5D0C5"
      stroke="#D4A594"
      strokeWidth="1"
    />

    {/* Palm (side view) */}
    <path
      d="M20 65 Q15 50 20 45 L60 45 Q65 50 60 65 Z"
      fill="#F5D0C5"
      stroke="#D4A594"
      strokeWidth="1"
    />

    {/* Index finger (pointing) */}
    <path
      d="M35 45 L35 5 Q35 0 40 0 Q45 0 45 5 L45 45"
      fill="#F5D0C5"
      stroke="#D4A594"
      strokeWidth="1"
    />

    {/* Curled fingers (simplified) */}
    <ellipse cx="55" cy="55" rx="8" ry="10" fill="#EAC4B8" stroke="#D4A594" strokeWidth="1" />

    {/* Thumb */}
    <path
      d="M20 55 Q12 50 15 42 Q18 35 25 40 L25 50"
      fill="#F5D0C5"
      stroke="#D4A594"
      strokeWidth="1"
    />
  </svg>
);
