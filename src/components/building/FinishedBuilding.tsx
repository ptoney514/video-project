// FinishedBuilding component - Polished building with walls, windows, landscaping
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { colors } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface FinishedBuildingProps {
  startFrame?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  primaryColor?: string;
  showDetails?: boolean;
}

export const FinishedBuilding: React.FC<FinishedBuildingProps> = ({
  startFrame = 0,
  x = 960,
  y = 700,
  width = 500,
  height = 350,
  primaryColor = colors.primary,
  showDetails = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Overall building entry
  const buildingProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 50,
  });

  const roofHeight = 120;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, 100%)',
        width,
        height: height + roofHeight,
        opacity: buildingProgress,
      }}
    >
      {/* Foundation */}
      <Foundation localFrame={localFrame} fps={fps} width={width} />

      {/* Main walls */}
      <Walls
        localFrame={localFrame}
        fps={fps}
        width={width}
        height={height}
        color={primaryColor}
      />

      {/* Windows */}
      <Windows localFrame={localFrame} fps={fps} width={width} height={height} />

      {/* Door */}
      <Door localFrame={localFrame} fps={fps} />

      {/* Roof */}
      <Roof
        localFrame={localFrame}
        fps={fps}
        width={width}
        height={height}
        roofHeight={roofHeight}
      />

      {/* Details */}
      {showDetails && (
        <>
          <Landscaping localFrame={localFrame} fps={fps} width={width} />
          <Chimney localFrame={localFrame} fps={fps} width={width} height={height} roofHeight={roofHeight} />
        </>
      )}
    </div>
  );
};

// Foundation base
const Foundation: React.FC<{ localFrame: number; fps: number; width: number }> = ({
  localFrame,
  fps,
  width,
}) => {
  const progress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 25,
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: -20,
        width: width + 40,
        height: 20,
        backgroundColor: colors.concrete,
        borderRadius: 4,
        opacity: progress,
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
      }}
    />
  );
};

// Main walls
const Walls: React.FC<{
  localFrame: number;
  fps: number;
  width: number;
  height: number;
  color: string;
}> = ({ localFrame, fps, width, height, color }) => {
  const progress = spring({
    frame: Math.max(0, localFrame - 10),
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 40,
  });

  const wallHeight = height * progress;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 20,
        left: 0,
        width,
        height: wallHeight,
        background: `linear-gradient(180deg, ${color}F0 0%, ${color} 100%)`,
        borderRadius: '8px 8px 0 0',
        boxShadow: 'inset 0 0 40px rgba(0,0,0,0.1)',
      }}
    >
      {/* Siding texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 18px,
            rgba(0,0,0,0.05) 18px,
            rgba(0,0,0,0.05) 20px
          )`,
          borderRadius: '8px 8px 0 0',
        }}
      />
    </div>
  );
};

// Windows
const Windows: React.FC<{
  localFrame: number;
  fps: number;
  width: number;
  height: number;
}> = ({ localFrame, fps, width, height }) => {
  const windowPositions = [
    { x: width * 0.2, y: height * 0.4 },
    { x: width * 0.8, y: height * 0.4 },
  ];

  return (
    <>
      {windowPositions.map((pos, index) => {
        const windowDelay = 50 + index * 15;
        const progress = spring({
          frame: Math.max(0, localFrame - windowDelay),
          fps,
          config: SPRING_CONFIGS.bouncy,
          durationInFrames: 30,
        });

        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              bottom: pos.y + 20,
              left: pos.x,
              transform: `translate(-50%, 0) scale(${progress})`,
              width: 80,
              height: 100,
            }}
          >
            {/* Window frame */}
            <div
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: colors.white,
                borderRadius: 4,
                border: '4px solid #5D4E37',
                overflow: 'hidden',
                boxShadow: 'inset 0 0 20px rgba(0,0,0,0.1)',
              }}
            >
              {/* Glass */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: `linear-gradient(135deg, ${colors.glass}80 0%, ${colors.sky}40 100%)`,
                }}
              />

              {/* Window cross */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: 0,
                  right: 0,
                  height: 4,
                  backgroundColor: '#5D4E37',
                  transform: 'translateY(-50%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: 0,
                  bottom: 0,
                  width: 4,
                  backgroundColor: '#5D4E37',
                  transform: 'translateX(-50%)',
                }}
              />
            </div>

            {/* Window sill */}
            <div
              style={{
                position: 'absolute',
                bottom: -8,
                left: -8,
                right: -8,
                height: 8,
                backgroundColor: '#5D4E37',
                borderRadius: 2,
              }}
            />
          </div>
        );
      })}
    </>
  );
};

// Front door
const Door: React.FC<{
  localFrame: number;
  fps: number;
}> = ({ localFrame, fps }) => {
  const progress = spring({
    frame: Math.max(0, localFrame - 60),
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 35,
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 20,
        left: '50%',
        transform: `translate(-50%, 0) scale(${progress})`,
        transformOrigin: 'bottom center',
      }}
    >
      {/* Door frame */}
      <div
        style={{
          width: 70,
          height: 130,
          backgroundColor: '#4A3728',
          borderRadius: '8px 8px 0 0',
          padding: 6,
        }}
      >
        {/* Door panel */}
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#6B4423',
            borderRadius: '6px 6px 0 0',
            position: 'relative',
          }}
        >
          {/* Door panels */}
          <div
            style={{
              position: 'absolute',
              top: 12,
              left: 8,
              right: 8,
              height: 40,
              backgroundColor: '#5D3A1A',
              borderRadius: 4,
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 60,
              left: 8,
              right: 8,
              height: 50,
              backgroundColor: '#5D3A1A',
              borderRadius: 4,
            }}
          />

          {/* Door handle */}
          <div
            style={{
              position: 'absolute',
              top: '55%',
              right: 10,
              width: 8,
              height: 16,
              backgroundColor: '#C9A962',
              borderRadius: 4,
              boxShadow: '1px 1px 2px rgba(0,0,0,0.3)',
            }}
          />
        </div>
      </div>

      {/* Welcome mat */}
      <div
        style={{
          position: 'absolute',
          bottom: -8,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 90,
          height: 10,
          backgroundColor: '#8B7355',
          borderRadius: 2,
        }}
      />
    </div>
  );
};

// Roof
const Roof: React.FC<{
  localFrame: number;
  fps: number;
  width: number;
  height: number;
  roofHeight: number;
}> = ({ localFrame, fps, width, height, roofHeight }) => {
  const progress = spring({
    frame: Math.max(0, localFrame - 40),
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 40,
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: height + 20,
        left: -30,
        width: width + 60,
        height: roofHeight,
        opacity: progress,
        transform: `translateY(${(1 - progress) * 30}px)`,
      }}
    >
      {/* Roof shape */}
      <svg
        width={width + 60}
        height={roofHeight}
        viewBox={`0 0 ${width + 60} ${roofHeight}`}
        style={{ position: 'absolute', bottom: 0 }}
      >
        <defs>
          <linearGradient id="roofGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B4513" />
            <stop offset="100%" stopColor="#654321" />
          </linearGradient>
        </defs>
        <polygon
          points={`0,${roofHeight} ${(width + 60) / 2},0 ${width + 60},${roofHeight}`}
          fill="url(#roofGradient)"
        />
        {/* Roof edge highlight */}
        <line
          x1="0"
          y1={roofHeight}
          x2={(width + 60) / 2}
          y2="0"
          stroke="#A0522D"
          strokeWidth="4"
        />
        <line
          x1={(width + 60) / 2}
          y1="0"
          x2={width + 60}
          y2={roofHeight}
          stroke="#6B4423"
          strokeWidth="4"
        />
      </svg>

      {/* Shingle texture */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 30,
          width: width,
          height: roofHeight - 10,
          clipPath: `polygon(0 100%, 50% 0, 100% 100%)`,
          backgroundImage: `repeating-linear-gradient(
            180deg,
            transparent,
            transparent 15px,
            rgba(0,0,0,0.1) 15px,
            rgba(0,0,0,0.1) 16px
          )`,
        }}
      />
    </div>
  );
};

// Landscaping (bushes, path)
const Landscaping: React.FC<{ localFrame: number; fps: number; width: number }> = ({
  localFrame,
  fps,
  width,
}) => {
  const progress = spring({
    frame: Math.max(0, localFrame - 80),
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 40,
  });

  return (
    <>
      {/* Bushes */}
      {[-1, 1].map((side, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            bottom: 10,
            left: side === -1 ? 30 : width - 70,
            transform: `scale(${progress})`,
          }}
        >
          <div
            style={{
              width: 50,
              height: 35,
              backgroundColor: '#228B22',
              borderRadius: '50% 50% 40% 40%',
              boxShadow: 'inset -5px -5px 15px rgba(0,0,0,0.2)',
            }}
          />
        </div>
      ))}

      {/* Walkway */}
      <div
        style={{
          position: 'absolute',
          bottom: -30,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 60,
          height: 40,
          background: `linear-gradient(180deg, ${colors.concrete} 0%, ${colors.gray[400]} 100%)`,
          opacity: progress,
          clipPath: 'polygon(20% 0, 80% 0, 100% 100%, 0 100%)',
        }}
      />
    </>
  );
};

// Chimney
const Chimney: React.FC<{
  localFrame: number;
  fps: number;
  width: number;
  height: number;
  roofHeight: number;
}> = ({ localFrame, fps, width, height, roofHeight }) => {
  const progress = spring({
    frame: Math.max(0, localFrame - 70),
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 25,
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: height + roofHeight - 20,
        left: width * 0.75,
        transform: `translateX(-50%) scaleY(${progress})`,
        transformOrigin: 'bottom',
      }}
    >
      <div
        style={{
          width: 40,
          height: 60,
          backgroundColor: colors.brick,
          borderRadius: '4px 4px 0 0',
        }}
      >
        {/* Brick texture */}
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 10px,
                rgba(0,0,0,0.2) 10px,
                rgba(0,0,0,0.2) 12px
              ),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 18px,
                rgba(0,0,0,0.1) 18px,
                rgba(0,0,0,0.1) 20px
              )
            `,
            borderRadius: '4px 4px 0 0',
          }}
        />
      </div>
      {/* Chimney cap */}
      <div
        style={{
          position: 'absolute',
          top: -8,
          left: -4,
          right: -4,
          height: 8,
          backgroundColor: '#8B0000',
          borderRadius: 2,
        }}
      />
    </div>
  );
};
