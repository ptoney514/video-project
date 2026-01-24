// TextOverlay component - Fade-in text with scale animation
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { fontStacks } from '../../lib/fonts';
import { colors, fontSizes, fontWeights } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface TextOverlayProps {
  text: string;
  startFrame?: number;
  duration?: number;
  fontSize?: keyof typeof fontSizes | number;
  fontWeight?: keyof typeof fontWeights;
  color?: string;
  x?: number | string;
  y?: number | string;
  textAlign?: 'left' | 'center' | 'right';
  maxWidth?: number;
  shadow?: boolean;
  springConfig?: keyof typeof SPRING_CONFIGS;
}

export const TextOverlay: React.FC<TextOverlayProps> = ({
  text,
  startFrame = 0,
  duration = 180,
  fontSize = '4xl',
  fontWeight = 'bold',
  color = colors.secondary,
  x = '50%',
  y = '50%',
  textAlign = 'center',
  maxWidth = 1400,
  shadow = true,
  springConfig = 'smooth',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;

  // Don't render before start
  if (localFrame < 0) return null;

  // Entry animation
  const entryProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS[springConfig],
    durationInFrames: 45,
  });

  // Exit animation (fade out at the end)
  const exitStart = duration - 30;
  const exitProgress =
    localFrame > exitStart
      ? interpolate(localFrame, [exitStart, duration], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const opacity = entryProgress * (1 - exitProgress);
  const scale = interpolate(entryProgress, [0, 1], [0.9, 1]);
  const translateY = interpolate(entryProgress, [0, 1], [30, 0]);

  const resolvedFontSize = typeof fontSize === 'number' ? fontSize : fontSizes[fontSize];
  const resolvedFontWeight = fontWeights[fontWeight];

  // Handle percentage vs pixel positioning
  const xPos = typeof x === 'number' ? `${x}px` : x;
  const yPos = typeof y === 'number' ? `${y}px` : y;
  const translateX = typeof x === 'string' && x.includes('%') ? '-50%' : '0';
  const translateYBase = typeof y === 'string' && y.includes('%') ? '-50%' : '0';

  return (
    <div
      style={{
        position: 'absolute',
        left: xPos,
        top: yPos,
        transform: `translate(${translateX}, calc(${translateYBase} + ${translateY}px)) scale(${scale})`,
        opacity,
        fontFamily: fontStacks.heading,
        fontSize: resolvedFontSize,
        fontWeight: resolvedFontWeight,
        color,
        textAlign,
        maxWidth,
        lineHeight: 1.2,
        textShadow: shadow ? '0 4px 20px rgba(0,0,0,0.15)' : 'none',
        whiteSpace: 'pre-wrap',
      }}
    >
      {text}
    </div>
  );
};
