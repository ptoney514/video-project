import './index.css';
import { Composition } from 'remotion';
import { DigitalRealEstateVideo } from './Video';
import { VIDEO_WIDTH, VIDEO_HEIGHT, VIDEO_FPS, TOTAL_FRAMES } from './lib/design-tokens';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DigitalRealEstate"
        component={DigitalRealEstateVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
