// PaddingMarginDiagram component - Certificate/diploma metaphor for padding vs margin
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { fontStacks } from '../../lib/fonts';
import { colors, shadows } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface PaddingMarginDiagramProps {
  startFrame?: number;
  x?: number;
  y?: number;
  scale?: number;
  showLabels?: boolean;
}

export const PaddingMarginDiagram: React.FC<PaddingMarginDiagramProps> = ({
  startFrame = 0,
  x = 960,
  y = 540,
  scale = 1,
  showLabels = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Animation phases
  const wallProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 40,
  });

  const frameProgress = spring({
    frame: Math.max(0, localFrame - 30),
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 45,
  });

  const matProgress = spring({
    frame: Math.max(0, localFrame - 60),
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 35,
  });

  const diplomaProgress = spring({
    frame: Math.max(0, localFrame - 90),
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 40,
  });

  const labelProgress = spring({
    frame: Math.max(0, localFrame - 140),
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 30,
  });

  // Dimensions
  const wallSize = 500;
  const frameWidth = 350;
  const frameHeight = 280;
  const matSize = 40; // Padding
  const marginSize = 60; // Margin

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale})`,
      }}
    >
      {/* Title */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: 30,
          opacity: wallProgress,
        }}
      >
        <div
          style={{
            fontFamily: fontStacks.heading,
            fontSize: 32,
            fontWeight: 700,
            color: colors.secondary,
          }}
        >
          Padding vs Margin
        </div>
        <div
          style={{
            fontFamily: fontStacks.body,
            fontSize: 18,
            color: colors.gray[500],
            marginTop: 8,
          }}
        >
          Think of it like a framed diploma on a wall
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          width: wallSize,
          height: wallSize,
        }}
      >
        {/* Wall (the page/container background) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#E8DDD4', // Beige wall
            borderRadius: 16,
            opacity: wallProgress,
            boxShadow: 'inset 0 0 60px rgba(0,0,0,0.1)',
          }}
        >
          {/* Wall texture (using SVG pattern) */}
          <svg
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: 0.3,
            }}
          >
            <defs>
              <pattern id="wallTexture" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="#9C8B7D" fillOpacity="0.2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#wallTexture)" />
          </svg>
        </div>

        {/* Margin indicator (space between wall and frame) */}
        {showLabels && (
          <div
            style={{
              position: 'absolute',
              top: (wallSize - frameHeight) / 2 - marginSize / 2,
              left: '50%',
              transform: 'translateX(-50%)',
              opacity: labelProgress,
            }}
          >
            <MarginArrow direction="vertical" size={marginSize - 10} />
          </div>
        )}

        {/* Frame (the border of our element) */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(-50%, -50%) scale(${frameProgress})`,
            width: frameWidth,
            height: frameHeight,
            backgroundColor: '#5D4E37', // Dark wood frame
            borderRadius: 8,
            boxShadow: shadows['xl'],
            padding: 12,
          }}
        >
          {/* Frame inner edge (gold trim) */}
          <div
            style={{
              width: '100%',
              height: '100%',
              border: '3px solid #C9A962',
              borderRadius: 4,
              padding: 8,
            }}
          >
            {/* Mat (PADDING - space inside the frame) */}
            <div
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#F5F1E8', // Cream mat
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: matProgress,
                padding: matSize,
                boxSizing: 'border-box',
              }}
            >
              {/* Diploma (CONTENT) */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: '#FFFEF5',
                  border: '2px solid #D4C9A8',
                  borderRadius: 4,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 16,
                  opacity: diplomaProgress,
                  transform: `scale(${diplomaProgress})`,
                  boxShadow: 'inset 0 0 20px rgba(0,0,0,0.03)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: 10,
                    color: colors.gray[500],
                    letterSpacing: 2,
                    textTransform: 'uppercase',
                  }}
                >
                  Certificate of
                </div>
                <div
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: 18,
                    fontWeight: 700,
                    color: colors.secondary,
                    marginTop: 4,
                  }}
                >
                  CONTENT
                </div>
                <div
                  style={{
                    width: 60,
                    height: 2,
                    backgroundColor: '#C9A962',
                    margin: '8px 0',
                  }}
                />
                <div
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: 9,
                    color: colors.gray[500],
                  }}
                >
                  Your actual text/image
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Padding indicator arrow */}
        {showLabels && (
          <div
            style={{
              position: 'absolute',
              left: (wallSize - frameWidth) / 2 + 30,
              top: '50%',
              transform: 'translateY(-50%)',
              opacity: labelProgress,
            }}
          >
            <PaddingArrow size={matSize - 5} />
          </div>
        )}

        {/* Labels */}
        {showLabels && (
          <>
            {/* Margin label */}
            <div
              style={{
                position: 'absolute',
                top: 20,
                right: 20,
                opacity: labelProgress,
              }}
            >
              <LabelBox
                title="MARGIN"
                description="Space outside"
                color={colors.primary}
                example="margin: 20px;"
              />
            </div>

            {/* Padding label */}
            <div
              style={{
                position: 'absolute',
                bottom: 20,
                left: 20,
                opacity: labelProgress,
              }}
            >
              <LabelBox
                title="PADDING"
                description="Space inside"
                color={colors.accent}
                example="padding: 20px;"
              />
            </div>
          </>
        )}
      </div>

      {/* Metaphor explanation */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 40,
          marginTop: 30,
          opacity: labelProgress,
        }}
      >
        <MetaphorItem
          icon="🖼️"
          label="Frame"
          description="= Border"
        />
        <MetaphorItem
          icon="📜"
          label="Diploma"
          description="= Content"
        />
        <MetaphorItem
          icon="⬜"
          label="Mat"
          description="= Padding"
        />
        <MetaphorItem
          icon="🏠"
          label="Wall"
          description="= Margin space"
        />
      </div>
    </div>
  );
};

// Margin arrow indicator
const MarginArrow: React.FC<{ direction: 'horizontal' | 'vertical'; size: number }> = ({
  direction,
  size,
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: direction === 'vertical' ? 'column' : 'row',
    }}
  >
    <div
      style={{
        width: direction === 'horizontal' ? size : 2,
        height: direction === 'vertical' ? size : 2,
        backgroundColor: colors.primary,
      }}
    />
    <div
      style={{
        fontSize: 10,
        fontWeight: 600,
        color: colors.primary,
        padding: '2px 6px',
        backgroundColor: colors.primary + '20',
        borderRadius: 4,
        fontFamily: fontStacks.code,
      }}
    >
      margin
    </div>
  </div>
);

// Padding arrow indicator
const PaddingArrow: React.FC<{ size: number }> = ({ size }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      flexDirection: 'row',
    }}
  >
    <div
      style={{
        width: size,
        height: 2,
        backgroundColor: colors.accent,
      }}
    />
    <div
      style={{
        fontSize: 10,
        fontWeight: 600,
        color: colors.accent,
        padding: '2px 6px',
        backgroundColor: colors.accent + '20',
        borderRadius: 4,
        fontFamily: fontStacks.code,
        marginLeft: 4,
      }}
    >
      padding
    </div>
  </div>
);

// Label box component
const LabelBox: React.FC<{
  title: string;
  description: string;
  color: string;
  example: string;
}> = ({ title, description, color, example }) => (
  <div
    style={{
      backgroundColor: colors.white,
      borderRadius: 8,
      padding: 12,
      boxShadow: shadows.md,
      borderLeft: `4px solid ${color}`,
      maxWidth: 140,
    }}
  >
    <div
      style={{
        fontFamily: fontStacks.heading,
        fontSize: 12,
        fontWeight: 700,
        color: color,
        letterSpacing: 1,
      }}
    >
      {title}
    </div>
    <div
      style={{
        fontFamily: fontStacks.body,
        fontSize: 11,
        color: colors.gray[600],
        marginTop: 2,
      }}
    >
      {description}
    </div>
    <div
      style={{
        fontFamily: fontStacks.code,
        fontSize: 10,
        color: colors.gray[500],
        backgroundColor: colors.gray[100],
        padding: '4px 6px',
        borderRadius: 4,
        marginTop: 6,
      }}
    >
      {example}
    </div>
  </div>
);

// Metaphor item
const MetaphorItem: React.FC<{
  icon: string;
  label: string;
  description: string;
}> = ({ icon, label, description }) => (
  <div style={{ textAlign: 'center' }}>
    <div style={{ fontSize: 24, marginBottom: 4 }}>{icon}</div>
    <div
      style={{
        fontFamily: fontStacks.heading,
        fontSize: 12,
        fontWeight: 600,
        color: colors.secondary,
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontFamily: fontStacks.body,
        fontSize: 11,
        color: colors.gray[500],
      }}
    >
      {description}
    </div>
  </div>
);
