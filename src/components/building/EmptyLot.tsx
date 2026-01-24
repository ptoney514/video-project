// EmptyLot component - Ground, sky, FOR SALE sign
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { colors } from '../../lib/design-tokens';
import { fontStacks } from '../../lib/fonts';
import { SPRING_CONFIGS } from '../../lib/springs';

interface EmptyLotProps {
  startFrame?: number;
  showSign?: boolean;
  signText?: string;
}

export const EmptyLot: React.FC<EmptyLotProps> = ({
  startFrame = 0,
  showSign = true,
  signText = 'FOR SALE',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Sky reveal
  const skyProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.gentle,
    durationInFrames: 60,
  });

  // Ground reveal
  const groundProgress = spring({
    frame: Math.max(0, localFrame - 15),
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 45,
  });

  // Sign pop
  const signProgress = spring({
    frame: Math.max(0, localFrame - 40),
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 40,
  });

  // Sun animation
  const sunY = interpolate(localFrame, [0, 120], [150, 80], {
    extrapolateRight: 'clamp',
  });

  // Clouds drifting
  const cloudOffset = (localFrame * 0.3) % 2000;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        overflow: 'hidden',
      }}
    >
      {/* Sky gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(180deg,
            ${colors.skyGradientTop} 0%,
            ${colors.skyGradientBottom} 60%,
            ${colors.gray[100]} 100%)`,
          opacity: skyProgress,
        }}
      />

      {/* Sun */}
      <div
        style={{
          position: 'absolute',
          right: 200,
          top: sunY,
          width: 120,
          height: 120,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #FFE259 0%, #FFC107 100%)',
          boxShadow: '0 0 60px 30px rgba(255, 193, 7, 0.3)',
          opacity: skyProgress,
        }}
      />

      {/* Clouds */}
      <Cloud x={200 - cloudOffset} y={100} scale={1} opacity={skyProgress * 0.8} />
      <Cloud x={800 - cloudOffset * 0.7} y={60} scale={0.8} opacity={skyProgress * 0.6} />
      <Cloud x={1400 - cloudOffset * 0.5} y={120} scale={1.2} opacity={skyProgress * 0.7} />
      <Cloud x={2000 - cloudOffset * 0.6} y={80} scale={0.9} opacity={skyProgress * 0.5} />

      {/* Ground/grass */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '35%',
          background: `linear-gradient(180deg,
            ${colors.grass} 0%,
            #4CAF50 30%,
            #388E3C 100%)`,
          opacity: groundProgress,
          transform: `translateY(${(1 - groundProgress) * 100}px)`,
        }}
      />

      {/* Grass texture overlay */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '35%',
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 4px,
            rgba(0,100,0,0.1) 4px,
            rgba(0,100,0,0.1) 6px
          )`,
          opacity: groundProgress * 0.5,
        }}
      />

      {/* Dirt patch where building will go */}
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 600,
          height: 80,
          background: `linear-gradient(180deg,
            #8B7355 0%,
            #6B5344 100%)`,
          borderRadius: '50%',
          opacity: groundProgress,
        }}
      />

      {/* FOR SALE Sign */}
      {showSign && (
        <div
          style={{
            position: 'absolute',
            bottom: '32%',
            left: '25%',
            transform: `scale(${signProgress}) rotate(${(1 - signProgress) * -20}deg)`,
            transformOrigin: 'bottom center',
            opacity: signProgress,
          }}
        >
          {/* Sign post */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 8,
              height: 150,
              backgroundColor: '#6B5344',
              borderRadius: 4,
            }}
          />

          {/* Sign board */}
          <div
            style={{
              position: 'relative',
              backgroundColor: colors.white,
              border: `4px solid ${colors.error}`,
              borderRadius: 8,
              padding: '16px 32px',
              boxShadow: '4px 4px 0 rgba(0,0,0,0.2)',
              bottom: 140,
            }}
          >
            <div
              style={{
                fontFamily: fontStacks.heading,
                fontSize: 28,
                fontWeight: 800,
                color: colors.error,
                textAlign: 'center',
                letterSpacing: 2,
              }}
            >
              {signText}
            </div>
            <div
              style={{
                fontFamily: fontStacks.body,
                fontSize: 12,
                color: colors.gray[600],
                textAlign: 'center',
                marginTop: 4,
              }}
            >
              Prime Digital Location
            </div>
          </div>
        </div>
      )}

      {/* Distant trees */}
      <Tree x={100} y={430} scale={0.8} opacity={groundProgress} />
      <Tree x={1700} y={420} scale={0.9} opacity={groundProgress} />
      <Tree x={1820} y={440} scale={0.7} opacity={groundProgress} />
    </div>
  );
};

// Cloud component
const Cloud: React.FC<{ x: number; y: number; scale: number; opacity: number }> = ({
  x,
  y,
  scale,
  opacity,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `scale(${scale})`,
      opacity,
    }}
  >
    <svg width="150" height="60" viewBox="0 0 150 60">
      <ellipse cx="50" cy="40" rx="35" ry="20" fill="white" />
      <ellipse cx="80" cy="30" rx="40" ry="25" fill="white" />
      <ellipse cx="110" cy="38" rx="30" ry="18" fill="white" />
      <ellipse cx="70" cy="45" rx="45" ry="15" fill="white" />
    </svg>
  </div>
);

// Tree component
const Tree: React.FC<{ x: number; y: number; scale: number; opacity: number }> = ({
  x,
  y,
  scale,
  opacity,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `scale(${scale})`,
      opacity,
    }}
  >
    <svg width="80" height="120" viewBox="0 0 80 120">
      {/* Trunk */}
      <rect x="32" y="80" width="16" height="40" fill="#5D4037" rx="2" />
      {/* Foliage */}
      <ellipse cx="40" cy="50" rx="35" ry="45" fill="#2E7D32" />
      <ellipse cx="40" cy="35" rx="25" ry="30" fill="#388E3C" />
    </svg>
  </div>
);
