// CodeEditor component - Dark theme code editor with syntax highlighting
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { fontStacks } from '../../lib/fonts';
import { colors, shadows } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';
import { SyntaxHighlight, TokenType } from './SyntaxHighlight';

interface CodeLine {
  content: string;
  tokens?: Array<{ text: string; type: TokenType }>;
  indent?: number;
}

interface CodeEditorProps {
  startFrame?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  lines: CodeLine[];
  title?: string;
  language?: string;
  showLineNumbers?: boolean;
  highlightLines?: number[];
  typewriterEffect?: boolean;
  typewriterSpeed?: number;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  startFrame = 0,
  x = 960,
  y = 540,
  width = 600,
  height = 400,
  lines,
  title = 'index.html',
  language = 'html',
  showLineNumbers = true,
  highlightLines = [],
  typewriterEffect = false,
  typewriterSpeed = 2,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Window entry animation
  const entryProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 40,
  });

  const opacity = entryProgress;
  const scale = interpolate(entryProgress, [0, 1], [0.95, 1]);
  const translateY = interpolate(entryProgress, [0, 1], [30, 0]);

  // Calculate typewriter progress for each line
  const getLineVisibleChars = (lineIndex: number): number => {
    if (!typewriterEffect) return Infinity;

    const charsPerFrame = typewriterSpeed;
    const lineDelay = 15; // frames between lines

    // Calculate total chars before this line
    let charsBefore = 0;
    for (let i = 0; i < lineIndex; i++) {
      charsBefore += lines[i].content.length + lineDelay;
    }

    const typewriterFrame = localFrame - 30; // Start after entry animation
    const charsTyped = Math.max(0, (typewriterFrame - charsBefore / charsPerFrame) * charsPerFrame);

    return Math.floor(charsTyped);
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        marginTop: translateY,
        width,
      }}
    >
      {/* Editor window */}
      <div
        style={{
          backgroundColor: colors.codeBackground,
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow: shadows['2xl'],
        }}
      >
        {/* Title bar */}
        <div
          style={{
            backgroundColor: '#2D2D2D',
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {/* Traffic lights */}
          <div style={{ display: 'flex', gap: 8 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: '#FF5F57',
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: '#FEBC2E',
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: '#28C840',
              }}
            />
          </div>

          {/* File name */}
          <div
            style={{
              fontFamily: fontStacks.code,
              fontSize: 13,
              color: colors.gray[400],
            }}
          >
            {title}
          </div>

          {/* Language badge */}
          <div
            style={{
              marginLeft: 'auto',
              backgroundColor: colors.primary + '30',
              color: colors.primary,
              padding: '2px 8px',
              borderRadius: 4,
              fontSize: 11,
              fontFamily: fontStacks.code,
              fontWeight: 500,
            }}
          >
            {language.toUpperCase()}
          </div>
        </div>

        {/* Code content */}
        <div
          style={{
            padding: 20,
            maxHeight: height - 60,
            overflow: 'hidden',
          }}
        >
          {lines.map((line, lineIndex) => {
            const lineDelay = 10 + lineIndex * 3;
            const lineProgress = spring({
              frame: Math.max(0, localFrame - lineDelay),
              fps,
              config: SPRING_CONFIGS.snappy,
              durationInFrames: 15,
            });

            const isHighlighted = highlightLines.includes(lineIndex + 1);
            const visibleChars = getLineVisibleChars(lineIndex);

            return (
              <div
                key={lineIndex}
                style={{
                  display: 'flex',
                  fontFamily: fontStacks.code,
                  fontSize: 14,
                  lineHeight: 1.8,
                  opacity: lineProgress,
                  backgroundColor: isHighlighted ? colors.primary + '15' : 'transparent',
                  marginLeft: -20,
                  marginRight: -20,
                  paddingLeft: 20,
                  paddingRight: 20,
                  borderLeft: isHighlighted ? `3px solid ${colors.primary}` : '3px solid transparent',
                }}
              >
                {/* Line number */}
                {showLineNumbers && (
                  <span
                    style={{
                      width: 40,
                      color: colors.gray[600],
                      textAlign: 'right',
                      paddingRight: 16,
                      userSelect: 'none',
                    }}
                  >
                    {lineIndex + 1}
                  </span>
                )}

                {/* Code content with syntax highlighting */}
                <span style={{ paddingLeft: (line.indent || 0) * 20 }}>
                  {line.tokens ? (
                    <SyntaxHighlight
                      tokens={line.tokens}
                      visibleChars={visibleChars}
                    />
                  ) : (
                    <span style={{ color: colors.codeForeground }}>
                      {typewriterEffect
                        ? line.content.slice(0, visibleChars)
                        : line.content}
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
