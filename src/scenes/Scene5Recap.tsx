// Scene 5: ROI Recap (frames 14400-18000, 2 minutes)
// Final recap with checklist and celebration
import { useCurrentFrame, useVideoConfig, Sequence, interpolate, spring } from 'remotion';
import { Tablet } from '../components/ui/Tablet';
import { Checklist } from '../components/effects/Checklist';
import { CheckmarkPop } from '../components/effects/CheckmarkPop';
import { ParticleBurst } from '../components/effects/ParticleBurst';
import { TextOverlay } from '../components/annotations/TextOverlay';
import { colors } from '../lib/design-tokens';
import { fontStacks } from '../lib/fonts';
import { SPRING_CONFIGS } from '../lib/springs';
import { SCENE5_SEQUENCES } from '../lib/timing';

export const Scene5Recap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: `linear-gradient(135deg, ${colors.gray[50]} 0%, ${colors.gray[100]} 50%, ${colors.primaryLight}15 100%)`,
      }}
    >
      {/* Decorative background shapes */}
      <BackgroundShapes frame={frame} fps={fps} />

      {/* Title */}
      <Sequence durationInFrames={600} premountFor={30}>
        <TextOverlay
          text="What You've Learned"
          fontSize="6xl"
          fontWeight="bold"
          color={colors.secondary}
          y="12%"
          duration={600}
        />
      </Sequence>

      {/* Tablet intro with animated content (0-600) */}
      <Sequence from={SCENE5_SEQUENCES.tabletIntro.start} durationInFrames={3000} premountFor={60}>
        <TabletWithContent />
      </Sequence>

      {/* Main checklist reveal (600-2400) */}
      <Sequence from={SCENE5_SEQUENCES.checklistReveal.start} durationInFrames={2400} premountFor={30}>
        <Checklist
          items={[
            {
              text: 'HTML = The Frame',
              subtext: 'Structure and content of your website',
              icon: '🏗️',
            },
            {
              text: 'CSS = The Design',
              subtext: 'Colors, fonts, spacing, and style',
              icon: '🎨',
            },
            {
              text: 'You = The Project Manager',
              subtext: 'Direct changes with confidence',
              icon: '👔',
            },
          ]}
          x={960}
          y={540}
          width={900}
          staggerDelay={60}
        />
      </Sequence>

      {/* Celebration particles (2400-3000) */}
      <Sequence from={SCENE5_SEQUENCES.celebration.start} durationInFrames={600} premountFor={30}>
        <CelebrationSequence />
      </Sequence>

      {/* Closing message (3000-3600) */}
      <Sequence from={SCENE5_SEQUENCES.closingMessage.start} durationInFrames={600} premountFor={30}>
        <ClosingMessage />
      </Sequence>
    </div>
  );
};

// Background decorative shapes
const BackgroundShapes: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const shapes = [
    { x: '10%', y: '20%', size: 200, color: colors.primary, delay: 0 },
    { x: '85%', y: '15%', size: 150, color: colors.accent, delay: 10 },
    { x: '90%', y: '70%', size: 180, color: colors.primary, delay: 20 },
    { x: '5%', y: '80%', size: 120, color: colors.accent, delay: 15 },
  ];

  return (
    <>
      {shapes.map((shape, index) => {
        const progress = spring({
          frame: Math.max(0, frame - shape.delay),
          fps,
          config: SPRING_CONFIGS.gentle,
          durationInFrames: 60,
        });

        // Subtle floating animation
        const floatY = Math.sin((frame + index * 100) / 60) * 10;

        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: shape.x,
              top: shape.y,
              width: shape.size,
              height: shape.size,
              borderRadius: '50%',
              backgroundColor: shape.color,
              opacity: progress * 0.1,
              transform: `translate(-50%, -50%) translateY(${floatY}px) scale(${progress})`,
              filter: 'blur(40px)',
            }}
          />
        );
      })}
    </>
  );
};

// Tablet with animated checklist content
const TabletWithContent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitProgress = interpolate(frame, [500, 600], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const tabletX = interpolate(exitProgress, [0, 1], [300, -400]);
  const opacity = interpolate(exitProgress, [0, 1], [1, 0]);

  const screenContent = (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: `linear-gradient(180deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`,
        padding: 30,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: 20,
          paddingBottom: 20,
          borderBottom: '2px solid rgba(255,255,255,0.2)',
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: colors.white,
            fontFamily: fontStacks.heading,
          }}
        >
          Your Progress
        </div>
      </div>

      {/* Progress items */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {['HTML Basics', 'CSS Styling', 'Integration'].map((item, index) => {
          const itemDelay = 30 + index * 40;
          const itemProgress = spring({
            frame: Math.max(0, frame - itemDelay),
            fps,
            config: SPRING_CONFIGS.bouncy,
          });

          return (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: 16,
                backgroundColor: 'rgba(255,255,255,0.15)',
                borderRadius: 12,
                opacity: itemProgress,
                transform: `translateX(${(1 - itemProgress) * 30}px)`,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  backgroundColor: colors.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: colors.white,
                  fontSize: 18,
                }}
              >
                ✓
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 500,
                  color: colors.white,
                  fontFamily: fontStacks.body,
                }}
              >
                {item}
              </div>
            </div>
          );
        })}
      </div>

      {/* Completion badge */}
      <div
        style={{
          textAlign: 'center',
          marginTop: 20,
          padding: 16,
          backgroundColor: colors.accent,
          borderRadius: 12,
        }}
      >
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: colors.white,
            fontFamily: fontStacks.heading,
          }}
        >
          100% Complete!
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ opacity }}>
      <Tablet
        x={tabletX + 300}
        y={540}
        scale={0.8}
        rotation={-5}
        screenContent={screenContent}
        floating={true}
      />
    </div>
  );
};

// Celebration sequence with particles
const CelebrationSequence: React.FC = () => {
  return (
    <>
      {/* Multiple particle bursts */}
      <ParticleBurst x={960} y={300} particleCount={30} duration={90} />
      <ParticleBurst x={400} y={400} particleCount={20} duration={80} startFrame={10} />
      <ParticleBurst x={1520} y={400} particleCount={20} duration={80} startFrame={15} />

      {/* Big checkmark */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '25%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <CheckmarkPop
          size={100}
          color={colors.white}
          backgroundColor={colors.accent}
          startFrame={20}
        />
      </div>

      {/* Success text */}
      <TextOverlay
        text="You Did It!"
        fontSize={72}
        fontWeight="extrabold"
        color={colors.accent}
        y="25%"
        startFrame={30}
        duration={570}
      />
    </>
  );
};

// Closing message
const ClosingMessage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 45,
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 100,
        left: '50%',
        transform: 'translate(-50%, 0)',
        textAlign: 'center',
        opacity: progress,
      }}
    >
      <div
        style={{
          fontSize: 32,
          fontWeight: 600,
          color: colors.secondary,
          fontFamily: fontStacks.heading,
          marginBottom: 16,
        }}
      >
        Ready to take control of your digital real estate?
      </div>
      <div
        style={{
          fontSize: 20,
          color: colors.gray[600],
          fontFamily: fontStacks.body,
        }}
      >
        Start with the basics. Build from there.
      </div>
    </div>
  );
};
