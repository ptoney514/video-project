// ChatWindow component - AI chat interface with typewriter effect
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { fontStacks } from '../../lib/fonts';
import { colors, shadows } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  delay?: number; // frames before this message appears
}

interface ChatWindowProps {
  startFrame?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  messages: ChatMessage[];
  title?: string;
  typewriterSpeed?: number; // chars per frame
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  startFrame = 0,
  x = 960,
  y = 540,
  width = 500,
  height = 400,
  messages,
  title = 'AI Assistant',
  typewriterSpeed = 1.5,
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

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        width,
      }}
    >
      {/* Chat window */}
      <div
        style={{
          backgroundColor: colors.white,
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: shadows['2xl'],
        }}
      >
        {/* Header */}
        <div
          style={{
            backgroundColor: colors.primary,
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {/* AI avatar */}
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: colors.white,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
            }}
          >
            🤖
          </div>
          <div>
            <div
              style={{
                fontFamily: fontStacks.heading,
                fontSize: 16,
                fontWeight: 600,
                color: colors.white,
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontFamily: fontStacks.body,
                fontSize: 12,
                color: 'rgba(255,255,255,0.8)',
              }}
            >
              Your sub-contractor
            </div>
          </div>
          {/* Status indicator */}
          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: colors.accent,
              }}
            />
            <span
              style={{
                fontFamily: fontStacks.body,
                fontSize: 12,
                color: 'rgba(255,255,255,0.8)',
              }}
            >
              Online
            </span>
          </div>
        </div>

        {/* Messages area */}
        <div
          style={{
            padding: 20,
            height: height - 120,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {messages.map((message, index) => (
            <ChatBubble
              key={index}
              message={message}
              localFrame={localFrame}
              fps={fps}
              typewriterSpeed={typewriterSpeed}
              previousMessages={messages.slice(0, index)}
            />
          ))}

          {/* Typing indicator */}
          <TypingIndicator
            localFrame={localFrame}
            messages={messages}
            typewriterSpeed={typewriterSpeed}
          />
        </div>

        {/* Input area */}
        <div
          style={{
            borderTop: `1px solid ${colors.gray[200]}`,
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: colors.gray[100],
              borderRadius: 20,
              padding: '10px 16px',
              fontFamily: fontStacks.body,
              fontSize: 14,
              color: colors.gray[400],
            }}
          >
            Type your message...
          </div>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: colors.primary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: colors.white,
              fontSize: 16,
            }}
          >
            ↑
          </div>
        </div>
      </div>
    </div>
  );
};

// Individual chat bubble
const ChatBubble: React.FC<{
  message: ChatMessage;
  localFrame: number;
  fps: number;
  typewriterSpeed: number;
  previousMessages: ChatMessage[];
}> = ({ message, localFrame, fps, typewriterSpeed, previousMessages }) => {
  // Calculate when this message should appear
  let messageStartFrame = message.delay || 0;

  // Add time for previous messages to be typed
  for (const prev of previousMessages) {
    messageStartFrame += (prev.delay || 0) + prev.content.length / typewriterSpeed + 30;
  }

  const messageLocalFrame = localFrame - messageStartFrame;
  if (messageLocalFrame < 0) return null;

  const entryProgress = spring({
    frame: messageLocalFrame,
    fps,
    config: SPRING_CONFIGS.bouncy,
    durationInFrames: 25,
  });

  // Typewriter effect
  const charsToShow = Math.floor(messageLocalFrame * typewriterSpeed);
  const displayText = message.content.slice(0, charsToShow);
  const isTypingComplete = charsToShow >= message.content.length;

  const isUser = message.role === 'user';

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        opacity: entryProgress,
        transform: `translateY(${(1 - entryProgress) * 20}px)`,
      }}
    >
      <div
        style={{
          maxWidth: '80%',
          padding: '12px 16px',
          borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
          backgroundColor: isUser ? colors.primary : colors.gray[100],
          color: isUser ? colors.white : colors.secondary,
          fontFamily: fontStacks.body,
          fontSize: 14,
          lineHeight: 1.5,
        }}
      >
        {displayText}
        {/* Cursor while typing */}
        {!isTypingComplete && (
          <span
            style={{
              display: 'inline-block',
              width: 2,
              height: 16,
              backgroundColor: isUser ? colors.white : colors.secondary,
              marginLeft: 2,
              animation: 'blink 1s infinite',
              opacity: Math.sin(localFrame * 0.2) > 0 ? 1 : 0,
            }}
          />
        )}
      </div>
    </div>
  );
};

// Typing indicator (three dots)
const TypingIndicator: React.FC<{
  localFrame: number;
  messages: ChatMessage[];
  typewriterSpeed: number;
}> = ({ localFrame, messages, typewriterSpeed }) => {
  // Show typing indicator while messages are being typed
  const lastAssistantIndex = messages
    .map((m, i) => ({ role: m.role, index: i }))
    .filter((m) => m.role === 'assistant')
    .pop()?.index;

  if (lastAssistantIndex === undefined) return null;

  // Calculate start of last assistant message
  let lastAssistantStart = 0;
  for (let i = 0; i < lastAssistantIndex; i++) {
    lastAssistantStart +=
      (messages[i].delay || 0) + messages[i].content.length / typewriterSpeed + 30;
  }
  lastAssistantStart += messages[lastAssistantIndex].delay || 0;

  // Show indicator before assistant starts typing
  const showIndicator = localFrame >= lastAssistantStart - 30 && localFrame < lastAssistantStart;

  if (!showIndicator) return null;

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-start',
      }}
    >
      <div
        style={{
          padding: '12px 16px',
          borderRadius: '16px 16px 16px 4px',
          backgroundColor: colors.gray[100],
          display: 'flex',
          gap: 4,
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: colors.gray[400],
              opacity: 0.4 + Math.sin((localFrame + i * 10) * 0.3) * 0.4,
              transform: `translateY(${Math.sin((localFrame + i * 10) * 0.3) * 3}px)`,
            }}
          />
        ))}
      </div>
    </div>
  );
};
