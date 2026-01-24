# Shared Animation Resources

This directory contains shared code used across multiple animations. No animations live here - only reusable utilities, components, and hooks.

## Structure

- `components/` - Reusable React components (backgrounds, text elements, transitions)
- `hooks/` - Custom Remotion hooks (timing, interpolation helpers)
- `utils/` - Utility functions (color manipulation, math helpers, easing functions)

## Usage

Import shared resources in your animation files:

```tsx
import { FadeIn } from '../shared/components/FadeIn';
import { useAnimationProgress } from '../shared/hooks/useAnimationProgress';
import { clamp } from '../shared/utils/math';
```
