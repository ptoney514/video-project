// Scaffolding component - Metal poles and braces
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { colors } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface ScaffoldingProps {
  startFrame?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  levels?: number;
}

export const Scaffolding: React.FC<ScaffoldingProps> = ({
  startFrame = 0,
  x = 960,
  y = 700,
  width = 500,
  height = 400,
  levels = 3,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  const levelHeight = height / levels;
  const poleSpacing = width / 4;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, 100%)',
        width,
        height,
      }}
    >
      {/* Vertical poles */}
      {[0, 1, 2, 3, 4].map((poleIndex) => {
        const poleDelay = poleIndex * 8;
        const poleProgress = spring({
          frame: Math.max(0, localFrame - poleDelay),
          fps,
          config: SPRING_CONFIGS.snappy,
          durationInFrames: 30,
        });

        const poleHeight = height * poleProgress;

        return (
          <div
            key={`pole-${poleIndex}`}
            style={{
              position: 'absolute',
              left: poleIndex * poleSpacing,
              bottom: 0,
              width: 8,
              height: poleHeight,
              backgroundColor: colors.metal,
              borderRadius: 4,
              boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.2)',
            }}
          />
        );
      })}

      {/* Horizontal bars at each level */}
      {Array.from({ length: levels }).map((_, levelIndex) => {
        const levelDelay = 40 + levelIndex * 15;
        const levelProgress = spring({
          frame: Math.max(0, localFrame - levelDelay),
          fps,
          config: SPRING_CONFIGS.snappy,
          durationInFrames: 25,
        });

        const barY = (levelIndex + 1) * levelHeight;
        const barWidth = width * levelProgress;

        return (
          <div
            key={`level-${levelIndex}`}
            style={{
              position: 'absolute',
              left: 0,
              bottom: barY - 4,
              width: barWidth,
              height: 8,
              backgroundColor: colors.metalDark,
              borderRadius: 4,
              opacity: levelProgress,
            }}
          />
        );
      })}

      {/* Diagonal braces */}
      {Array.from({ length: levels }).map((_, levelIndex) => {
        const braceDelay = 70 + levelIndex * 20;
        const braceProgress = spring({
          frame: Math.max(0, localFrame - braceDelay),
          fps,
          config: SPRING_CONFIGS.smooth,
          durationInFrames: 30,
        });

        const yBottom = levelIndex * levelHeight;

        return (
          <g key={`brace-${levelIndex}`}>
            {/* Left diagonal */}
            <svg
              style={{
                position: 'absolute',
                left: 0,
                bottom: yBottom,
                width: poleSpacing * 2,
                height: levelHeight,
                overflow: 'visible',
                opacity: braceProgress,
              }}
            >
              <line
                x1="4"
                y1={levelHeight}
                x2={poleSpacing * 2 - 4}
                y2="0"
                stroke={colors.metal}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={levelHeight * 1.5}
                strokeDashoffset={(1 - braceProgress) * levelHeight * 1.5}
              />
            </svg>

            {/* Right diagonal */}
            <svg
              style={{
                position: 'absolute',
                left: poleSpacing * 2,
                bottom: yBottom,
                width: poleSpacing * 2,
                height: levelHeight,
                overflow: 'visible',
                opacity: braceProgress,
              }}
            >
              <line
                x1={poleSpacing * 2 - 4}
                y1={levelHeight}
                x2="4"
                y2="0"
                stroke={colors.metal}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={levelHeight * 1.5}
                strokeDashoffset={(1 - braceProgress) * levelHeight * 1.5}
              />
            </svg>
          </g>
        );
      })}

      {/* Platform planks at each level */}
      {Array.from({ length: levels }).map((_, levelIndex) => {
        const plankDelay = 90 + levelIndex * 15;
        const plankProgress = spring({
          frame: Math.max(0, localFrame - plankDelay),
          fps,
          config: SPRING_CONFIGS.snappy,
          durationInFrames: 20,
        });

        const plankY = (levelIndex + 1) * levelHeight;

        return (
          <div
            key={`plank-${levelIndex}`}
            style={{
              position: 'absolute',
              left: 4,
              bottom: plankY - 2,
              width: (width - 8) * plankProgress,
              height: 12,
              backgroundColor: colors.wood,
              borderRadius: 2,
              opacity: plankProgress,
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            }}
          />
        );
      })}

      {/* Connection joints (circles at intersections) */}
      {[0, 1, 2, 3, 4].map((poleIndex) =>
        Array.from({ length: levels }).map((_, levelIndex) => {
          const jointDelay = 100 + poleIndex * 5 + levelIndex * 10;
          const jointProgress = spring({
            frame: Math.max(0, localFrame - jointDelay),
            fps,
            config: SPRING_CONFIGS.bouncy,
            durationInFrames: 15,
          });

          return (
            <div
              key={`joint-${poleIndex}-${levelIndex}`}
              style={{
                position: 'absolute',
                left: poleIndex * poleSpacing + 4,
                bottom: (levelIndex + 1) * levelHeight,
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: colors.metalDark,
                transform: `translate(-50%, 50%) scale(${jointProgress})`,
                boxShadow: 'inset 2px 2px 4px rgba(255,255,255,0.3)',
              }}
            />
          );
        })
      )}
    </div>
  );
};
