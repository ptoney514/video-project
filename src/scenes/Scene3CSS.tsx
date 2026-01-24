// Scene 3: CSS / Interior Design (frames 6300-10800, 2:30)
// Interior design metaphor for CSS styling
import { useCurrentFrame, useVideoConfig, Sequence, spring } from 'remotion';
import { BuildingTransition } from '../components/building/BuildingTransition';
import { CodeEditor } from '../components/code/CodeEditor';
import { CSSSyntaxPattern } from '../components/diagrams/CSSSyntaxPattern';
import { PaddingMarginDiagram } from '../components/diagrams/PaddingMarginDiagram';
import { TextOverlay } from '../components/annotations/TextOverlay';
import { colors } from '../lib/design-tokens';
import { fontStacks } from '../lib/fonts';
import { SPRING_CONFIGS } from '../lib/springs';
import { SCENE3_SEQUENCES } from '../lib/timing';
import { t } from '../components/code/SyntaxHighlight';

export const Scene3CSS: React.FC = () => {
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
      {/* Phase 1: Building Transformation (0-900) */}
      <Sequence durationInFrames={SCENE3_SEQUENCES.transformation.duration} premountFor={60}>
        <BuildingTransformationScene />
      </Sequence>

      {/* Phase 2: CSS Syntax Pattern (900-1500) */}
      <Sequence from={SCENE3_SEQUENCES.cssSyntax.start} durationInFrames={SCENE3_SEQUENCES.cssSyntax.duration} premountFor={60}>
        <CSSSyntaxScene />
      </Sequence>

      {/* Phase 3: Live Code Demo (1500-2400) */}
      <Sequence from={SCENE3_SEQUENCES.liveCodeDemo.start} durationInFrames={SCENE3_SEQUENCES.liveCodeDemo.duration} premountFor={60}>
        <LiveCodeDemoScene />
      </Sequence>

      {/* Phase 4: Padding vs Margin (2400-4500) - CRITICAL CONCEPT */}
      <Sequence from={SCENE3_SEQUENCES.paddingMargin.start} durationInFrames={SCENE3_SEQUENCES.paddingMargin.duration} premountFor={60}>
        <PaddingMarginScene />
      </Sequence>
    </div>
  );
};

// Building transformation animation
const BuildingTransformationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background sky
  const skyProgress = spring({
    frame,
    fps,
    config: SPRING_CONFIGS.gentle,
    durationInFrames: 60,
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
      }}
    >
      {/* Sky background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(180deg,
            ${colors.skyGradientTop} 0%,
            ${colors.skyGradientBottom} 60%,
            ${colors.gray[100]} 100%)`,
          opacity: skyProgress,
        }}
      />

      {/* Ground */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '30%',
          background: `linear-gradient(180deg,
            ${colors.grass} 0%,
            #388E3C 100%)`,
        }}
      />

      {/* Title */}
      <TextOverlay
        text="CSS = Interior Design"
        fontSize="6xl"
        fontWeight="bold"
        color={colors.white}
        y="12%"
        shadow={true}
        duration={600}
      />

      <TextOverlay
        text="Time to make it beautiful"
        fontSize="2xl"
        fontWeight="medium"
        color="rgba(255,255,255,0.9)"
        y="20%"
        startFrame={60}
        duration={540}
      />

      {/* Building transition from frame to finished */}
      <BuildingTransition
        x={960}
        y={800}
        width={480}
        height={350}
        transitionDuration={400}
        startFrame={150}
      />

      {/* Design elements appearing */}
      <DesignElements frame={frame} fps={fps} />
    </div>
  );
};

// Design elements animation
const DesignElements: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const elements = [
    { icon: '🎨', label: 'Colors', delay: 400 },
    { icon: '📐', label: 'Spacing', delay: 450 },
    { icon: '🔤', label: 'Fonts', delay: 500 },
    { icon: '✨', label: 'Effects', delay: 550 },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        top: 300,
        left: 100,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
      }}
    >
      {elements.map((el) => {
        const progress = spring({
          frame: Math.max(0, frame - el.delay),
          fps,
          config: SPRING_CONFIGS.bouncy,
          durationInFrames: 30,
        });

        return (
          <div
            key={el.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: 'rgba(255,255,255,0.95)',
              padding: '12px 20px',
              borderRadius: 12,
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              opacity: progress,
              transform: `translateX(${(1 - progress) * -50}px)`,
            }}
          >
            <span style={{ fontSize: 28 }}>{el.icon}</span>
            <span
              style={{
                fontFamily: fontStacks.heading,
                fontSize: 18,
                fontWeight: 600,
                color: colors.secondary,
              }}
            >
              {el.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// CSS Syntax pattern explanation
const CSSSyntaxScene: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: colors.gray[50],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <TextOverlay
        text="Understanding CSS Syntax"
        fontSize="4xl"
        fontWeight="bold"
        color={colors.secondary}
        y="8%"
        duration={600}
      />

      <CSSSyntaxPattern
        x={960}
        y={520}
        scale={1.1}
        selector="h1"
        property="color"
        value="blue"
      />
    </div>
  );
};

// Live code demo with color change
const LiveCodeDemoScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Color transition
  const colorPhase = Math.floor(frame / 120) % 4;
  const colorValues = ['red', 'blue', 'green', 'purple'];
  const actualColors = ['#E53E3E', '#3182CE', '#38A169', '#805AD5'];
  const currentColor = actualColors[colorPhase];

  const cssLines = [
    {
      content: 'h1 {',
      tokens: [t('h1', 'selector'), t(' ', 'text'), t('{', 'punctuation')],
      indent: 0,
    },
    {
      content: `  color: ${colorValues[colorPhase]};`,
      tokens: [
        t('  ', 'text'),
        t('color', 'property'),
        t(':', 'punctuation'),
        t(' ', 'text'),
        t(colorValues[colorPhase], 'value'),
        t(';', 'punctuation'),
      ],
      indent: 0,
    },
    {
      content: '  font-size: 48px;',
      tokens: [
        t('  ', 'text'),
        t('font-size', 'property'),
        t(':', 'punctuation'),
        t(' ', 'text'),
        t('48px', 'number'),
        t(';', 'punctuation'),
      ],
      indent: 0,
    },
    {
      content: '}',
      tokens: [t('}', 'punctuation')],
      indent: 0,
    },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: colors.gray[50],
        display: 'flex',
        padding: 80,
        gap: 60,
      }}
    >
      <TextOverlay
        text="Live CSS Demo"
        fontSize="4xl"
        fontWeight="bold"
        color={colors.secondary}
        y="8%"
        duration={900}
      />

      {/* Code editor */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CodeEditor
          lines={cssLines}
          x={300}
          y={450}
          width={400}
          height={250}
          title="styles.css"
          language="css"
          highlightLines={[2]}
          startFrame={0}
        />
      </div>

      {/* Preview */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontFamily: fontStacks.heading,
            fontSize: 14,
            fontWeight: 600,
            color: colors.gray[500],
            textTransform: 'uppercase',
            letterSpacing: 2,
            marginBottom: 20,
          }}
        >
          Result
        </div>

        {/* Browser preview */}
        <div
          style={{
            width: 500,
            backgroundColor: colors.white,
            borderRadius: 12,
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
          }}
        >
          {/* Browser bar */}
          <div
            style={{
              backgroundColor: colors.gray[200],
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', gap: 6 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F57' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FEBC2E' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#28C840' }} />
            </div>
          </div>

          {/* Content */}
          <div style={{ padding: 40, minHeight: 200 }}>
            <h1
              style={{
                fontFamily: fontStacks.heading,
                fontSize: 48,
                fontWeight: 700,
                color: currentColor,
                margin: 0,
              }}
            >
              Hello World!
            </h1>
          </div>
        </div>

        {/* Color indicator */}
        <div
          style={{
            marginTop: 30,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontFamily: fontStacks.code,
            fontSize: 18,
            color: colors.gray[600],
          }}
        >
          <span>color:</span>
          <span
            style={{
              backgroundColor: currentColor,
              color: colors.white,
              padding: '6px 16px',
              borderRadius: 6,
              fontWeight: 600,
            }}
          >
            {colorValues[colorPhase]}
          </span>
        </div>
      </div>
    </div>
  );
};

// Padding vs Margin - CRITICAL CONCEPT
const PaddingMarginScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase progression
  const phase1End = 600; // Intro
  const phase2End = 1500; // Diagram

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: colors.gray[50],
      }}
    >
      {/* Phase 1: Introduction */}
      {frame < phase1End && (
        <>
          <TextOverlay
            text="The #1 CSS Confusion"
            fontSize="5xl"
            fontWeight="bold"
            color={colors.secondary}
            y="35%"
            duration={400}
          />
          <TextOverlay
            text="Padding vs Margin"
            fontSize="7xl"
            fontWeight="extrabold"
            color={colors.primary}
            y="50%"
            startFrame={150}
            duration={450}
          />
        </>
      )}

      {/* Phase 2: Diagram */}
      {frame >= phase1End && frame < phase2End && (
        <PaddingMarginDiagram
          x={960}
          y={500}
          scale={0.95}
          startFrame={0}
        />
      )}

      {/* Phase 3: Summary with code examples */}
      {frame >= phase2End && (
        <PaddingMarginSummary frame={frame - phase2End} fps={fps} />
      )}
    </div>
  );
};

// Summary with code examples
const PaddingMarginSummary: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const progress = spring({
    frame,
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 40,
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        padding: 80,
        opacity: progress,
      }}
    >
      <TextOverlay
        text="Remember This!"
        fontSize="5xl"
        fontWeight="bold"
        color={colors.secondary}
        y="10%"
        duration={600}
      />

      <div
        style={{
          display: 'flex',
          gap: 80,
          marginTop: 200,
          justifyContent: 'center',
        }}
      >
        {/* Padding card */}
        <div
          style={{
            backgroundColor: colors.white,
            borderRadius: 16,
            padding: 40,
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
            borderTop: `6px solid ${colors.accent}`,
            width: 400,
          }}
        >
          <div
            style={{
              fontFamily: fontStacks.heading,
              fontSize: 28,
              fontWeight: 700,
              color: colors.accent,
              marginBottom: 16,
            }}
          >
            PADDING
          </div>
          <div
            style={{
              fontFamily: fontStacks.body,
              fontSize: 18,
              color: colors.gray[600],
              marginBottom: 24,
              lineHeight: 1.6,
            }}
          >
            Space <strong>inside</strong> the element<br />
            Like cushioning inside a box
          </div>
          <div
            style={{
              fontFamily: fontStacks.code,
              fontSize: 16,
              backgroundColor: colors.codeBackground,
              color: colors.codeForeground,
              padding: 16,
              borderRadius: 8,
            }}
          >
            padding: 20px;
          </div>
        </div>

        {/* Margin card */}
        <div
          style={{
            backgroundColor: colors.white,
            borderRadius: 16,
            padding: 40,
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
            borderTop: `6px solid ${colors.primary}`,
            width: 400,
          }}
        >
          <div
            style={{
              fontFamily: fontStacks.heading,
              fontSize: 28,
              fontWeight: 700,
              color: colors.primary,
              marginBottom: 16,
            }}
          >
            MARGIN
          </div>
          <div
            style={{
              fontFamily: fontStacks.body,
              fontSize: 18,
              color: colors.gray[600],
              marginBottom: 24,
              lineHeight: 1.6,
            }}
          >
            Space <strong>outside</strong> the element<br />
            Like distance from neighbors
          </div>
          <div
            style={{
              fontFamily: fontStacks.code,
              fontSize: 16,
              backgroundColor: colors.codeBackground,
              color: colors.codeForeground,
              padding: 16,
              borderRadius: 8,
            }}
          >
            margin: 20px;
          </div>
        </div>
      </div>
    </div>
  );
};
