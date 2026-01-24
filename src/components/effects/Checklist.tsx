// Checklist component - Staggered item reveal with checkmarks
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { fontStacks } from '../../lib/fonts';
import { colors, fontSizes, shadows } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';
import { CheckmarkPop } from './CheckmarkPop';

interface ChecklistItem {
  text: string;
  subtext?: string;
  icon?: string;
}

interface ChecklistProps {
  items: ChecklistItem[];
  startFrame?: number;
  staggerDelay?: number;
  itemHeight?: number;
  x?: number;
  y?: number;
  width?: number;
}

export const Checklist: React.FC<ChecklistProps> = ({
  items,
  startFrame = 0,
  staggerDelay = 30,
  x = 960,
  y = 400,
  width = 800,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        width,
      }}
    >
      {items.map((item, index) => {
        const itemStartFrame = index * staggerDelay;
        const itemLocalFrame = localFrame - itemStartFrame;

        if (itemLocalFrame < 0) return null;

        // Entry animation
        const entryProgress = spring({
          frame: itemLocalFrame,
          fps,
          config: SPRING_CONFIGS.bouncy,
          durationInFrames: 40,
        });

        const opacity = entryProgress;
        const translateX = interpolate(entryProgress, [0, 1], [-50, 0]);
        const scale = interpolate(entryProgress, [0, 1], [0.9, 1]);

        // Checkmark appears after item entry
        const checkmarkDelay = 20;
        const showCheckmark = itemLocalFrame > checkmarkDelay;

        return (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              marginBottom: 20,
              padding: '20px 30px',
              backgroundColor: colors.white,
              borderRadius: 16,
              boxShadow: shadows.lg,
              opacity,
              transform: `translateX(${translateX}px) scale(${scale})`,
            }}
          >
            {/* Checkmark circle */}
            <div
              style={{
                position: 'relative',
                width: 50,
                height: 50,
                flexShrink: 0,
              }}
            >
              {showCheckmark && (
                <CheckmarkPop
                  startFrame={0}
                  x={25}
                  y={25}
                  size={50}
                  color={colors.white}
                  backgroundColor={colors.accent}
                />
              )}
              {!showCheckmark && (
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: '50%',
                    border: `3px solid ${colors.gray[300]}`,
                  }}
                />
              )}
            </div>

            {/* Text content */}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: fontStacks.heading,
                  fontSize: fontSizes['2xl'],
                  fontWeight: 600,
                  color: colors.secondary,
                  marginBottom: item.subtext ? 4 : 0,
                }}
              >
                {item.text}
              </div>
              {item.subtext && (
                <div
                  style={{
                    fontFamily: fontStacks.body,
                    fontSize: fontSizes.lg,
                    color: colors.gray[500],
                  }}
                >
                  {item.subtext}
                </div>
              )}
            </div>

            {/* Optional icon/emoji */}
            {item.icon && (
              <div
                style={{
                  fontSize: 40,
                  opacity: entryProgress,
                }}
              >
                {item.icon}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
