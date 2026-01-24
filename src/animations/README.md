# Animations Directory

This directory organizes all animations for the Remotion video project.

## Structure

```
animations/
├── shared/              # Reusable code (NO animations here)
│   ├── components/      # Shared React components
│   ├── hooks/           # Custom hooks
│   └── utils/           # Utility functions
├── animation-01/        # First animation
│   ├── index.tsx        # Main component
│   └── CONTEXT.md       # Documentation & lessons learned
├── animation-02/        # Second animation
│   ├── index.tsx
│   └── CONTEXT.md
└── ...                  # Additional animations follow same pattern
```

## Adding a New Animation

1. Create a new folder: `animation-XX/`
2. Add `index.tsx` with the main component
3. Add `CONTEXT.md` to document the animation and track lessons learned
4. Register the composition in `src/Root.tsx`

## CONTEXT.md Purpose

Each animation has a `CONTEXT.md` file to:
- Document what the animation does
- Record mistakes and how they were fixed
- Track technical notes and gotchas
- Prevent repeating the same errors in future animations
