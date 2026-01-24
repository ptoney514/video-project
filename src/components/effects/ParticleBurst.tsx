// ParticleBurst component - Celebration particles
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { colors } from '../../lib/design-tokens';

interface Particle {
  angle: number;
  distance: number;
  size: number;
  color: string;
  delay: number;
  type: 'circle' | 'star' | 'square';
}

interface ParticleBurstProps {
  startFrame?: number;
  x?: number;
  y?: number;
  particleCount?: number;
  duration?: number;
  colors?: string[];
  maxDistance?: number;
}

export const ParticleBurst: React.FC<ParticleBurstProps> = ({
  startFrame = 0,
  x = 960,
  y = 540,
  particleCount = 20,
  duration = 60,
  colors: particleColors = [
    colors.accent,
    colors.primary,
    colors.warning,
    '#FF6B6B',
    '#4ECDC4',
    '#FFE66D',
  ],
  maxDistance = 200,
}) => {
  const frame = useCurrentFrame();
  useVideoConfig(); // Required for Remotion rendering

  const localFrame = frame - startFrame;
  if (localFrame < 0 || localFrame > duration) return null;

  // Generate particles with seeded randomness (deterministic)
  const particles: Particle[] = [];
  for (let i = 0; i < particleCount; i++) {
    const seed = i * 12345;
    const pseudoRandom = (n: number) => {
      const x = Math.sin(seed + n) * 10000;
      return x - Math.floor(x);
    };

    particles.push({
      angle: pseudoRandom(1) * Math.PI * 2,
      distance: 50 + pseudoRandom(2) * (maxDistance - 50),
      size: 4 + pseudoRandom(3) * 8,
      color: particleColors[Math.floor(pseudoRandom(4) * particleColors.length)],
      delay: pseudoRandom(5) * 10,
      type: ['circle', 'star', 'square'][Math.floor(pseudoRandom(6) * 3)] as
        | 'circle'
        | 'star'
        | 'square',
    });
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        pointerEvents: 'none',
      }}
    >
      {particles.map((particle, index) => {
        const particleFrame = localFrame - particle.delay;
        if (particleFrame < 0) return null;

        // Explosion progress
        const explosionProgress = interpolate(
          particleFrame,
          [0, duration * 0.3],
          [0, 1],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }
        );

        // Gravity effect
        const gravityOffset = interpolate(
          particleFrame,
          [0, duration],
          [0, 100],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }
        );

        // Fade out
        const opacity = interpolate(
          particleFrame,
          [0, duration * 0.5, duration],
          [1, 1, 0],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }
        );

        // Position
        const currentDistance = particle.distance * explosionProgress;
        const particleX = Math.cos(particle.angle) * currentDistance;
        const particleY =
          Math.sin(particle.angle) * currentDistance + gravityOffset * 0.5;

        // Rotation
        const rotation = particleFrame * (5 + index * 2);

        // Scale (shrink as they fade)
        const scale = interpolate(
          particleFrame,
          [0, duration * 0.3, duration],
          [0.5, 1, 0.3],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }
        );

        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: particleX,
              top: particleY,
              transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`,
              opacity,
            }}
          >
            <ParticleShape
              type={particle.type}
              size={particle.size}
              color={particle.color}
            />
          </div>
        );
      })}
    </div>
  );
};

// Individual particle shapes
const ParticleShape: React.FC<{
  type: 'circle' | 'star' | 'square';
  size: number;
  color: string;
}> = ({ type, size, color }) => {
  switch (type) {
    case 'circle':
      return (
        <div
          style={{
            width: size,
            height: size,
            borderRadius: '50%',
            backgroundColor: color,
          }}
        />
      );
    case 'square':
      return (
        <div
          style={{
            width: size,
            height: size,
            borderRadius: 2,
            backgroundColor: color,
          }}
        />
      );
    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24">
          <polygon
            points="12,2 15,9 22,9 17,14 19,22 12,17 5,22 7,14 2,9 9,9"
            fill={color}
          />
        </svg>
      );
    default:
      return null;
  }
};
