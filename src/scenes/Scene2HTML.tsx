// Scene 2: HTML / The Blueprint (frames 1350-6300, 2:45)
// Building construction metaphor for HTML structure
import { useCurrentFrame, useVideoConfig, Sequence, spring } from 'remotion';
import { EmptyLot } from '../components/building/EmptyLot';
import { Scaffolding } from '../components/building/Scaffolding';
import { WoodenFrame } from '../components/building/WoodenFrame';
import { CodeEditor } from '../components/code/CodeEditor';
import { TextOverlay } from '../components/annotations/TextOverlay';
import { colors } from '../lib/design-tokens';
import { fontStacks } from '../lib/fonts';
import { SPRING_CONFIGS } from '../lib/springs';
import { SCENE2_SEQUENCES } from '../lib/timing';
import { t } from '../components/code/SyntaxHighlight';

export const Scene2HTML: React.FC = () => {
  const frame = useCurrentFrame();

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
      {/* Phase 1: Building Animation (0-1350) */}

      {/* Empty lot (0-450) */}
      <Sequence durationInFrames={1350} premountFor={30}>
        <EmptyLot showSign={frame < 300} />
      </Sequence>

      {/* Title: "HTML = The Blueprint" */}
      <Sequence from={60} durationInFrames={400} premountFor={30}>
        <TextOverlay
          text="HTML = The Blueprint"
          fontSize="6xl"
          fontWeight="bold"
          color={colors.secondary}
          y="12%"
          duration={400}
        />
      </Sequence>

      {/* Subtitle */}
      <Sequence from={120} durationInFrames={300} premountFor={30}>
        <TextOverlay
          text="The structure that holds everything together"
          fontSize="2xl"
          fontWeight="medium"
          color={colors.gray[600]}
          y="20%"
          duration={300}
        />
      </Sequence>

      {/* Scaffolding appears (450-900) */}
      <Sequence from={SCENE2_SEQUENCES.scaffolding.start} durationInFrames={900} premountFor={60}>
        <Scaffolding x={960} y={750} width={450} height={350} levels={3} />
      </Sequence>

      {/* Wooden frame builds (900-1350) */}
      <Sequence from={SCENE2_SEQUENCES.woodenFrame.start} durationInFrames={2000} premountFor={60}>
        <WoodenFrame x={960} y={750} width={450} height={320} />
      </Sequence>

      {/* Phase 2: Split Screen Code Intro (1350-2700) */}
      <Sequence from={SCENE2_SEQUENCES.splitScreenIntro.start} durationInFrames={1350} premountFor={60}>
        <HTMLIntroSplitScreen />
      </Sequence>

      {/* Phase 3: Heading Tags (2700-3400) */}
      <Sequence from={SCENE2_SEQUENCES.headingTags.start} durationInFrames={700} premountFor={60}>
        <HeadingTagsDemo />
      </Sequence>

      {/* Phase 4: Links and Images (3400-4200) */}
      <Sequence from={SCENE2_SEQUENCES.linksImages.start} durationInFrames={800} premountFor={60}>
        <LinksImagesDemo />
      </Sequence>

      {/* Phase 5: Divs as Containers (4200-4950) */}
      <Sequence from={SCENE2_SEQUENCES.divsContainers.start} durationInFrames={750} premountFor={60}>
        <DivsContainersDemo />
      </Sequence>
    </div>
  );
};

// Split screen: Building frame on left, code on right
const HTMLIntroSplitScreen: React.FC = () => {
  const htmlLines = [
    {
      content: '<!DOCTYPE html>',
      tokens: [t('<!DOCTYPE html>', 'keyword')],
      indent: 0,
    },
    {
      content: '<html>',
      tokens: [t('<', 'punctuation'), t('html', 'tag'), t('>', 'punctuation')],
      indent: 0,
    },
    {
      content: '<head>',
      tokens: [t('<', 'punctuation'), t('head', 'tag'), t('>', 'punctuation')],
      indent: 1,
    },
    {
      content: '<title>My Website</title>',
      tokens: [
        t('<', 'punctuation'),
        t('title', 'tag'),
        t('>', 'punctuation'),
        t('My Website', 'text'),
        t('</', 'punctuation'),
        t('title', 'tag'),
        t('>', 'punctuation'),
      ],
      indent: 2,
    },
    {
      content: '</head>',
      tokens: [t('</', 'punctuation'), t('head', 'tag'), t('>', 'punctuation')],
      indent: 1,
    },
    {
      content: '<body>',
      tokens: [t('<', 'punctuation'), t('body', 'tag'), t('>', 'punctuation')],
      indent: 1,
    },
    {
      content: '<h1>Welcome!</h1>',
      tokens: [
        t('<', 'punctuation'),
        t('h1', 'tag'),
        t('>', 'punctuation'),
        t('Welcome!', 'text'),
        t('</', 'punctuation'),
        t('h1', 'tag'),
        t('>', 'punctuation'),
      ],
      indent: 2,
    },
    {
      content: '</body>',
      tokens: [t('</', 'punctuation'), t('body', 'tag'), t('>', 'punctuation')],
      indent: 1,
    },
    {
      content: '</html>',
      tokens: [t('</', 'punctuation'), t('html', 'tag'), t('>', 'punctuation')],
      indent: 0,
    },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        padding: 60,
        gap: 60,
        backgroundColor: colors.gray[50],
      }}
    >
      {/* Left side: Building metaphor */}
      <div style={{ flex: 1, position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: 0,
            fontFamily: fontStacks.heading,
            fontSize: 18,
            fontWeight: 600,
            color: colors.gray[500],
            textTransform: 'uppercase',
            letterSpacing: 2,
          }}
        >
          The Structure
        </div>
        <WoodenFrame x={400} y={520} width={380} height={280} startFrame={0} />
      </div>

      {/* Divider */}
      <div style={{ width: 2, backgroundColor: colors.gray[200] }} />

      {/* Right side: Code */}
      <div style={{ flex: 1, position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: 0,
            fontFamily: fontStacks.heading,
            fontSize: 18,
            fontWeight: 600,
            color: colors.gray[500],
            textTransform: 'uppercase',
            letterSpacing: 2,
          }}
        >
          The Code
        </div>
        <CodeEditor
          lines={htmlLines}
          x={400}
          y={380}
          width={500}
          height={450}
          title="index.html"
          language="html"
          startFrame={30}
          typewriterEffect={true}
          typewriterSpeed={1.5}
        />
      </div>
    </div>
  );
};

// Heading tags demonstration
const HeadingTagsDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headings = [
    { tag: 'h1', text: 'Main Title', size: 48, description: 'Building Name' },
    { tag: 'h2', text: 'Section', size: 36, description: 'Floor Label' },
    { tag: 'h3', text: 'Subsection', size: 28, description: 'Room Sign' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        padding: 80,
        backgroundColor: colors.gray[50],
      }}
    >
      <TextOverlay
        text="Heading Tags = Building Signs"
        fontSize="4xl"
        fontWeight="bold"
        color={colors.secondary}
        y="10%"
        duration={700}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 40,
          marginTop: 150,
          paddingLeft: 100,
        }}
      >
        {headings.map((heading, index) => {
          const delay = 60 + index * 40;
          const progress = spring({
            frame: Math.max(0, frame - delay),
            fps,
            config: SPRING_CONFIGS.bouncy,
            durationInFrames: 35,
          });

          return (
            <div
              key={heading.tag}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 40,
                opacity: progress,
                transform: `translateX(${(1 - progress) * 50}px)`,
              }}
            >
              {/* Code representation */}
              <div
                style={{
                  fontFamily: fontStacks.code,
                  fontSize: 24,
                  color: colors.codeTag,
                  backgroundColor: colors.codeBackground,
                  padding: '12px 24px',
                  borderRadius: 8,
                  minWidth: 150,
                  textAlign: 'center',
                }}
              >
                &lt;{heading.tag}&gt;
              </div>

              {/* Arrow */}
              <div
                style={{
                  fontSize: 32,
                  color: colors.gray[400],
                }}
              >
                →
              </div>

              {/* Visual representation */}
              <div
                style={{
                  fontFamily: fontStacks.heading,
                  fontSize: heading.size,
                  fontWeight: 700,
                  color: colors.secondary,
                }}
              >
                {heading.text}
              </div>

              {/* Building metaphor */}
              <div
                style={{
                  marginLeft: 'auto',
                  fontFamily: fontStacks.body,
                  fontSize: 16,
                  color: colors.gray[500],
                  backgroundColor: colors.accent + '20',
                  padding: '8px 16px',
                  borderRadius: 8,
                }}
              >
                🏗️ {heading.description}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Links and images demonstration
const LinksImagesDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const linkProgress = spring({
    frame: Math.max(0, frame - 60),
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 40,
  });

  const imageProgress = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 40,
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        padding: 80,
        backgroundColor: colors.gray[50],
      }}
    >
      <TextOverlay
        text="Links & Images"
        fontSize="4xl"
        fontWeight="bold"
        color={colors.secondary}
        y="10%"
        duration={800}
      />

      <div
        style={{
          display: 'flex',
          gap: 100,
          marginTop: 180,
          justifyContent: 'center',
        }}
      >
        {/* Links as doorways */}
        <div
          style={{
            opacity: linkProgress,
            transform: `scale(${linkProgress})`,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 200,
              height: 280,
              backgroundColor: colors.wood,
              borderRadius: '8px 8px 0 0',
              padding: 12,
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              position: 'relative',
            }}
          >
            {/* Door frame */}
            <div
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#5D3A1A',
                borderRadius: '6px 6px 0 0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Link text */}
              <div
                style={{
                  fontFamily: fontStacks.body,
                  fontSize: 18,
                  color: colors.primary,
                  textDecoration: 'underline',
                  padding: '10px 20px',
                  backgroundColor: 'rgba(255,255,255,0.9)',
                  borderRadius: 8,
                }}
              >
                Click Here →
              </div>
            </div>
            {/* Door handle */}
            <div
              style={{
                position: 'absolute',
                right: 25,
                top: '50%',
                width: 12,
                height: 20,
                backgroundColor: '#C9A962',
                borderRadius: 4,
              }}
            />
          </div>
          <div
            style={{
              marginTop: 20,
              fontFamily: fontStacks.code,
              fontSize: 16,
              color: colors.codeTag,
            }}
          >
            &lt;a href="..."&gt;
          </div>
          <div
            style={{
              fontFamily: fontStacks.body,
              fontSize: 14,
              color: colors.gray[500],
              marginTop: 8,
            }}
          >
            Links = Doorways to other pages
          </div>
        </div>

        {/* Images as picture frames */}
        <div
          style={{
            opacity: imageProgress,
            transform: `scale(${imageProgress})`,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 280,
              height: 220,
              backgroundColor: '#5D4E37',
              borderRadius: 8,
              padding: 16,
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            }}
          >
            {/* Picture mat */}
            <div
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#F5F1E8',
                padding: 12,
                borderRadius: 4,
              }}
            >
              {/* Image placeholder */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: colors.sky,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 48,
                }}
              >
                🏔️
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: 20,
              fontFamily: fontStacks.code,
              fontSize: 16,
              color: colors.codeTag,
            }}
          >
            &lt;img src="..."&gt;
          </div>
          <div
            style={{
              fontFamily: fontStacks.body,
              fontSize: 14,
              color: colors.gray[500],
              marginTop: 8,
            }}
          >
            Images = Picture frames on walls
          </div>
        </div>
      </div>
    </div>
  );
};

// Divs as containers/rooms
const DivsContainersDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const buildingProgress = spring({
    frame,
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 50,
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        padding: 80,
        backgroundColor: colors.gray[50],
      }}
    >
      <TextOverlay
        text="DIVs = Rooms & Containers"
        fontSize="4xl"
        fontWeight="bold"
        color={colors.secondary}
        y="10%"
        duration={750}
      />

      <div
        style={{
          display: 'flex',
          gap: 80,
          marginTop: 180,
          justifyContent: 'center',
          alignItems: 'flex-start',
        }}
      >
        {/* Floor plan view */}
        <div
          style={{
            opacity: buildingProgress,
            transform: `scale(${buildingProgress})`,
          }}
        >
          <div
            style={{
              fontFamily: fontStacks.heading,
              fontSize: 18,
              fontWeight: 600,
              color: colors.gray[500],
              marginBottom: 20,
              textAlign: 'center',
            }}
          >
            🏢 Floor Plan
          </div>
          <div
            style={{
              width: 400,
              height: 300,
              border: `4px solid ${colors.secondary}`,
              borderRadius: 8,
              padding: 16,
              backgroundColor: colors.white,
            }}
          >
            {/* Header room */}
            <div
              style={{
                height: 60,
                backgroundColor: colors.primary + '20',
                border: `2px dashed ${colors.primary}`,
                borderRadius: 4,
                marginBottom: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: fontStacks.code,
                fontSize: 14,
                color: colors.primary,
              }}
            >
              &lt;div class="header"&gt;
            </div>

            {/* Main content area with sidebar */}
            <div style={{ display: 'flex', gap: 12, height: 150 }}>
              <div
                style={{
                  flex: 2,
                  backgroundColor: colors.accent + '20',
                  border: `2px dashed ${colors.accent}`,
                  borderRadius: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: fontStacks.code,
                  fontSize: 14,
                  color: colors.accentDark,
                }}
              >
                &lt;div class="main"&gt;
              </div>
              <div
                style={{
                  flex: 1,
                  backgroundColor: colors.warning + '20',
                  border: `2px dashed ${colors.warning}`,
                  borderRadius: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: fontStacks.code,
                  fontSize: 12,
                  color: '#B7791F',
                }}
              >
                &lt;div class="sidebar"&gt;
              </div>
            </div>

            {/* Footer room */}
            <div
              style={{
                height: 40,
                backgroundColor: colors.gray[200],
                border: `2px dashed ${colors.gray[400]}`,
                borderRadius: 4,
                marginTop: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: fontStacks.code,
                fontSize: 14,
                color: colors.gray[600],
              }}
            >
              &lt;div class="footer"&gt;
            </div>
          </div>
        </div>

        {/* Code equivalent */}
        <div
          style={{
            opacity: buildingProgress,
          }}
        >
          <div
            style={{
              fontFamily: fontStacks.heading,
              fontSize: 18,
              fontWeight: 600,
              color: colors.gray[500],
              marginBottom: 20,
              textAlign: 'center',
            }}
          >
            📝 HTML Code
          </div>
          <CodeEditor
            lines={[
              { content: '<div class="container">', tokens: [t('<', 'punctuation'), t('div', 'tag'), t(' ', 'text'), t('class', 'attribute'), t('=', 'punctuation'), t('"container"', 'string'), t('>', 'punctuation')], indent: 0 },
              { content: '<div class="header">...</div>', tokens: [t('<', 'punctuation'), t('div', 'tag'), t(' ', 'text'), t('class', 'attribute'), t('=', 'punctuation'), t('"header"', 'string'), t('>', 'punctuation'), t('...', 'text'), t('</', 'punctuation'), t('div', 'tag'), t('>', 'punctuation')], indent: 1 },
              { content: '<div class="main">...</div>', tokens: [t('<', 'punctuation'), t('div', 'tag'), t(' ', 'text'), t('class', 'attribute'), t('=', 'punctuation'), t('"main"', 'string'), t('>', 'punctuation'), t('...', 'text'), t('</', 'punctuation'), t('div', 'tag'), t('>', 'punctuation')], indent: 1 },
              { content: '<div class="sidebar">...</div>', tokens: [t('<', 'punctuation'), t('div', 'tag'), t(' ', 'text'), t('class', 'attribute'), t('=', 'punctuation'), t('"sidebar"', 'string'), t('>', 'punctuation'), t('...', 'text'), t('</', 'punctuation'), t('div', 'tag'), t('>', 'punctuation')], indent: 1 },
              { content: '<div class="footer">...</div>', tokens: [t('<', 'punctuation'), t('div', 'tag'), t(' ', 'text'), t('class', 'attribute'), t('=', 'punctuation'), t('"footer"', 'string'), t('>', 'punctuation'), t('...', 'text'), t('</', 'punctuation'), t('div', 'tag'), t('>', 'punctuation')], indent: 1 },
              { content: '</div>', tokens: [t('</', 'punctuation'), t('div', 'tag'), t('>', 'punctuation')], indent: 0 },
            ]}
            x={250}
            y={200}
            width={400}
            height={280}
            title="layout.html"
            startFrame={30}
          />
        </div>
      </div>
    </div>
  );
};
