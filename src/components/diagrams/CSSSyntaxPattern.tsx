// CSSSyntaxPattern component - Selector/Property/Value diagram
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { fontStacks } from '../../lib/fonts';
import { colors, shadows } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface CSSSyntaxPatternProps {
  startFrame?: number;
  x?: number;
  y?: number;
  scale?: number;
  selector?: string;
  property?: string;
  value?: string;
}

export const CSSSyntaxPattern: React.FC<CSSSyntaxPatternProps> = ({
  startFrame = 0,
  x = 960,
  y = 540,
  scale = 1,
  selector = 'h1',
  property = 'color',
  value = 'blue',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Overall entry
  const entryProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 40,
  });

  // Sequential part reveals
  const selectorProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 25,
  });

  const braceOpenProgress = spring({
    frame: Math.max(0, localFrame - 15),
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 20,
  });

  const propertyProgress = spring({
    frame: Math.max(0, localFrame - 30),
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 25,
  });

  const colonProgress = spring({
    frame: Math.max(0, localFrame - 45),
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 15,
  });

  const valueProgress = spring({
    frame: Math.max(0, localFrame - 55),
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 30,
  });

  const braceCloseProgress = spring({
    frame: Math.max(0, localFrame - 75),
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 20,
  });

  // Labels appear after code
  const labelProgress = spring({
    frame: Math.max(0, localFrame - 100),
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 30,
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale * entryProgress})`,
        opacity: entryProgress,
      }}
    >
      {/* Blueprint-style background */}
      <div
        style={{
          backgroundColor: '#1A365D',
          borderRadius: 16,
          padding: '60px 80px',
          boxShadow: shadows['2xl'],
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Grid pattern overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px',
          }}
        />

        {/* Title */}
        <div
          style={{
            fontFamily: fontStacks.heading,
            fontSize: 18,
            fontWeight: 600,
            color: colors.gray[300],
            textTransform: 'uppercase',
            letterSpacing: 3,
            marginBottom: 40,
            textAlign: 'center',
          }}
        >
          CSS Anatomy
        </div>

        {/* Code line */}
        <div
          style={{
            fontFamily: fontStacks.code,
            fontSize: 42,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            marginBottom: 50,
          }}
        >
          {/* Selector */}
          <span
            style={{
              color: colors.codeTag,
              opacity: selectorProgress,
              transform: `translateY(${(1 - selectorProgress) * 20}px)`,
            }}
          >
            {selector}
          </span>

          {/* Opening brace */}
          <span
            style={{
              color: colors.gray[400],
              opacity: braceOpenProgress,
            }}
          >
            {' { '}
          </span>

          {/* Property */}
          <span
            style={{
              color: colors.codeAttribute,
              opacity: propertyProgress,
              transform: `translateY(${(1 - propertyProgress) * 20}px)`,
            }}
          >
            {property}
          </span>

          {/* Colon */}
          <span
            style={{
              color: colors.gray[400],
              opacity: colonProgress,
            }}
          >
            :
          </span>

          {/* Value */}
          <span
            style={{
              color: colors.codeString,
              opacity: valueProgress,
              transform: `scale(${interpolate(valueProgress, [0, 0.5, 1], [0.8, 1.1, 1])})`,
            }}
          >
            {value}
          </span>

          {/* Semicolon */}
          <span
            style={{
              color: colors.gray[400],
              opacity: valueProgress,
            }}
          >
            ;
          </span>

          {/* Closing brace */}
          <span
            style={{
              color: colors.gray[400],
              opacity: braceCloseProgress,
            }}
          >
            {' }'}
          </span>
        </div>

        {/* Labels with arrows */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 60,
            opacity: labelProgress,
            transform: `translateY(${(1 - labelProgress) * 20}px)`,
          }}
        >
          {/* Selector label */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderBottom: `12px solid ${colors.codeTag}`,
                margin: '0 auto 8px',
              }}
            />
            <div
              style={{
                backgroundColor: colors.codeTag + '30',
                border: `2px solid ${colors.codeTag}`,
                borderRadius: 8,
                padding: '8px 16px',
              }}
            >
              <div
                style={{
                  fontFamily: fontStacks.heading,
                  fontSize: 14,
                  fontWeight: 700,
                  color: colors.codeTag,
                  textTransform: 'uppercase',
                }}
              >
                Selector
              </div>
              <div
                style={{
                  fontFamily: fontStacks.body,
                  fontSize: 12,
                  color: colors.gray[300],
                  marginTop: 4,
                }}
              >
                What to style
              </div>
            </div>
          </div>

          {/* Property label */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderBottom: `12px solid ${colors.codeAttribute}`,
                margin: '0 auto 8px',
              }}
            />
            <div
              style={{
                backgroundColor: colors.codeAttribute + '30',
                border: `2px solid ${colors.codeAttribute}`,
                borderRadius: 8,
                padding: '8px 16px',
              }}
            >
              <div
                style={{
                  fontFamily: fontStacks.heading,
                  fontSize: 14,
                  fontWeight: 700,
                  color: colors.codeAttribute,
                  textTransform: 'uppercase',
                }}
              >
                Property
              </div>
              <div
                style={{
                  fontFamily: fontStacks.body,
                  fontSize: 12,
                  color: colors.gray[300],
                  marginTop: 4,
                }}
              >
                What to change
              </div>
            </div>
          </div>

          {/* Value label */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderBottom: `12px solid ${colors.codeString}`,
                margin: '0 auto 8px',
              }}
            />
            <div
              style={{
                backgroundColor: colors.codeString + '30',
                border: `2px solid ${colors.codeString}`,
                borderRadius: 8,
                padding: '8px 16px',
              }}
            >
              <div
                style={{
                  fontFamily: fontStacks.heading,
                  fontSize: 14,
                  fontWeight: 700,
                  color: colors.codeString,
                  textTransform: 'uppercase',
                }}
              >
                Value
              </div>
              <div
                style={{
                  fontFamily: fontStacks.body,
                  fontSize: 12,
                  color: colors.gray[300],
                  marginTop: 4,
                }}
              >
                The new setting
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
