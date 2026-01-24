// Main Video Component with TransitionSeries for 5 scenes
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { SCENES, TRANSITIONS } from './lib/timing';
import { Scene1BusinessCase } from './scenes/Scene1BusinessCase';
import { Scene2HTML } from './scenes/Scene2HTML';
import { Scene3CSS } from './scenes/Scene3CSS';
import { Scene4Integration } from './scenes/Scene4Integration';
import { Scene5Recap } from './scenes/Scene5Recap';

export const DigitalRealEstateVideo: React.FC = () => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#F7FAFC',
      }}
    >
      <TransitionSeries>
        {/* Scene 1: The Business Case */}
        <TransitionSeries.Sequence durationInFrames={SCENES.scene1.duration}>
          <Scene1BusinessCase />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITIONS.fade })}
        />

        {/* Scene 2: HTML / The Blueprint */}
        <TransitionSeries.Sequence durationInFrames={SCENES.scene2.duration}>
          <Scene2HTML />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITIONS.fade })}
        />

        {/* Scene 3: CSS / Interior Design */}
        <TransitionSeries.Sequence durationInFrames={SCENES.scene3.duration}>
          <Scene3CSS />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITIONS.fade })}
        />

        {/* Scene 4: Integration */}
        <TransitionSeries.Sequence durationInFrames={SCENES.scene4.duration}>
          <Scene4Integration />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITIONS.fade })}
        />

        {/* Scene 5: ROI Recap */}
        <TransitionSeries.Sequence durationInFrames={SCENES.scene5.duration}>
          <Scene5Recap />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </div>
  );
};
