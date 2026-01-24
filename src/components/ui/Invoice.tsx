// Invoice component - Paper invoice on wooden desk
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { fontStacks } from '../../lib/fonts';
import { colors, shadows } from '../../lib/design-tokens';
import { SPRING_CONFIGS } from '../../lib/springs';

interface InvoiceProps {
  startFrame?: number;
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  items?: Array<{ description: string; amount: string; hasError?: boolean }>;
}

export const Invoice: React.FC<InvoiceProps> = ({
  startFrame = 0,
  x = 960,
  y = 540,
  scale = 1,
  rotation = -2,
  items = [
    { description: 'Website Redesign', amount: '$2,500.00' },
    { description: 'Logo Update', amount: '$450.00' },
    { description: 'Typo Fix - "Teh" to "The"', amount: '$150.00', hasError: true },
    { description: 'Color Change (Blue to Navy)', amount: '$200.00', hasError: true },
    { description: 'Font Size Adjustment', amount: '$100.00', hasError: true },
  ],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  const entryProgress = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.smooth,
    durationInFrames: 45,
  });

  const opacity = entryProgress;
  const translateY = interpolate(entryProgress, [0, 1], [50, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`,
        opacity,
        marginTop: translateY,
      }}
    >
      {/* Paper with shadow */}
      <div
        style={{
          width: 500,
          backgroundColor: colors.white,
          borderRadius: 4,
          boxShadow: shadows['2xl'],
          padding: 40,
          fontFamily: fontStacks.body,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 30,
            paddingBottom: 20,
            borderBottom: `2px solid ${colors.gray[200]}`,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: colors.secondary,
              }}
            >
              INVOICE
            </div>
            <div
              style={{
                fontSize: 12,
                color: colors.gray[500],
                marginTop: 4,
              }}
            >
              #INV-2024-0847
            </div>
          </div>
          <div
            style={{
              textAlign: 'right',
              fontSize: 12,
              color: colors.gray[600],
            }}
          >
            <div style={{ fontWeight: 600 }}>DesignCo Agency</div>
            <div>123 Creative Lane</div>
            <div>Design City, DC 10001</div>
          </div>
        </div>

        {/* Line items */}
        <div style={{ marginBottom: 30 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 10,
              fontWeight: 600,
              color: colors.gray[500],
              textTransform: 'uppercase',
              letterSpacing: 1,
              marginBottom: 12,
              paddingBottom: 8,
              borderBottom: `1px solid ${colors.gray[200]}`,
            }}
          >
            <span>Description</span>
            <span>Amount</span>
          </div>

          {items.map((item, index) => {
            const itemDelay = 10 + index * 8;
            const itemProgress = spring({
              frame: Math.max(0, localFrame - itemDelay),
              fps,
              config: SPRING_CONFIGS.snappy,
            });

            return (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 14,
                  padding: '10px 0',
                  borderBottom: `1px solid ${colors.gray[100]}`,
                  opacity: itemProgress,
                  backgroundColor: item.hasError ? `${colors.error}15` : 'transparent',
                  marginLeft: -8,
                  marginRight: -8,
                  paddingLeft: 8,
                  paddingRight: 8,
                  borderRadius: 4,
                }}
              >
                <span
                  style={{
                    color: item.hasError ? colors.error : colors.secondary,
                  }}
                >
                  {item.description}
                  {item.hasError && (
                    <span
                      style={{
                        marginLeft: 8,
                        fontSize: 10,
                        color: colors.error,
                        fontWeight: 600,
                      }}
                    >
                      SIMPLE FIX!
                    </span>
                  )}
                </span>
                <span
                  style={{
                    fontWeight: 600,
                    color: item.hasError ? colors.error : colors.secondary,
                  }}
                >
                  {item.amount}
                </span>
              </div>
            );
          })}
        </div>

        {/* Total */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 18,
            fontWeight: 700,
            paddingTop: 16,
            borderTop: `2px solid ${colors.secondary}`,
          }}
        >
          <span>TOTAL</span>
          <span style={{ color: colors.error }}>$3,400.00</span>
        </div>

        {/* "You could do this yourself" note */}
        <div
          style={{
            marginTop: 20,
            padding: 12,
            backgroundColor: colors.accent + '15',
            borderRadius: 6,
            fontSize: 12,
            color: colors.accentDark,
            fontWeight: 500,
            textAlign: 'center',
          }}
        >
          Total for simple changes you could make yourself: $450
        </div>
      </div>
    </div>
  );
};
