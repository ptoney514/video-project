# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start Remotion Studio preview at localhost:3000
npm run build    # Bundle the video for rendering
npm run lint     # Run ESLint and TypeScript checks
npx remotion render   # Render the final video
```

## Remotion Animation Rules (Critical)

**All animations MUST use `useCurrentFrame()` and `interpolate()` or `spring()`.**

Forbidden patterns that will break rendering:
- CSS `transition` property
- CSS `animation` property
- Tailwind animation classes
- `background-image` with data URLs (use inline SVG instead)

```tsx
// CORRECT: Frame-based animation
const frame = useCurrentFrame();
const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

// WRONG: CSS transitions (will not render correctly)
// style={{ transition: 'opacity 0.3s ease' }}
```

Use `spring()` from Remotion for natural motion. Spring configs are defined in `src/lib/springs.ts`.

## Architecture

**Video Structure:**
- `src/Root.tsx` - Registers the main composition (1920x1080, 30fps, 18000 frames = 10 minutes)
- `src/Video.tsx` - Assembles 5 scenes using `<TransitionSeries>` with fade transitions
- `src/scenes/Scene[1-5]*.tsx` - Individual scene components

**Core Libraries:**
- `src/lib/design-tokens.ts` - Colors, fonts, spacing, video constants
- `src/lib/timing.ts` - Frame constants for all scenes and sequences
- `src/lib/springs.ts` - Pre-configured spring animations (smooth, snappy, bouncy, gentle, quick, heavy)
- `src/lib/fonts.ts` - Loads Inter and JetBrains Mono via @remotion/google-fonts

**Component Categories:**
- `src/components/building/` - Construction metaphor (EmptyLot, Scaffolding, WoodenFrame, FinishedBuilding, BuildingTransition)
- `src/components/code/` - Code display (CodeEditor with syntax highlighting)
- `src/components/ui/` - UI elements (Invoice, Laptop, Tablet, ChatWindow, FileIcon, Hand)
- `src/components/diagrams/` - Educational diagrams (SplitScreen, CSSSyntaxPattern, PaddingMarginDiagram)
- `src/components/effects/` - Visual effects (Checklist, CheckmarkPop, ParticleBurst)
- `src/components/annotations/` - Text and visual overlays (TextOverlay, Arrow, ConnectionLine, Highlight)

**Scene Timeline (frames at 30fps):**
- Scene 1 (0-1350): Business Case - invoice, laptop reveal
- Scene 2 (1350-6300): HTML/Blueprint - building construction + code split screen
- Scene 3 (6300-10800): CSS/Interior Design - building transformation, padding vs margin
- Scene 4 (10800-14400): Integration - file icons, browser merge, AI chat demo
- Scene 5 (14400-18000): ROI Recap - checklist, celebration

## Key Patterns

**Sequence timing:** Use `<Sequence>` with `premountFor` prop for preloading. Avoid `from={0}` (it's the default).

**Staggered animations:** Use `getStaggerDelay(index)` from springs.ts for items that animate in sequence.

**Local frame calculation:** Components often calculate `localFrame = frame - startFrame` to handle delayed starts.
