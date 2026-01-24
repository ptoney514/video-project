// BuildingTransition component - Animates from wooden frame to finished building
import { useCurrentFrame, interpolate } from 'remotion';
import { WoodenFrame } from './WoodenFrame';
import { FinishedBuilding } from './FinishedBuilding';

interface BuildingTransitionProps {
  startFrame?: number;
  transitionDuration?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

export const BuildingTransition: React.FC<BuildingTransitionProps> = ({
  startFrame = 0,
  transitionDuration = 120,
  x = 960,
  y = 700,
  width = 500,
  height = 350,
}) => {
  const frame = useCurrentFrame();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Transition progress
  const transitionProgress = interpolate(localFrame, [0, transitionDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Frame fades out as building fades in
  const frameOpacity = interpolate(transitionProgress, [0, 0.3, 0.5], [1, 1, 0], {
    extrapolateRight: 'clamp',
  });

  const buildingOpacity = interpolate(transitionProgress, [0.3, 0.5, 1], [0, 0.5, 1], {
    extrapolateLeft: 'clamp',
  });

  // Construction dust/particles effect during transition
  const showDust = transitionProgress > 0.2 && transitionProgress < 0.7;

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
      }}
    >
      {/* Wooden frame (fading out) */}
      <div style={{ opacity: frameOpacity }}>
        <WoodenFrame x={x} y={y} width={width} height={height} startFrame={0} />
      </div>

      {/* Construction dust particles */}
      {showDust && (
        <ConstructionDust
          x={x}
          y={y - 200}
          progress={transitionProgress}
          frame={localFrame}
        />
      )}

      {/* Finished building (fading in) */}
      <div style={{ opacity: buildingOpacity }}>
        <FinishedBuilding
          x={x}
          y={y}
          width={width}
          height={height}
          startFrame={0}
        />
      </div>
    </div>
  );
};

// Construction dust effect
const ConstructionDust: React.FC<{
  x: number;
  y: number;
  progress: number;
  frame: number;
}> = ({ x, y, progress, frame }) => {
  const particles = Array.from({ length: 15 }, (_, i) => {
    const seed = i * 7919;
    const pseudoRandom = (n: number) => {
      const val = Math.sin(seed + n) * 10000;
      return val - Math.floor(val);
    };

    return {
      offsetX: (pseudoRandom(1) - 0.5) * 400,
      offsetY: (pseudoRandom(2) - 0.5) * 200,
      size: 4 + pseudoRandom(3) * 12,
      delay: pseudoRandom(4) * 30,
      speed: 0.5 + pseudoRandom(5) * 1.5,
    };
  });

  const dustIntensity = interpolate(progress, [0.2, 0.4, 0.6, 0.7], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        opacity: dustIntensity,
        pointerEvents: 'none',
      }}
    >
      {particles.map((particle, i) => {
        const particleFrame = frame - particle.delay;
        if (particleFrame < 0) return null;

        const particleY = particle.offsetY - particleFrame * particle.speed;
        const particleOpacity = interpolate(
          particleFrame,
          [0, 20, 60],
          [0, 1, 0],
          { extrapolateRight: 'clamp' }
        );

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: particle.offsetX,
              top: particleY,
              width: particle.size,
              height: particle.size,
              borderRadius: '50%',
              backgroundColor: 'rgba(180, 160, 140, 0.6)',
              filter: 'blur(2px)',
              opacity: particleOpacity,
            }}
          />
        );
      })}
    </div>
  );
};
