import './index.css';
import { Composition } from 'remotion';
import { DigitalRealEstateVideo } from './Video';
import { JobBoardDemo } from './compositions/JobBoardDemo';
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
      <Composition
        id="JobBoardDemo"
        component={JobBoardDemo}
        durationInFrames={240} // 8 seconds at 30fps (matches video length)
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
