// Job Board Video with Zoom Effect
// Plays the original video and adds a cinematic zoom into the screen
import { useCurrentFrame, useVideoConfig, staticFile, interpolate, Easing } from 'remotion';
import { Video } from '@remotion/media';

export const JobBoardDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animation timing
  const holdDuration = 2 * fps; // Hold on full shot for 2 seconds
  const zoomDuration = 2 * fps; // Zoom over 2 seconds

  // Zoom animation - starts after initial hold
  const zoomProgress = interpolate(
    frame,
    [holdDuration, holdDuration + zoomDuration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    }
  );

  // Scale from 1x to 2.5x (zooming into the screen area)
  const scale = interpolate(zoomProgress, [0, 1], [1, 2.5]);

  // Pan towards the laptop screen (adjust these to center on the screen)
  const translateX = interpolate(zoomProgress, [0, 1], [0, -18]); // percentage
  const translateY = interpolate(zoomProgress, [0, 1], [0, -15]); // percentage

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: '#000',
      }}
    >
      {/* Container for zoom/pan animation */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${scale}) translate(${translateX}%, ${translateY}%)`,
          transformOrigin: 'center center',
        }}
      >
        <Video
          src={staticFile('job-application.mp4')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>
    </div>
  );
};
