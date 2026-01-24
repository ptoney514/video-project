// Scene 4: Integration (frames 10800-14400, 2:00)
// How HTML and CSS work together, AI as sub-contractor
import { useCurrentFrame, useVideoConfig, Sequence, interpolate, spring } from 'remotion';
import { FileIcon } from '../components/ui/FileIcon';
import { ChatWindow } from '../components/ui/ChatWindow';
import { TextOverlay } from '../components/annotations/TextOverlay';
import { colors, shadows } from '../lib/design-tokens';
import { fontStacks } from '../lib/fonts';
import { SPRING_CONFIGS } from '../lib/springs';
import { SCENE4_SEQUENCES } from '../lib/timing';

export const Scene4Integration: React.FC = () => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: colors.gray[50],
      }}
    >
      {/* Phase 1: Two files on desk (0-600) */}
      <Sequence durationInFrames={SCENE4_SEQUENCES.filesOnDesk.duration} premountFor={60}>
        <TwoFilesScene />
      </Sequence>

      {/* Phase 2: Browser merges files (600-1800) */}
      <Sequence from={SCENE4_SEQUENCES.browserMerge.start} durationInFrames={SCENE4_SEQUENCES.browserMerge.duration} premountFor={60}>
        <BrowserMergeScene />
      </Sequence>

      {/* Phase 3: AI as sub-contractor (1800-3600) */}
      <Sequence from={SCENE4_SEQUENCES.aiSubcontractor.start} durationInFrames={SCENE4_SEQUENCES.aiSubcontractor.duration} premountFor={60}>
        <AISubcontractorScene />
      </Sequence>
    </div>
  );
};

// Two files on desk
const TwoFilesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `linear-gradient(180deg, ${colors.gray[100]} 0%, ${colors.gray[200]} 100%)`,
      }}
    >
      <TextOverlay
        text="Two Files, One Website"
        fontSize="5xl"
        fontWeight="bold"
        color={colors.secondary}
        y="15%"
        duration={600}
      />

      <TextOverlay
        text="HTML + CSS = Complete Page"
        fontSize="2xl"
        fontWeight="medium"
        color={colors.gray[600]}
        y="23%"
        startFrame={60}
        duration={540}
      />

      {/* File icons */}
      <div
        style={{
          position: 'absolute',
          top: '45%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          alignItems: 'center',
          gap: 200,
        }}
      >
        <FileIcon
          type="html"
          filename="index.html"
          x={0}
          y={0}
          scale={1.5}
          floating={true}
          startFrame={90}
        />

        {/* Plus sign */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <PlusSign frame={frame} fps={fps} startFrame={180} />
        </div>

        <FileIcon
          type="css"
          filename="styles.css"
          x={0}
          y={0}
          scale={1.5}
          floating={true}
          startFrame={150}
        />
      </div>

      {/* Descriptions */}
      <div
        style={{
          position: 'absolute',
          bottom: 150,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 300,
        }}
      >
        <FileDescription
          frame={frame}
          fps={fps}
          title="Structure"
          description="What's on the page"
          color={colors.error}
          delay={200}
        />
        <FileDescription
          frame={frame}
          fps={fps}
          title="Style"
          description="How it looks"
          color={colors.primary}
          delay={250}
        />
      </div>
    </div>
  );
};

// Plus sign animation
const PlusSign: React.FC<{ frame: number; fps: number; startFrame: number }> = ({
  frame,
  fps,
  startFrame,
}) => {
  const progress = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 30,
  });

  return (
    <div
      style={{
        fontSize: 80,
        fontWeight: 300,
        color: colors.gray[400],
        opacity: progress,
        transform: `scale(${progress})`,
      }}
    >
      +
    </div>
  );
};

// File description
const FileDescription: React.FC<{
  frame: number;
  fps: number;
  title: string;
  description: string;
  color: string;
  delay: number;
}> = ({ frame, fps, title, description, color, delay }) => {
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 30,
  });

  return (
    <div
      style={{
        textAlign: 'center',
        opacity: progress,
        transform: `translateY(${(1 - progress) * 20}px)`,
      }}
    >
      <div
        style={{
          fontFamily: fontStacks.heading,
          fontSize: 20,
          fontWeight: 700,
          color,
          marginBottom: 8,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: fontStacks.body,
          fontSize: 16,
          color: colors.gray[600],
        }}
      >
        {description}
      </div>
    </div>
  );
};

// Browser merges files animation
const BrowserMergeScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Animation phases
  const filesSlideIn = interpolate(frame, [0, 120], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const mergeProgress = interpolate(frame, [200, 400], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const websiteReveal = interpolate(frame, [500, 700], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // File positions
  const htmlX = interpolate(mergeProgress, [0, 1], [350, 960]);
  const cssX = interpolate(mergeProgress, [0, 1], [1570, 960]);
  const filesScale = interpolate(mergeProgress, [0, 0.8, 1], [1, 1, 0]);
  const filesOpacity = interpolate(mergeProgress, [0.7, 1], [1, 0], {
    extrapolateLeft: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: colors.gray[100],
      }}
    >
      <TextOverlay
        text="The Browser Combines Them"
        fontSize="4xl"
        fontWeight="bold"
        color={colors.secondary}
        y="10%"
        duration={800}
      />

      {/* Files sliding in */}
      <div
        style={{
          opacity: filesOpacity,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: htmlX,
            top: '45%',
            transform: `translate(-50%, -50%) scale(${filesScale * filesSlideIn})`,
          }}
        >
          <FileIcon type="html" filename="index.html" showLabel={false} startFrame={0} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: cssX,
            top: '45%',
            transform: `translate(-50%, -50%) scale(${filesScale * filesSlideIn})`,
          }}
        >
          <FileIcon type="css" filename="styles.css" showLabel={false} startFrame={0} />
        </div>
      </div>

      {/* Merge flash */}
      {mergeProgress > 0.9 && mergeProgress < 1 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '45%',
            transform: 'translate(-50%, -50%)',
            width: 200,
            height: 200,
            borderRadius: '50%',
            backgroundColor: colors.primary,
            opacity: 0.3,
            filter: 'blur(40px)',
          }}
        />
      )}

      {/* Website result */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) scale(${websiteReveal})`,
          opacity: websiteReveal,
        }}
      >
        <WebsitePreview />
      </div>

      {/* Arrow and explanation */}
      {websiteReveal > 0.5 && (
        <div
          style={{
            position: 'absolute',
            bottom: 100,
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            opacity: interpolate(websiteReveal, [0.5, 1], [0, 1]),
          }}
        >
          <div
            style={{
              fontFamily: fontStacks.body,
              fontSize: 20,
              color: colors.gray[600],
            }}
          >
            HTML provides content, CSS makes it beautiful
          </div>
        </div>
      )}
    </div>
  );
};

// Website preview mock
const WebsitePreview: React.FC = () => (
  <div
    style={{
      width: 700,
      backgroundColor: colors.white,
      borderRadius: 16,
      overflow: 'hidden',
      boxShadow: shadows['2xl'],
    }}
  >
    {/* Browser bar */}
    <div
      style={{
        backgroundColor: colors.gray[200],
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <div style={{ display: 'flex', gap: 8 }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F57' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FEBC2E' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#28C840' }} />
      </div>
      <div
        style={{
          flex: 1,
          backgroundColor: colors.white,
          borderRadius: 6,
          padding: '6px 12px',
          fontSize: 13,
          color: colors.gray[500],
        }}
      >
        mywebsite.com
      </div>
    </div>

    {/* Website content */}
    <div style={{ padding: 30 }}>
      {/* Header */}
      <div
        style={{
          backgroundColor: colors.primary,
          padding: '16px 24px',
          borderRadius: 8,
          marginBottom: 20,
        }}
      >
        <span style={{ color: colors.white, fontWeight: 600, fontSize: 18 }}>My Website</span>
      </div>

      {/* Content grid */}
      <div style={{ display: 'flex', gap: 20 }}>
        <div style={{ flex: 2 }}>
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: colors.secondary,
              marginBottom: 12,
            }}
          >
            Welcome!
          </div>
          <div style={{ color: colors.gray[600], lineHeight: 1.6 }}>
            This is my website. HTML provides the structure, and CSS makes it look nice.
          </div>
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: colors.accent + '20',
            borderRadius: 8,
            padding: 16,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 600, color: colors.accentDark }}>Sidebar</div>
        </div>
      </div>
    </div>
  </div>
);

// AI as sub-contractor scene
const AISubcontractorScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chatMessages = [
    {
      role: 'user' as const,
      content: "Can you make the header blue?",
      delay: 0,
    },
    {
      role: 'assistant' as const,
      content: "Of course! Add this CSS: header { background-color: blue; }",
      delay: 60,
    },
    {
      role: 'user' as const,
      content: "And center the text?",
      delay: 180,
    },
    {
      role: 'assistant' as const,
      content: "Sure! Add: header { text-align: center; }",
      delay: 240,
    },
  ];

  // Phase timing
  const chatPhase = frame < 900;
  const summaryPhase = frame >= 900;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `linear-gradient(135deg, ${colors.gray[50]} 0%, ${colors.primary}10 100%)`,
      }}
    >
      <TextOverlay
        text="AI = Your Sub-Contractor"
        fontSize="5xl"
        fontWeight="bold"
        color={colors.secondary}
        y="8%"
        duration={1000}
      />

      <TextOverlay
        text="It writes the code, you manage the project"
        fontSize="xl"
        fontWeight="medium"
        color={colors.gray[600]}
        y="15%"
        startFrame={60}
        duration={940}
      />

      {/* Chat demo */}
      {chatPhase && (
        <ChatWindow
          x={500}
          y={520}
          width={550}
          height={450}
          messages={chatMessages}
          title="AI Assistant"
          startFrame={120}
          typewriterSpeed={2}
        />
      )}

      {/* Result preview */}
      {chatPhase && (
        <div
          style={{
            position: 'absolute',
            right: 100,
            top: '35%',
          }}
        >
          <ResultPreview frame={frame} fps={fps} />
        </div>
      )}

      {/* Summary message */}
      {summaryPhase && (
        <SummaryMessage frame={frame - 900} fps={fps} />
      )}
    </div>
  );
};

// Result preview showing changes
const ResultPreview: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const progress = spring({
    frame: Math.max(0, frame - 200),
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 40,
  });

  // Header color changes based on conversation
  const isBlue = frame > 400;
  const isCentered = frame > 600;

  return (
    <div
      style={{
        opacity: progress,
        transform: `scale(${progress})`,
      }}
    >
      <div
        style={{
          fontFamily: fontStacks.heading,
          fontSize: 14,
          fontWeight: 600,
          color: colors.gray[500],
          marginBottom: 12,
          textTransform: 'uppercase',
          letterSpacing: 2,
        }}
      >
        Live Preview
      </div>
      <div
        style={{
          width: 400,
          backgroundColor: colors.white,
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow: shadows.xl,
        }}
      >
        {/* Mini browser */}
        <div
          style={{
            backgroundColor: colors.gray[200],
            padding: '8px 12px',
            display: 'flex',
            gap: 6,
          }}
        >
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#FF5F57' }} />
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#FEBC2E' }} />
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#28C840' }} />
        </div>

        {/* Content */}
        <div style={{ padding: 16 }}>
          <div
            style={{
              backgroundColor: isBlue ? colors.primary : colors.gray[300],
              padding: 12,
              borderRadius: 6,
              marginBottom: 12,
              textAlign: isCentered ? 'center' : 'left',
            }}
          >
            <span
              style={{
                color: isBlue ? colors.white : colors.secondary,
                fontWeight: 600,
              }}
            >
              My Header
            </span>
          </div>
          <div style={{ height: 60, backgroundColor: colors.gray[100], borderRadius: 6 }} />
        </div>
      </div>
    </div>
  );
};

// Summary message
const SummaryMessage: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const progress = spring({
    frame,
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 50,
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: `translate(-50%, -50%) scale(${progress})`,
        textAlign: 'center',
        opacity: progress,
      }}
    >
      <div
        style={{
          backgroundColor: colors.white,
          borderRadius: 24,
          padding: '60px 80px',
          boxShadow: shadows['2xl'],
        }}
      >
        <div style={{ fontSize: 64, marginBottom: 24 }}>👔</div>
        <div
          style={{
            fontFamily: fontStacks.heading,
            fontSize: 48,
            fontWeight: 700,
            color: colors.secondary,
            marginBottom: 16,
          }}
        >
          You = The Project Manager
        </div>
        <div
          style={{
            fontFamily: fontStacks.body,
            fontSize: 24,
            color: colors.gray[600],
            maxWidth: 600,
            lineHeight: 1.6,
          }}
        >
          You don't need to memorize everything.<br />
          You just need to understand the concepts<br />
          and communicate what you want.
        </div>
      </div>
    </div>
  );
};
