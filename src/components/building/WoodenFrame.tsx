// WoodenFrame component - Studs, beams, trusses (house frame)
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { colors } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface WoodenFrameProps {
  startFrame?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

export const WoodenFrame: React.FC<WoodenFrameProps> = ({
  startFrame = 0,
  x = 960,
  y = 700,
  width = 500,
  height = 350,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  const studCount = 9;
  const studSpacing = width / (studCount - 1);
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
      }}
    >
      {/* Foundation/sill plate */}
      <FoundationBeam
        localFrame={localFrame}
        fps={fps}
        width={width}
        delay={0}
      />

      {/* Vertical studs */}
      {Array.from({ length: studCount }).map((_, index) => (
        <Stud
          key={`stud-${index}`}
          localFrame={localFrame}
          fps={fps}
          x={index * studSpacing}
          height={height}
          delay={20 + index * 5}
        />
      ))}

      {/* Top plate */}
      <TopPlate
        localFrame={localFrame}
        fps={fps}
        width={width}
        height={height}
        delay={70}
      />

      {/* Window opening frames */}
      <WindowOpening
        localFrame={localFrame}
        fps={fps}
        x={studSpacing * 2}
        width={studSpacing * 2}
        height={height}
        delay={90}
      />

      <WindowOpening
        localFrame={localFrame}
        fps={fps}
        x={studSpacing * 5}
        width={studSpacing * 2}
        height={height}
        delay={100}
      />

      {/* Door opening frame */}
      <DoorOpening
        localFrame={localFrame}
        fps={fps}
        x={width / 2 - studSpacing}
        width={studSpacing * 2}
        height={height}
        delay={110}
      />

      {/* Roof trusses */}
      <RoofTruss
        localFrame={localFrame}
        fps={fps}
        width={width}
        height={height}
        roofHeight={roofHeight}
        delay={130}
      />

      {/* Cross bracing */}
      <CrossBracing
        localFrame={localFrame}
        fps={fps}
        width={width}
        height={height}
        delay={160}
      />
    </div>
  );
};

// Foundation beam
const FoundationBeam: React.FC<{
  localFrame: number;
  fps: number;
  width: number;
  delay: number;
}> = ({ localFrame, fps, width, delay }) => {
  const progress = spring({
    frame: Math.max(0, localFrame - delay),
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 30,
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: width * progress,
        height: 16,
        backgroundColor: colors.wood,
        borderRadius: 2,
        boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
      }}
    />
  );
};

// Vertical stud
const Stud: React.FC<{
  localFrame: number;
  fps: number;
  x: number;
  height: number;
  delay: number;
}> = ({ localFrame, fps, x, height, delay }) => {
  const progress = spring({
    frame: Math.max(0, localFrame - delay),
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 25,
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 16,
        left: x - 6,
        width: 12,
        height: (height - 16) * progress,
        backgroundColor: colors.wood,
        borderRadius: 2,
        boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.15)',
      }}
    />
  );
};

// Top plate beam
const TopPlate: React.FC<{
  localFrame: number;
  fps: number;
  width: number;
  height: number;
  delay: number;
}> = ({ localFrame, fps, width, height, delay }) => {
  const progress = spring({
    frame: Math.max(0, localFrame - delay),
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 30,
  });

  return (
    <>
      {/* Double top plate for strength */}
      <div
        style={{
          position: 'absolute',
          bottom: height,
          left: 0,
          width: width * progress,
          height: 12,
          backgroundColor: colors.wood,
          borderRadius: 2,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: height + 12,
          left: 0,
          width: width * progress,
          height: 12,
          backgroundColor: colors.woodDark,
          borderRadius: 2,
        }}
      />
    </>
  );
};

// Window opening frame
const WindowOpening: React.FC<{
  localFrame: number;
  fps: number;
  x: number;
  width: number;
  height: number;
  delay: number;
}> = ({ localFrame, fps, x, width, height, delay }) => {
  const progress = spring({
    frame: Math.max(0, localFrame - delay),
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 25,
  });

  const windowTop = height * 0.65;
  const windowBottom = height * 0.25;

  return (
    <g style={{ opacity: progress }}>
      {/* Header */}
      <div
        style={{
          position: 'absolute',
          bottom: windowTop,
          left: x,
          width: width * progress,
          height: 14,
          backgroundColor: colors.woodDark,
          borderRadius: 2,
        }}
      />
      {/* Sill */}
      <div
        style={{
          position: 'absolute',
          bottom: windowBottom,
          left: x,
          width: width * progress,
          height: 10,
          backgroundColor: colors.wood,
          borderRadius: 2,
        }}
      />
    </g>
  );
};

// Door opening frame
const DoorOpening: React.FC<{
  localFrame: number;
  fps: number;
  x: number;
  width: number;
  height: number;
  delay: number;
}> = ({ localFrame, fps, x, width, height, delay }) => {
  const progress = spring({
    frame: Math.max(0, localFrame - delay),
    fps,
    config: SPRING_CONFIGS.snappy,
    durationInFrames: 25,
  });

  const doorHeight = height * 0.75;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 16,
        left: x,
        width,
        height: doorHeight,
        opacity: progress,
      }}
    >
      {/* Door header */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: width * progress,
          height: 16,
          backgroundColor: colors.woodDark,
          borderRadius: 2,
        }}
      />
    </div>
  );
};

// Roof truss
const RoofTruss: React.FC<{
  localFrame: number;
  fps: number;
  width: number;
  height: number;
  roofHeight: number;
  delay: number;
}> = ({ localFrame, fps, width, height, roofHeight, delay }) => {
  const progress = spring({
    frame: Math.max(0, localFrame - delay),
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 40,
  });

  const peakX = width / 2;
  const baseY = height + 24;

  return (
    <svg
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width,
        height: height + roofHeight,
        overflow: 'visible',
        opacity: progress,
      }}
    >
      {/* Left rafter */}
      <line
        x1="0"
        y1={height + roofHeight - baseY}
        x2={peakX}
        y2={roofHeight}
        stroke={colors.wood}
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray={300}
        strokeDashoffset={(1 - progress) * 300}
      />
      {/* Right rafter */}
      <line
        x1={width}
        y1={height + roofHeight - baseY}
        x2={peakX}
        y2={roofHeight}
        stroke={colors.wood}
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray={300}
        strokeDashoffset={(1 - progress) * 300}
      />
      {/* Ridge beam */}
      <circle cx={peakX} cy={roofHeight} r="10" fill={colors.woodDark} opacity={progress} />
    </svg>
  );
};

// Cross bracing
const CrossBracing: React.FC<{
  localFrame: number;
  fps: number;
  width: number;
  height: number;
  delay: number;
}> = ({ localFrame, fps, width, height, delay }) => {
  const progress = spring({
    frame: Math.max(0, localFrame - delay),
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 30,
  });

  return (
    <svg
      style={{
        position: 'absolute',
        bottom: 16,
        left: width * 0.75,
        width: width * 0.25,
        height: height - 16,
        overflow: 'visible',
        opacity: progress * 0.8,
      }}
    >
      {/* X brace */}
      <line
        x1="0"
        y1={height - 16}
        x2={width * 0.25}
        y2="0"
        stroke={colors.wood}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={500}
        strokeDashoffset={(1 - progress) * 500}
      />
      <line
        x1={width * 0.25}
        y1={height - 16}
        x2="0"
        y2="0"
        stroke={colors.wood}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={500}
        strokeDashoffset={(1 - progress) * 500}
      />
    </svg>
  );
};
