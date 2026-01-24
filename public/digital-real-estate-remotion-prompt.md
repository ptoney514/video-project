# Remotion Video Prompt: Digital Real Estate - Building Your Business Site with AI

## Project Overview

Create a 10-minute animated explainer video using Remotion (React-based video framework) that teaches HR consultants and small business owners the fundamentals of HTML and CSS through a construction/real estate metaphor. The tone is professional, empowering, and business-focused.

---

## Technical Specifications

| Specification | Value |
|---------------|-------|
| **Duration** | ~10 minutes (600 seconds) |
| **Resolution** | 1920x1080 (16:9) |
| **Frame Rate** | 30fps |
| **Total Frames** | ~18,000 |
| **Style** | Clean, corporate animation |

---

## Design System

### Color Palette

```javascript
const colors = {
  primary: '#3366FF',      // Corporate Blue
  secondary: '#2D3748',    // Dark Gray
  accent: '#48BB78',       // Success Green
  background: '#F7FAFC',   // Light Gray
  text: '#1A202C',         // Near Black
  white: '#FFFFFF',
  warning: '#ECC94B',      // Gold/Yellow for highlights
};
```

### Typography

```javascript
const fonts = {
  heading: "'Inter', sans-serif",
  body: "'Inter', sans-serif",
  code: "'JetBrains Mono', monospace",
};

const fontWeights = {
  regular: 400,
  medium: 500,
  bold: 700,
};
```

### Animation Principles

- Use easing: `easeInOutCubic` for smooth transitions
- Keep animations purposeful—avoid over-animation
- Text fade-in duration: 15-20 frames (0.5-0.7 seconds)
- Major transitions: 30-45 frames (1-1.5 seconds)
- Use spring animations for playful elements (checkmarks, pop-ins)

---

## Scene Breakdown

### Scene 1: The Business Case (The Hook)

**Timing:** 0:00 - 0:45 (Frames 0-1350)

#### Visual Sequence 1.1 — Invoice Close-up (0:00-0:08)

**Description:**
Animate a close-up of an invoice sitting on a wooden desk texture.

**Elements:**
- Wooden desk background with subtle grain texture
- Paper invoice with slight shadow and paper texture
- Invoice content:
  ```
  INVOICE
  ─────────────────────────
  Web Maintenance    $250.00
  Item: Updated 'About Us' text
  ─────────────────────────
  TOTAL DUE:         $250.00
  ```

**Animation:**
1. Fade in from black (frames 0-15)
2. Invoice sits static with subtle ambient movement (frames 15-240)

---

#### Visual Sequence 1.2 — The Reveal (0:08-0:15)

**Description:**
A hand slides the invoice aside to reveal a laptop beneath.

**Elements:**
- Illustrated professional hand (gender-neutral, business attire cuff visible)
- MacBook-style laptop
- Laptop screen showing a sleek business website mockup

**Animation:**
1. Hand enters from right side of frame (frames 240-270)
2. Hand pushes invoice to the left (frames 270-330)
3. Laptop is revealed beneath (frames 330-450)
4. Website on screen has subtle scroll animation

---

#### Visual Sequence 1.3 — Text Overlay (0:05-0:12)

**Description:**
Bold hook text appears on screen.

**Text:** `"Stop Paying for Typos."`

**Styling:**
```css
font-family: 'Inter', sans-serif;
font-weight: 700;
font-size: 72px;
color: white;
text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
```

**Animation:**
1. Fade in with slight scale up (0.95 → 1.0) over 20 frames
2. Hold for duration
3. Fade out as Scene 2 begins

---

#### Audio Sync Points — Scene 1

| Timestamp | Narration Cue |
|-----------|---------------|
| 0:00 | "You've spent good money paying developers..." |
| 0:20 | "...waiting a week—and paying an invoice..." |
| 0:35 | "...understand the blueprints so you can manage the construction." |

---

### Scene 2: The Blueprint (HTML)

**Timing:** 0:45 - 3:30 (Frames 1350-6300)

#### Visual Sequence 2.1 — Building Animation (0:45-1:30)

**Description:**
Animated construction sequence showing an office building frame rising from an empty lot.

**Stage 1 — Empty Lot (frames 1350-1500):**
- Green grass ground plane
- Simple blue sky with subtle gradient
- Maybe a "FOR SALE" sign that gets knocked over

**Stage 2 — Scaffolding Rises (frames 1500-1800):**
- Metal scaffolding poles animate upward from ground
- Cross-braces connect between poles
- Platforms appear at intervals

**Stage 3 — Wooden Framing (frames 1800-2250):**
- Vertical studs appear one section at a time
- Horizontal beams connect studs
- Roof trusses animate into place
- Window and door openings are visible (empty frames)

**Stage 4 — Final Frame (frames 2250-2700):**
- Complete skeletal structure visible
- No walls, no paint—just the structural frame
- Text overlay slides in: **"HTML = The Frame & Scaffolding"**

**Text Overlay Animation:**
- Slide in from right with easeOutCubic
- Background pill: semi-transparent dark (#2D3748 at 80% opacity)
- White text, Inter Bold, 48px

---

#### Visual Sequence 2.2 — Split Screen Code Introduction (1:30-2:15)

**Description:**
Split screen showing the building frame alongside a code editor.

**Layout:**
```
┌─────────────────┬─────────────────┐
│                 │                 │
│  BUILDING FRAME │   CODE EDITOR   │
│    (Left 50%)   │   (Right 50%)   │
│                 │                 │
└─────────────────┴─────────────────┘
```

**Left Side:**
- The wooden frame from previous sequence
- Slightly rotated 3D perspective for depth

**Right Side — Code Editor:**
- Dark theme background (#1E1E1E)
- Syntax highlighting colors:
  - Tags: #569CD6 (blue)
  - Attributes: #9CDCFE (light blue)
  - Strings: #CE9178 (orange)
  - Text content: #D4D4D4 (white)

**Code to Display:**
```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Business</title>
  </head>
  <body>
    <h1>Welcome</h1>
    <p>Your content here</p>
  </body>
</html>
```

**Highlight Animation:**
When narrator mentions "tags" and "beams":
1. `<p>` and `</p>` tags glow yellow (#ECC94B)
2. Corresponding beam on the building pulses with same color
3. Connection line briefly appears between them

---

#### Visual Sequence 2.3 — Heading Tags Explanation (2:15-2:45)

**Description:**
Zoom to building entrance showing heading hierarchy as signage.

**Elements:**
- Building entrance (door frame area)
- Large sign above main door → connected to `<h1>`
- Smaller sign in window → connected to `<h2>`
- Even smaller department sign → connected to `<h3>`

**Code Display:**
```html
<h1>ABC Consulting</h1>
<h2>Services</h2>
<h3>HR Solutions</h3>
```

**Animation:**
1. Zoom to entrance area (frames 4050-4150)
2. `<h1>` code highlights → arrow draws to main sign → sign glows (frames 4150-4350)
3. `<h2>` code highlights → arrow draws to window sign (frames 4350-4550)
4. `<h3>` code highlights → arrow draws to department sign (frames 4550-4750)

**Arrow Style:**
- Dashed line that animates (dash offset)
- Ends with small arrowhead
- Color matches the highlight (#ECC94B)

---

#### Visual Sequence 2.4 — Links and Images (2:45-3:15)

**Description:**
Show how anchor tags and image tags work in the building metaphor.

**Part A — Links as Doorways:**

Code:
```html
<a href="contact.html">Contact Us</a>
```

Visual:
- A doorway in the building frame
- Glowing portal effect inside the doorway
- Text label "Contact Us" above door
- Arrow showing it connects to another "room" (another page)

**Part B — Images as Picture Frames:**

Code:
```html
<img src="logo.png" alt="Company Logo">
```

Visual:
- Empty picture frame on the building (placeholder style)
- Dotted outline inside showing "IMAGE PLACEHOLDER"
- Frame is positioned where you'd expect a logo

**Animation:**
1. Show link code → doorway appears with portal glow (frames 4950-5250)
2. Show image code → picture frame appears with placeholder (frames 5250-5550)

---

#### Visual Sequence 2.5 — Divs as Containers (3:15-3:30)

**Description:**
Introduce the concept of divs as organizational containers.

**Code:**
```html
<div class="team-section">
  <h2>Our Team</h2>
  <p>Meet our experts.</p>
  <img src="team.jpg" alt="Team photo">
</div>
```

**Visual:**
- Inside the building frame
- Cubicle walls appear, creating a contained section
- The elements (heading, paragraph, image placeholder) are grouped inside
- Dashed border around the cubicle labeled "div"

**Animation:**
1. Cubicle walls rise from floor (frames 5700-5850)
2. Elements appear inside the cubicle one by one (frames 5850-6100)
3. Dashed border draws around the group with "div" label (frames 6100-6300)

---

#### Audio Sync Points — Scene 2

| Timestamp | Narration Cue |
|-----------|---------------|
| 0:45 | "Let's start with HTML. Forget the acronym..." |
| 1:00 | "...HTML is your building frame and scaffolding..." |
| 1:30 | "HTML uses 'tags'—instructions wrapped in brackets..." |
| 2:15 | "Headings act as your structural markers..." |
| 2:45 | "We also have specialized fixtures. The 'a' tag creates links..." |
| 3:15 | "Finally, there are divs. Think of a div as a container..." |

---

### Scene 3: The Interior Design (CSS)

**Timing:** 3:30 - 6:00 (Frames 6300-10800)

#### Visual Sequence 3.1 — The Transformation (3:30-4:00)

**Description:**
The raw wooden frame transforms into a finished, polished office building.

**Starting State:**
- The skeletal wooden frame from Scene 2

**Transformation Sequence (frames 6300-7200):**

1. **Drywall Phase (frames 6300-6600):**
   - White panels slide into place over the studs
   - Smooth wall surfaces appear
   - Use a "wipe" effect from bottom to top

2. **Paint Phase (frames 6600-6900):**
   - Color wash spreads across walls
   - Use the primary blue (#3366FF) as accent wall
   - White and light gray for other surfaces

3. **Windows Phase (frames 6900-7050):**
   - Empty window frames fill with glass
   - Slight reflection/shine effect
   - Window frames get trim

4. **Landscaping Phase (frames 7050-7200):**
   - Grass becomes manicured
   - Bushes pop up around foundation
   - Pathway/sidewalk appears
   - Maybe a small tree

**Text Overlay:**
**"CSS = The Finishings"**
- Slides in after transformation completes
- Same style as Scene 2 text overlay

---

#### Visual Sequence 3.2 — CSS Syntax Pattern (4:00-4:30)

**Description:**
Teach the fundamental CSS syntax pattern.

**Background:**
- Blueprint/schematic style background
- Grid lines, light blue on darker blue

**Syntax Display:**
```
Selector { Property: Value; }
```

**Color Coding:**
- **Selector:** #3366FF (Primary Blue)
- **Property:** #48BB78 (Success Green)
- **Value:** #ECC94B (Gold/Yellow)
- **Punctuation:** #FFFFFF (White)

**Animation:**
1. Blueprint background fades in (frames 7200-7260)
2. "Selector" appears with label arrow (frames 7260-7380)
3. "{ }" brackets appear (frames 7380-7440)
4. "Property:" appears with label (frames 7440-7560)
5. "Value;" appears with label (frames 7560-7680)
6. Full pattern pulses once to emphasize (frames 7680-7800)

**Example Below:**
```css
h1 { color: blue; }
```
- Show how this matches the pattern
- Draw connection lines from pattern to example

---

#### Visual Sequence 3.3 — Live Code Demo (4:30-5:00)

**Description:**
Split screen showing code changes affecting the building in real-time.

**Layout:**
```
┌─────────────────┬─────────────────┐
│                 │                 │
│  BUILDING SIGN  │   CODE EDITOR   │
│    (Left 50%)   │   (Right 50%)   │
│                 │                 │
└─────────────────┴─────────────────┘
```

**Left Side:**
- Close-up of the building's main entrance sign
- Sign currently shows "ABC Consulting" in BLACK text

**Right Side — Code Editor:**
```css
h1 {
  color: #000000;
  font-family: 'Arial', sans-serif;
}
```

**Animation Sequence:**

1. **Initial State (frames 8100-8250):**
   - Show the black sign and corresponding code

2. **Code Change (frames 8250-8400):**
   - Cursor appears in code editor
   - `#000000` gets selected (highlighted)
   - Text changes to `#3366FF`
   - Code editor shows the change with a subtle flash

3. **Visual Update (frames 8400-8550):**
   - Sign color smoothly transitions from black to corporate blue
   - Use a color interpolation animation (0.5 second duration)
   - Maybe add a subtle "refresh" ripple effect

4. **Additional Property (frames 8550-8700):**
   - Add `font-weight: bold;` to the code
   - Sign text becomes bold
   - Demonstrates multiple properties

---

#### Visual Sequence 3.4 — Padding vs Margin (5:00-6:00)

> ⚠️ **CRUCIAL CONCEPT** — This is the most commonly confused topic. Spend extra time and make the animation crystal clear.

**Description:**
Use the framed diploma metaphor to explain padding and margin.

**Setting:**
- Office wall with multiple items:
  - A framed diploma/certificate (main focus)
  - A wall clock nearby
  - Maybe a small plant on a shelf

**The Diploma Anatomy:**
```
┌─────────────────────────────────┐
│          WOODEN FRAME           │
│  ┌─────────────────────────┐   │
│  │      WHITE MATTING      │   │
│  │  ┌─────────────────┐   │   │
│  │  │    DIPLOMA      │   │   │
│  │  │    PAPER        │   │   │
│  │  └─────────────────┘   │   │
│  └─────────────────────────┘   │
└─────────────────────────────────┘
```

**Part A — Padding Explanation (frames 9000-9450):**

1. Zoom to the framed diploma
2. Highlight the WHITE MATTING area
3. Arrows point INWARD from the frame toward the diploma paper
4. Label appears: **"PADDING"**
5. Subtitle: "The cushion INSIDE the frame"

**Padding Animation:**
- The matting visually expands (diploma paper stays same size, frame grows)
- Then contracts back
- Shows how padding creates internal breathing room

**Code Display:**
```css
.certificate {
  padding: 20px;
}
```

**Part B — Margin Explanation (frames 9450-9900):**

1. Zoom out slightly to show diploma AND neighboring clock
2. Highlight the WALL SPACE between them
3. Arrows point OUTWARD from the diploma frame toward the clock
4. Label appears: **"MARGIN"**
5. Subtitle: "The space OUTSIDE the frame"

**Margin Animation:**
- The diploma moves away from the clock (margin increases)
- Then moves closer (margin decreases)
- Shows how margin creates space between elements

**Code Display:**
```css
.certificate {
  padding: 20px;  /* Inside cushion */
  margin: 30px;   /* Outside space */
}
```

**Part C — Side-by-Side Comparison (frames 9900-10800):**

Show both concepts simultaneously:
```
┌────────────────────────────────────────┐
│                                        │
│   [PADDING]           [MARGIN]         │
│   Arrows pointing     Arrows pointing  │
│   INWARD              OUTWARD          │
│                                        │
│   "Inside the box"    "Between boxes"  │
│                                        │
└────────────────────────────────────────┘
```

---

#### Audio Sync Points — Scene 3

| Timestamp | Narration Cue |
|-----------|---------------|
| 3:30 | "If HTML is the framing, CSS is the interior design..." |
| 4:00 | "CSS works by selecting a piece of the frame..." |
| 4:15 | "The pattern is simple: Select the element..." |
| 4:30 | "You can control the brand experience precisely..." |
| 5:00 | "Now, the concept that confuses most business owners: Spacing..." |
| 5:15 | "Think of a framed certificate on your wall..." |
| 5:30 | "Padding is the white matting inside the frame..." |
| 5:45 | "Margin is the empty wall space outside the frame..." |

---

### Scene 4: The Handoff (Integration)

**Timing:** 6:00 - 8:00 (Frames 10800-14400)

#### Visual Sequence 4.1 — Two Files on Desk (6:00-6:30)

**Description:**
Introduce the two core files that make up a website.

**Setting:**
- Clean wooden desk surface
- Professional, organized aesthetic

**Elements:**

**File 1 — index.html:**
- Document icon with code/bracket symbol
- Blue accent color
- Label: "index.html"
- Subtitle: "The Floorplan"

**File 2 — styles.css:**
- Document icon with paint palette/brush symbol
- Green accent color
- Label: "styles.css"
- Subtitle: "The Design Spec"

**Animation:**
1. Desk fades in (frames 10800-10860)
2. index.html slides in from left (frames 10860-11040)
3. styles.css slides in from right (frames 11040-11220)
4. Labels appear beneath each file (frames 11220-11400)

---

#### Visual Sequence 4.2 — Browser Merges Files (6:30-7:00)

**Description:**
Show how the browser combines these files into a live website.

**Elements:**
- Browser icon (Chrome-style, simplified)
- "APPROVED" stamp graphic
- Website preview (the finished building from Scene 3)

**Animation:**
1. Browser icon descends from top of frame (frames 11700-11850)
2. Browser "stamps" both documents:
   - Green checkmark appears on each
   - "APPROVED" text with stamp sound effect visual
   (frames 11850-12000)
3. Documents slide toward each other (frames 12000-12150)
4. Flash of light as they merge (frames 12150-12210)
5. Documents transform into a floating website preview (frames 12210-12600)
   - The preview shows the polished building/site
   - Slight 3D tilt for depth
   - Subtle floating animation

---

#### Visual Sequence 4.3 — AI as Sub-Contractor (7:00-8:00)

**Description:**
Demonstrate how AI can modify code, with the owner as project manager.

**Layout:**
```
┌─────────────────┬─────────────────┐
│                 │                 │
│  AI CHAT WINDOW │   CODE EDITOR   │
│    (Left 50%)   │   (Right 50%)   │
│                 │                 │
└─────────────────┴─────────────────┘
```

**Left Side — AI Chat Interface:**
- Clean chat bubble interface
- User message appears: "AI, change the header to green."
- AI response: "Done! I've updated the h1 color to green."

**Right Side — Code Editor:**
```css
h1 {
  color: blue;
  font-family: 'Arial', sans-serif;
}
```

**Animation Sequence:**

1. **User Types Request (frames 12600-12900):**
   - Chat bubble appears
   - Text types out character by character
   - "AI, change the header to green."

2. **Code Updates Automatically (frames 12900-13200):**
   - `color: blue;` gets a strikethrough effect
   - New line types in: `color: green;`
   - Syntax highlighting updates

3. **AI Responds (frames 13200-13500):**
   - AI chat bubble appears
   - "Done! I've updated the h1 color to green."

4. **Website Preview Updates (frames 13500-13800):**
   - Small website preview in corner
   - Header visibly changes from blue to green

**Key Message Overlay (frames 13800-14400):**
```
┌─────────────────────────────────┐
│                                 │
│   You = The Project Manager     │
│   AI = Your Sub-Contractor      │
│                                 │
└─────────────────────────────────┘
```
- Fade in with emphasis
- Hold for impact

---

#### Audio Sync Points — Scene 4

| Timestamp | Narration Cue |
|-----------|---------------|
| 6:00 | "Your website is usually just these two files working together..." |
| 6:15 | "The HTML file holds your content; the CSS file holds your brand style..." |
| 6:30 | "The browser acts as the general contractor..." |
| 7:00 | "Here is why this matters for your bottom line..." |
| 7:15 | "You don't need to write this code from scratch..." |
| 7:30 | "We are going to use AI as your sub-contractor..." |
| 7:45 | "...you will know exactly where to look to verify the structure..." |

---

### Scene 5: ROI Recap

**Timing:** 8:00 - 10:00 (Frames 14400-18000)

#### Visual Sequence 5.1 — Digital Checklist (8:00-9:00)

**Description:**
Summarize the key concepts with an animated checklist.

**Setting:**
- Digital tablet/iPad floating at slight angle
- Clean white background on tablet screen

**Checklist Items:**

```
☑️ HTML = The Frame (Structure)
☑️ CSS = The Design (Style)
☑️ You = The Project Manager
```

**Animation:**

1. **Tablet Appears (frames 14400-14550):**
   - Tablet slides up from bottom
   - Subtle shadow beneath

2. **Item 1 (frames 14550-14850):**
   - Empty checkbox appears
   - Text fades in: "HTML = The Frame (Structure)"
   - Checkmark animates in with satisfying "pop"
   - Green color (#48BB78)

3. **Item 2 (frames 14850-15150):**
   - Same animation for "CSS = The Design (Style)"

4. **Item 3 (frames 15150-15450):**
   - Same animation for "You = The Project Manager"
   - This one gets a slightly larger pop/emphasis

**Checkmark Animation Details:**
- Draw the checkmark with a stroke animation
- Add a small scale bounce (1.0 → 1.2 → 1.0)
- Include a subtle particle burst effect

---

#### Visual Sequence 5.2 — Closing Message (9:00-9:45)

**Description:**
Zoom out to show the completed building with closing message.

**Animation:**
1. Fade from checklist to the finished office building (frames 16200-16500)
2. Camera slowly pulls back to show full building (frames 16500-16800)
3. Sky transitions from day to evening (subtle gradient shift)
4. Building lights turn on one window at a time (frames 16800-17400)
5. Text overlay fades in: **"Next Module: Managing Your AI Contractor"**

**Text Styling:**
```css
font-family: 'Inter', sans-serif;
font-weight: 600;
font-size: 56px;
color: white;
text-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
```

---

#### Visual Sequence 5.3 — End Card (9:45-10:00)

**Description:**
Branded end card with call to action.

**Elements:**
- Solid background (primary blue gradient)
- Logo placeholder
- "See you in the next module"
- Social/website links placeholder

**Animation:**
1. Fade to branded background (frames 17550-17700)
2. Logo fades in center (frames 17700-17850)
3. Text fades in below (frames 17850-18000)

---

#### Audio Sync Points — Scene 5

| Timestamp | Narration Cue |
|-----------|---------------|
| 8:00 | "To recap: HTML tags define what exists on your page..." |
| 8:15 | "CSS properties define how it looks..." |
| 8:30 | "You are the project manager..." |
| 8:45 | "You don't need to swing the hammer, but you do need to know if the walls are in the right place." |
| 9:00 | "Now that you can read the blueprints, it's time to start building..." |
| 9:15 | "In the next module, we'll learn the specific prompts to get AI to build your site for you..." |
| 9:25 | "See you there." |

---

## Suggested Component Structure

```
src/
├── Root.tsx                          # Main composition & timeline
├── Video.tsx                         # Video component wrapper
│
├── sequences/
│   ├── Scene1_BusinessCase.tsx       # Invoice hook sequence
│   ├── Scene2_HTML.tsx               # Building frame sequence
│   ├── Scene3_CSS.tsx                # Interior design sequence
│   ├── Scene4_Integration.tsx        # File handoff sequence
│   └── Scene5_Recap.tsx              # Checklist & closing
│
├── components/
│   ├── Building/
│   │   ├── EmptyLot.tsx              # Starting ground/sky
│   │   ├── Scaffolding.tsx           # Metal scaffolding
│   │   ├── WoodenFrame.tsx           # Structural frame
│   │   ├── FinishedBuilding.tsx      # Polished building
│   │   ├── SignBoard.tsx             # Building signage
│   │   └── BuildingTransition.tsx    # Frame → Finished animation
│   │
│   ├── CodeEditor/
│   │   ├── CodeEditor.tsx            # Main editor component
│   │   ├── CodeLine.tsx              # Individual code line
│   │   ├── SyntaxHighlight.tsx       # Syntax coloring
│   │   └── CodeCursor.tsx            # Blinking cursor
│   │
│   ├── UI/
│   │   ├── Invoice.tsx               # Scene 1 invoice
│   │   ├── Laptop.tsx                # Laptop with screen
│   │   ├── Tablet.tsx                # Scene 5 tablet
│   │   ├── ChatWindow.tsx            # AI chat interface
│   │   ├── FileIcon.tsx              # Document icons
│   │   └── BrowserIcon.tsx           # Chrome-style browser
│   │
│   ├── Annotations/
│   │   ├── TextOverlay.tsx           # Large text overlays
│   │   ├── Label.tsx                 # Small labels
│   │   ├── Arrow.tsx                 # Animated arrows
│   │   ├── ConnectionLine.tsx        # Dashed connection lines
│   │   └── Highlight.tsx             # Glow/highlight effects
│   │
│   ├── Diagrams/
│   │   ├── PaddingMargin.tsx         # Certificate diagram
│   │   ├── CSSSyntax.tsx             # Selector/Property/Value
│   │   └── SplitScreen.tsx           # 50/50 split layout
│   │
│   └── Effects/
│       ├── Checklist.tsx             # Animated checklist
│       ├── CheckmarkPop.tsx          # Checkmark animation
│       ├── ColorTransition.tsx       # Smooth color changes
│       └── ParticleBurst.tsx         # Celebration particles
│
├── animations/
│   ├── springConfigs.ts              # Spring animation presets
│   ├── easings.ts                    # Custom easing functions
│   └── timings.ts                    # Frame/duration constants
│
├── styles/
│   ├── designTokens.ts               # Colors, fonts, spacing
│   ├── globalStyles.ts               # Global CSS-in-JS
│   └── codeTheme.ts                  # Syntax highlighting theme
│
├── hooks/
│   ├── useAnimatedValue.ts           # Custom animation hooks
│   └── useSequence.ts                # Sequence timing hooks
│
├── assets/
│   ├── fonts/                        # Inter, JetBrains Mono
│   ├── images/                       # Static images if needed
│   └── audio/                        # Sound effects (optional)
│
└── utils/
    ├── frameCalculations.ts          # Time ↔ Frame conversions
    └── interpolations.ts             # Custom interpolation helpers
```

---

## Implementation Notes

### Key Remotion Concepts to Use

1. **`useCurrentFrame()`** — Get the current frame for animations
2. **`interpolate()`** — Map frame numbers to animated values
3. **`spring()`** — Physics-based animations for natural movement
4. **`Sequence`** — Organize scenes and timing
5. **`AbsoluteFill`** — Full-frame positioning

### Example Frame Calculation

```typescript
// Convert seconds to frames
const secondsToFrames = (seconds: number, fps: number = 30) => seconds * fps;

// Scene timing
const SCENE_1_START = 0;
const SCENE_1_END = secondsToFrames(45); // Frame 1350
const SCENE_2_START = SCENE_1_END;
const SCENE_2_END = secondsToFrames(210); // Frame 6300
// etc.
```

### Animation Example (Checkmark)

```typescript
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

const CheckmarkAnimation = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 10,
      stiffness: 100,
      mass: 0.5,
    },
  });
  
  const strokeDashoffset = interpolate(
    frame,
    [0, 15],
    [100, 0],
    { extrapolateRight: 'clamp' }
  );
  
  return (
    <svg style={{ transform: `scale(${scale})` }}>
      <path
        d="M5 12l5 5L20 7"
        stroke="#48BB78"
        strokeWidth={3}
        fill="none"
        strokeDasharray={100}
        strokeDashoffset={strokeDashoffset}
      />
    </svg>
  );
};
```

---

## Audio/Narration Notes

- Total narration: ~9 minutes 30 seconds
- Leave ~30 seconds for intro/outro without narration
- Include timestamp markers in code comments for audio sync
- Consider adding subtle background music (corporate/upbeat)
- Sound effects to consider:
  - Construction sounds during building animation
  - Keyboard typing during code sequences
  - Satisfying "pop" for checkmarks
  - Soft "whoosh" for transitions

---

## Quality Checklist

Before rendering final video:

- [ ] All text is readable at 1080p
- [ ] Color contrast meets accessibility standards
- [ ] Animations are smooth (no janky transitions)
- [ ] Code syntax highlighting is consistent
- [ ] All timing aligns with audio cues
- [ ] Padding/margin explanation is crystal clear
- [ ] Brand colors are consistent throughout
- [ ] End card has correct information
- [ ] No spelling/grammar errors in text overlays

---

## Export Settings

```javascript
// remotion.config.ts
export default {
  codec: 'h264',
  crf: 18, // High quality
  audioBitrate: '320k',
  videoBitrate: '10M',
};
```

**Final Output:**
- Format: MP4 (H.264)
- Resolution: 1920x1080
- Frame Rate: 30fps
- Duration: ~10 minutes
- Estimated File Size: ~500-800MB (high quality)
