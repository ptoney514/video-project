// Tablet component - iPad-style floating device
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { colors, shadows } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface TabletProps {
  startFrame?: number;
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  screenContent?: React.ReactNode;
  floating?: boolean;
}

export const Tablet: React.FC<TabletProps> = ({
  startFrame = 0,
  x = 960,
  y = 540,
  scale = 1,
  rotation = 0,
  screenContent,
  floating = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  const entryProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 50,
  });

  const opacity = entryProgress;
  const translateY = interpolate(entryProgress, [0, 1], [100, 0]);
  const scaleAnim = interpolate(entryProgress, [0, 1], [0.8, 1]);

  // Floating animation
  const floatOffset = floating
    ? Math.sin((localFrame / fps) * 2) * 8
    : 0;

  // Tablet dimensions
  const tabletWidth = 500;
  const tabletHeight = 700;
  const bezelWidth = 16;
  const cornerRadius = 40;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale * scaleAnim})`,
        opacity,
        marginTop: translateY + floatOffset,
      }}
    >
      {/* Tablet body */}
      <div
        style={{
          width: tabletWidth,
          height: tabletHeight,
          backgroundColor: colors.gray[800],
          borderRadius: cornerRadius,
          padding: bezelWidth,
          boxShadow: `${shadows['2xl']}, 0 40px 80px rgba(0,0,0,0.3)`,
          position: 'relative',
        }}
      >
        {/* Camera */}
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 8,
            height: 8,
            backgroundColor: colors.gray[700],
            borderRadius: '50%',
          }}
        />

        {/* Screen */}
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: colors.gray[900],
            borderRadius: cornerRadius - bezelWidth / 2,
            overflow: 'hidden',
          }}
        >
          {screenContent || <DefaultTabletScreen />}
        </div>

        {/* Home indicator */}
        <div
          style={{
            position: 'absolute',
            bottom: 6,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 100,
            height: 4,
            backgroundColor: colors.gray[600],
            borderRadius: 2,
          }}
        />
      </div>

      {/* Reflection/shine effect */}
      <div
        style={{
          position: 'absolute',
          top: bezelWidth,
          left: bezelWidth,
          right: bezelWidth,
          height: '30%',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.1) 0%, transparent 100%)',
          borderRadius: `${cornerRadius - bezelWidth / 2}px ${cornerRadius - bezelWidth / 2}px 0 0`,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

// Default screen content
const DefaultTabletScreen: React.FC = () => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
      }}
    >
      <div
        style={{
          textAlign: 'center',
          color: colors.white,
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            marginBottom: 16,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Recap
        </div>
        <div
          style={{
            fontSize: 20,
            opacity: 0.8,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          What you've learned
        </div>
      </div>
    </div>
  );
};
