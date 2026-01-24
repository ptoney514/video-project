// Scene 1: The Business Case (frames 0-1350, 45 seconds)
// Shows the problem: paying for simple website fixes
import { useCurrentFrame, useVideoConfig, Sequence, interpolate, spring } from 'remotion';
import { Invoice } from '../components/ui/Invoice';
import { Laptop } from '../components/ui/Laptop';
import { Hand } from '../components/ui/Hand';
import { TextOverlay } from '../components/annotations/TextOverlay';
import { colors } from '../lib/design-tokens';
import { SPRING_CONFIGS } from '../lib/springs';
import { SCENE1_SEQUENCES } from '../lib/timing';

export const Scene1BusinessCase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background - wooden desk gradient
  const bgProgress = spring({
    frame,
    fps,
    config: SPRING_CONFIGS.gentle,
    durationInFrames: 60,
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Wooden desk background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(180deg,
            ${colors.gray[100]} 0%,
            #D4A574 40%,
            #C49A6C 60%,
            #B8906C 100%)`,
          opacity: bgProgress,
        }}
      />

      {/* Wood grain texture overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 100px,
            rgba(139, 105, 20, 0.1) 100px,
            rgba(139, 105, 20, 0.1) 102px
          )`,
          opacity: 0.5,
        }}
      />

      {/* Scene content */}

      {/* Invoice close-up (0-240) */}
      <Sequence from={SCENE1_SEQUENCES.invoiceCloseup.start} durationInFrames={750} premountFor={30}>
        <InvoiceCloseup />
      </Sequence>

      {/* Hand slides invoice (240-450) */}
      <Sequence from={SCENE1_SEQUENCES.handSlideReveal.start} durationInFrames={300} premountFor={30}>
        <Hand
          startX={-100}
          startY={400}
          endX={300}
          endY={400}
          moveDuration={90}
          rotation={-20}
          scale={1.5}
        />
      </Sequence>

      {/* Text overlay: "Stop Paying for Typos." (150-510) */}
      <Sequence from={SCENE1_SEQUENCES.textOverlay.start} durationInFrames={600} premountFor={30}>
        <TextOverlay
          text="Stop Paying for Typos."
          fontSize="6xl"
          fontWeight="bold"
          color={colors.secondary}
          y="15%"
          shadow={true}
          duration={600}
        />
      </Sequence>

      {/* Laptop reveal (450-750) */}
      <Sequence from={SCENE1_SEQUENCES.laptopReveal.start} durationInFrames={600} premountFor={60}>
        <LaptopReveal />
      </Sequence>

      {/* Second message */}
      <Sequence from={600} durationInFrames={500} premountFor={30}>
        <TextOverlay
          text="Learn the basics.\nSave thousands."
          fontSize="5xl"
          fontWeight="semibold"
          color={colors.primary}
          y="20%"
          shadow={true}
          duration={500}
        />
      </Sequence>

      {/* Transition message */}
      <Sequence from={1100} durationInFrames={250} premountFor={30}>
        <TextOverlay
          text="Let's build your digital real estate..."
          fontSize="4xl"
          fontWeight="medium"
          color={colors.secondary}
          y="50%"
          shadow={true}
          duration={250}
        />
      </Sequence>
    </div>
  );
};

// Invoice close-up sub-component
const InvoiceCloseup: React.FC = () => {
  const frame = useCurrentFrame();

  // Invoice starts centered, then slides left
  const slideProgress = interpolate(frame, [180, 300], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const x = interpolate(slideProgress, [0, 1], [960, 500]);
  const invoiceScale = interpolate(slideProgress, [0, 1], [1.2, 0.9]);

  return (
    <Invoice
      x={x}
      y={550}
      scale={invoiceScale}
      rotation={-3}
    />
  );
};

// Laptop reveal sub-component
const LaptopReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const revealProgress = spring({
    frame,
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 60,
  });

  const x = interpolate(revealProgress, [0, 1], [1400, 1200]);

  return (
    <Laptop
      x={x}
      y={520}
      scale={0.85}
      screenContent={<WebsitePreview />}
    />
  );
};

// Simple website preview for the laptop screen
const WebsitePreview: React.FC = () => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#F7FAFC',
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Browser bar */}
      <div
        style={{
          backgroundColor: colors.gray[200],
          borderRadius: '6px 6px 0 0',
          padding: '6px 10px',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <div style={{ display: 'flex', gap: 4 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#FF5F57' }} />
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#FEBC2E' }} />
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#28C840' }} />
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: colors.white,
            borderRadius: 3,
            padding: '2px 8px',
            fontSize: 9,
            color: colors.gray[500],
          }}
        >
          mywebsite.com
        </div>
      </div>

      {/* Website content with error */}
      <div
        style={{
          flex: 1,
          backgroundColor: colors.white,
          padding: 16,
          borderRadius: '0 0 6px 6px',
        }}
      >
        {/* Header */}
        <div
          style={{
            backgroundColor: colors.primary,
            padding: '8px 12px',
            borderRadius: 4,
            marginBottom: 12,
            color: colors.white,
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          My Business
        </div>

        {/* Content with typo highlighted */}
        <div style={{ fontSize: 10, color: colors.secondary, lineHeight: 1.6 }}>
          <p style={{ marginBottom: 8 }}>
            Welcome to{' '}
            <span
              style={{
                backgroundColor: '#FED7D7',
                padding: '2px 4px',
                borderRadius: 2,
              }}
            >
              teh
            </span>{' '}
            best service in town!
          </p>
          <p style={{ color: colors.gray[500], fontSize: 9 }}>
            We offer amazing solutions for your needs.
          </p>
        </div>
      </div>
    </div>
  );
};
