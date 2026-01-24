// FileIcon component - index.html and styles.css file icons
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { fontStacks } from '../../lib/fonts';
import { colors, shadows } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

type FileType = 'html' | 'css' | 'js' | 'json' | 'generic';

interface FileIconProps {
  startFrame?: number;
  x?: number;
  y?: number;
  scale?: number;
  type?: FileType;
  filename?: string;
  showLabel?: boolean;
  floating?: boolean;
}

const fileTypeConfig: Record<
  FileType,
  { color: string; icon: string; extension: string }
> = {
  html: { color: '#E44D26', icon: '</>', extension: '.html' },
  css: { color: '#264DE4', icon: '{ }', extension: '.css' },
  js: { color: '#F7DF1E', icon: 'JS', extension: '.js' },
  json: { color: '#292929', icon: '{ }', extension: '.json' },
  generic: { color: colors.gray[500], icon: '📄', extension: '' },
};

export const FileIcon: React.FC<FileIconProps> = ({
  startFrame = 0,
  x = 960,
  y = 540,
  scale = 1,
  type = 'html',
  filename,
  showLabel = true,
  floating = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  const config = fileTypeConfig[type];

  const entryProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 40,
  });

  // Floating animation
  const floatY = floating ? Math.sin((localFrame / fps) * 2) * 8 : 0;
  const floatRotation = floating ? Math.sin((localFrame / fps) * 1.5) * 2 : 0;

  const displayFilename = filename || `index${config.extension}`;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale * entryProgress}) rotate(${floatRotation}deg)`,
        marginTop: floatY,
        textAlign: 'center',
      }}
    >
      {/* File icon */}
      <div
        style={{
          width: 100,
          height: 120,
          backgroundColor: colors.white,
          borderRadius: 8,
          boxShadow: shadows.lg,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Folded corner */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: 25,
            height: 25,
            background: `linear-gradient(135deg, ${colors.gray[100]} 50%, ${colors.gray[300]} 50%)`,
          }}
        />

        {/* File type badge */}
        <div
          style={{
            position: 'absolute',
            bottom: 15,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: config.color,
            color: type === 'js' ? colors.black : colors.white,
            padding: '8px 16px',
            borderRadius: 6,
            fontFamily: fontStacks.code,
            fontSize: 16,
            fontWeight: 700,
            boxShadow: shadows.sm,
          }}
        >
          {config.icon}
        </div>

        {/* File lines decoration */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: 12,
            right: 35,
          }}
        >
          {[0.8, 0.6, 0.9, 0.5].map((width, i) => (
            <div
              key={i}
              style={{
                height: 4,
                backgroundColor: colors.gray[200],
                borderRadius: 2,
                marginBottom: 6,
                width: `${width * 100}%`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Filename label */}
      {showLabel && (
        <div
          style={{
            marginTop: 12,
            fontFamily: fontStacks.code,
            fontSize: 14,
            fontWeight: 500,
            color: colors.secondary,
            opacity: entryProgress,
          }}
        >
          {displayFilename}
        </div>
      )}
    </div>
  );
};

// Grouped file icons for side-by-side display
interface FileIconGroupProps {
  startFrame?: number;
  x?: number;
  y?: number;
  files: Array<{ type: FileType; filename?: string }>;
  gap?: number;
  staggerDelay?: number;
}

export const FileIconGroup: React.FC<FileIconGroupProps> = ({
  startFrame = 0,
  x = 960,
  y = 540,
  files,
  gap = 150,
  staggerDelay = 15,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        display: 'flex',
        alignItems: 'center',
        gap,
      }}
    >
      {files.map((file, index) => (
        <FileIcon
          key={index}
          startFrame={startFrame + index * staggerDelay}
          x={0}
          y={0}
          type={file.type}
          filename={file.filename}
          floating={true}
        />
      ))}
    </div>
  );
};
