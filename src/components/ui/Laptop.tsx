// Laptop component - MacBook-style with screen content
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { colors, shadows } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface LaptopProps {
  startFrame?: number;
  x?: number;
  y?: number;
  scale?: number;
  screenContent?: React.ReactNode;
}

export const Laptop: React.FC<LaptopProps> = ({
  startFrame = 0,
  x = 960,
  y = 540,
  scale = 1,
  screenContent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  const entryProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 60,
  });

  const opacity = entryProgress;
  const translateY = interpolate(entryProgress, [0, 1], [80, 0]);
  const scaleAnim = interpolate(entryProgress, [0, 1], [0.9, 1]);

  // Laptop dimensions
  const laptopWidth = 600;
  const laptopHeight = 400;
  const baseHeight = 20;
  const bezelWidth = 20;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale * scaleAnim})`,
        opacity,
        marginTop: translateY,
      }}
    >
      {/* Screen/Lid */}
      <div
        style={{
          position: 'relative',
          width: laptopWidth,
          height: laptopHeight - baseHeight,
          perspective: 1000,
        }}
      >
        {/* Screen housing */}
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: colors.gray[800],
            borderRadius: '12px 12px 0 0',
            padding: bezelWidth,
            boxShadow: shadows.xl,
          }}
        >
          {/* Screen bezel */}
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: colors.gray[900],
              borderRadius: 6,
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Camera notch */}
            <div
              style={{
                position: 'absolute',
                top: 4,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 8,
                height: 8,
                backgroundColor: colors.gray[700],
                borderRadius: '50%',
                zIndex: 10,
              }}
            />

            {/* Screen content area */}
            <div
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#1E1E1E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              {screenContent || (
                <DefaultScreenContent />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Base/Keyboard */}
      <div
        style={{
          width: laptopWidth + 20,
          height: baseHeight,
          backgroundColor: colors.gray[700],
          borderRadius: '0 0 8px 8px',
          marginLeft: -10,
          position: 'relative',
          boxShadow: shadows.lg,
        }}
      >
        {/* Trackpad hint line */}
        <div
          style={{
            position: 'absolute',
            top: 4,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 80,
            height: 4,
            backgroundColor: colors.gray[600],
            borderRadius: 2,
          }}
        />
      </div>
    </div>
  );
};

// Default screen content showing a simple website
const DefaultScreenContent: React.FC = () => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#F7FAFC',
        padding: 16,
      }}
    >
      {/* Browser chrome */}
      <div
        style={{
          backgroundColor: colors.gray[200],
          borderRadius: '8px 8px 0 0',
          padding: '8px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        {/* Traffic lights */}
        <div style={{ display: 'flex', gap: 6 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#FF5F57',
            }}
          />
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#FEBC2E',
            }}
          />
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#28C840',
            }}
          />
        </div>
        {/* URL bar */}
        <div
          style={{
            flex: 1,
            backgroundColor: colors.white,
            borderRadius: 4,
            padding: '4px 12px',
            fontSize: 11,
            color: colors.gray[600],
          }}
        >
          yourwebsite.com
        </div>
      </div>

      {/* Website content */}
      <div
        style={{
          backgroundColor: colors.white,
          borderRadius: '0 0 8px 8px',
          padding: 20,
          height: 'calc(100% - 36px)',
        }}
      >
        {/* Header */}
        <div
          style={{
            backgroundColor: colors.primary,
            height: 40,
            borderRadius: 4,
            marginBottom: 16,
          }}
        />

        {/* Content blocks */}
        <div style={{ display: 'flex', gap: 16 }}>
          <div style={{ flex: 2 }}>
            <div
              style={{
                backgroundColor: colors.gray[200],
                height: 20,
                borderRadius: 4,
                marginBottom: 8,
                width: '80%',
              }}
            />
            <div
              style={{
                backgroundColor: colors.gray[100],
                height: 12,
                borderRadius: 4,
                marginBottom: 6,
              }}
            />
            <div
              style={{
                backgroundColor: colors.gray[100],
                height: 12,
                borderRadius: 4,
                marginBottom: 6,
                width: '90%',
              }}
            />
            <div
              style={{
                backgroundColor: colors.gray[100],
                height: 12,
                borderRadius: 4,
                width: '70%',
              }}
            />
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: colors.gray[100],
              borderRadius: 8,
            }}
          />
        </div>
      </div>
    </div>
  );
};
