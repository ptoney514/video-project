// Frame timing constants for Digital Real Estate Video
// Total duration: 10 minutes = 600 seconds = 18,000 frames at 30fps

export const FPS = 30;
export const TOTAL_DURATION_FRAMES = 18000;

// Scene boundaries (in frames)
export const SCENES = {
  scene1: {
    start: 0,
    end: 1350,
    duration: 1350, // 45 seconds - Business Case
  },
  scene2: {
    start: 1350,
    end: 6300,
    duration: 4950, // 2:45 - HTML / Blueprint
  },
  scene3: {
    start: 6300,
    end: 10800,
    duration: 4500, // 2:30 - CSS / Interior Design
  },
  scene4: {
    start: 10800,
    end: 14400,
    duration: 3600, // 2:00 - Integration
  },
  scene5: {
    start: 14400,
    end: 18000,
    duration: 3600, // 2:00 - ROI Recap
  },
} as const;

// Scene 1 sequences (Business Case)
export const SCENE1_SEQUENCES = {
  invoiceCloseup: { start: 0, end: 240, duration: 240 },
  handSlideReveal: { start: 240, end: 450, duration: 210 },
  textOverlay: { start: 150, end: 510, duration: 360 },
  laptopReveal: { start: 450, end: 750, duration: 300 },
  transitionOut: { start: 1200, end: 1350, duration: 150 },
} as const;

// Scene 2 sequences (HTML / Blueprint)
export const SCENE2_SEQUENCES = {
  emptyLot: { start: 0, end: 450, duration: 450 },
  scaffolding: { start: 450, end: 900, duration: 450 },
  woodenFrame: { start: 900, end: 1350, duration: 450 },
  splitScreenIntro: { start: 1350, end: 2700, duration: 1350 },
  headingTags: { start: 2700, end: 3400, duration: 700 },
  linksImages: { start: 3400, end: 4200, duration: 800 },
  divsContainers: { start: 4200, end: 4950, duration: 750 },
} as const;

// Scene 3 sequences (CSS / Interior Design)
export const SCENE3_SEQUENCES = {
  transformation: { start: 0, end: 900, duration: 900 },
  cssSyntax: { start: 900, end: 1500, duration: 600 },
  liveCodeDemo: { start: 1500, end: 2400, duration: 900 },
  paddingMargin: { start: 2400, end: 4500, duration: 2100 },
} as const;

// Scene 4 sequences (Integration)
export const SCENE4_SEQUENCES = {
  filesOnDesk: { start: 0, end: 600, duration: 600 },
  browserMerge: { start: 600, end: 1800, duration: 1200 },
  aiSubcontractor: { start: 1800, end: 3600, duration: 1800 },
} as const;

// Scene 5 sequences (ROI Recap)
export const SCENE5_SEQUENCES = {
  tabletIntro: { start: 0, end: 600, duration: 600 },
  checklistReveal: { start: 600, end: 2400, duration: 1800 },
  celebration: { start: 2400, end: 3000, duration: 600 },
  closingMessage: { start: 3000, end: 3600, duration: 600 },
} as const;

// Utility functions
export function framesToSeconds(frames: number): number {
  return frames / FPS;
}

export function secondsToFrames(seconds: number): number {
  return Math.round(seconds * FPS);
}

export function getSceneLocalFrame(globalFrame: number, sceneStart: number): number {
  return globalFrame - sceneStart;
}

export function isFrameInRange(frame: number, start: number, end: number): boolean {
  return frame >= start && frame < end;
}

// Transition durations
export const TRANSITIONS = {
  fade: 30, // 1 second fade
  slide: 45, // 1.5 second slide
  crossfade: 30, // 1 second crossfade
} as const;
