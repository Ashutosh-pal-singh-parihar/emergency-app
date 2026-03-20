# SafeCampus — Phase 2: Landing Page Prompt
> Magic Prompt Formula: Role + Task + Instructions + Data
> Use in Claude Code or Cursor AFTER Phase 1 is complete.
> Design language: 100% inspired by don-t-board-me.vercel.app

---

## 🧠 ROLE

You are a senior creative frontend engineer who specialises in award-level React UIs.
You have studied the "Don't Board Me" pet care website (don-t-board-me.vercel.app) and will
replicate its exact visual language, typography system, motion aesthetic, and layout philosophy —
but with SafeCampus content (disaster preparedness for Indian schools and colleges).

You follow the **4-layer React architecture** strictly:
```
Pages        →  src/pages/Landing.jsx
Components   →  src/components/landing/  (one file per section)
Hooks        →  src/hooks/  (useScrollPosition, useTheme, useAnimations)
Services     →  src/lib/  (constants, animation configs, helpers)
```

---

## 🎯 TASK

Build the complete SafeCampus landing page in React with:
- The exact DBM design language (oversized Impact-style font, bold uppercase, floating elements, tilted cards)
- GSAP ScrollTrigger for scroll animations
- Framer Motion for component-level transitions
- Lenis for buttery smooth scrolling
- Dark/light theme toggle (default dark, persisted to localStorage)
- All 6 sections fully built and responsive

---

## 📋 INSTRUCTIONS

---

### STEP 1 — Install dependencies

```bash
npm install gsap @studio-freight/lenis framer-motion
npm install @gsap/react
```

---

### STEP 2 — Design token system

Create `src/lib/tokens.js`:

```js
// ─── EXACT COLORS EXTRACTED FROM REFERENCE SITE ───────────────────────────
export const tokens = {
  light: {
    // backgrounds — cream/off-white base, section variants
    bg:           '#F5EDE8',   // warm cream (replaces DBM's pink)
    bgSection:    '#EDDFDA',   // slightly deeper cream for alternate sections
    bgCard:       '#FEFAF8',   // pure near-white for cards
    bgDanger:     '#FDE8E8',   // light red tint for alert cards
    
    // typography
    textPrimary:  '#1A0A06',   // near-black (replaces DBM's #4A2B20 brown)
    textMuted:    '#7A4A3A',   // warm muted for captions
    
    // accent — taken directly from DBM's brand red
    accent:       '#E33621',   // DBM red — primary CTA, bold type accent
    accentHover:  '#BF2A18',   // darker red for hover states
    accentSafe:   '#1A8A5A',   // safe green — success, completed states
    accentAmber:  '#E8860A',   // amber — warnings, badges
    
    // decorative
    decorYellow:  '#F9E41E',   // DBM yellow — floating ball accents
    decorCircle:  '#E8D4CE',   // soft pink-brown — large bg circles
    
    // borders
    border:       'rgba(26,10,6,0.10)',
    borderStrong: 'rgba(26,10,6,0.25)',
  },
  dark: {
    bg:           '#0C0908',   // near-black warm
    bgSection:    '#140D0B',   // deep charcoal
    bgCard:       '#1E1410',   // dark card surface
    bgDanger:     '#2A0A08',   // deep red-black for alert cards

    textPrimary:  '#F0EAE7',   // warm off-white
    textMuted:    '#A0887E',   // muted warm for captions
    
    accent:       '#FF4A36',   // brighter red for dark bg
    accentHover:  '#FF6655',
    accentSafe:   '#22C97E',
    accentAmber:  '#F5A030',
    
    decorYellow:  '#F9E41E',   // same yellow — pops on dark
    decorCircle:  '#2A1A14',   // dark reddish-brown for circles
    
    border:       'rgba(240,234,231,0.08)',
    borderStrong: 'rgba(240,234,231,0.20)',
  }
}
```

Create `src/lib/typography.js`:

```js
// ─── TYPOGRAPHY SYSTEM ─────────────────────────────────────────────────────
// Primary display font — Impact (exact same as DBM site)
// Body font — Barlow Condensed for uppercase labels, Inter for body
//
// Add to index.html <head>:
// <link rel="preconnect" href="https://fonts.googleapis.com">
// <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;900&family=Barlow:wght@400;600&display=swap" rel="stylesheet">

export const fontStack = {
  display: "'Impact', 'Haettenschweiler', 'Arial Narrow Bold', 'Barlow Condensed', sans-serif",
  label:   "'Barlow Condensed', 'Impact', sans-serif",
  body:    "'Barlow', 'Inter', system-ui, sans-serif",
}

// Tailwind fontFamily config — paste into tailwind.config.js
export const tailwindFonts = {
  display: ['Impact', 'Haettenschweiler', 'Arial Narrow Bold', 'Barlow Condensed', 'sans-serif'],
  label:   ['Barlow Condensed', 'Impact', 'sans-serif'],
  body:    ['Barlow', 'Inter', 'system-ui', 'sans-serif'],
}
```

---

### STEP 3 — Global CSS

`src/styles/globals.css`:

```css
/* ─── THEME VARIABLES ──────────────────────────────────────────────────── */
:root {
  --bg:            #F5EDE8;
  --bg-section:    #EDDFDA;
  --bg-card:       #FEFAF8;
  --text:          #1A0A06;
  --text-muted:    #7A4A3A;
  --accent:        #E33621;
  --accent-safe:   #1A8A5A;
  --accent-amber:  #E8860A;
  --decor-yellow:  #F9E41E;
  --decor-circle:  #E8D4CE;
  --border:        rgba(26,10,6,0.10);
}

.dark {
  --bg:            #0C0908;
  --bg-section:    #140D0B;
  --bg-card:       #1E1410;
  --text:          #F0EAE7;
  --text-muted:    #A0887E;
  --accent:        #FF4A36;
  --accent-safe:   #22C97E;
  --accent-amber:  #F5A030;
  --decor-yellow:  #F9E41E;
  --decor-circle:  #2A1A14;
  --border:        rgba(240,234,231,0.08);
}

/* ─── BASE ──────────────────────────────────────────────────────────────── */
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: auto; } /* Lenis handles scrolling */

body {
  background: var(--bg);
  color: var(--text);
  font-family: 'Barlow', 'Inter', system-ui, sans-serif;
  overflow-x: hidden;
  transition: background 0.4s ease, color 0.4s ease;
}

/* ─── DISPLAY TYPOGRAPHY ────────────────────────────────────────────────── */
.font-display {
  font-family: 'Impact', 'Haettenschweiler', 'Arial Narrow Bold', sans-serif;
  text-transform: uppercase;
  line-height: 0.88;
  letter-spacing: -0.01em;
}

.font-label {
  font-family: 'Barlow Condensed', 'Impact', sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

/* ─── HERO TEXT SIZES ───────────────────────────────────────────────────── */
.text-hero    { font-size: clamp(5rem, 14vw, 14rem); }
.text-section { font-size: clamp(3.5rem, 9vw, 10rem); }
.text-card-xl { font-size: clamp(2rem, 5vw, 5rem);   }

/* ─── BUTTONS ───────────────────────────────────────────────────────────── */
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: var(--accent);
  color: #fff;
  font-family: 'Impact', sans-serif;
  text-transform: uppercase;
  font-size: 1.5rem;
  padding: 18px 44px;
  border-radius: 9999px;
  border: none;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;
  letter-spacing: 0.04em;
}
.btn-primary:hover { transform: scale(1.04); background: var(--accent-hover, #BF2A18); }
.btn-primary:active { transform: scale(0.97); }
.btn-primary .dot {
  width: 10px; height: 10px;
  background: #fff;
  border-radius: 50%;
  display: inline-block;
}

.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: var(--text);
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 1rem;
  padding: 14px 28px;
  border-radius: 9999px;
  border: 2px solid var(--border-strong, rgba(0,0,0,0.25));
  cursor: pointer;
  letter-spacing: 0.1em;
  transition: border-color 0.2s, background 0.2s;
}
.btn-ghost:hover { border-color: var(--accent); color: var(--accent); }

/* ─── FLOATING CIRCLE (decorative) ─────────────────────────────────────── */
.decor-circle {
  border-radius: 50%;
  background: var(--decor-circle);
  position: absolute;
  pointer-events: none;
  z-index: 0;
}

/* ─── PROCESS CARD TILT ─────────────────────────────────────────────────── */
.tilt-card {
  transform: rotate(-2deg);
  transition: transform 0.3s ease;
}
.tilt-card:hover { transform: rotate(0deg) scale(1.02); }

/* ─── SCROLL INDICATOR ──────────────────────────────────────────────────── */
@keyframes bobDown {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(8px); }
}
.bob-down { animation: bobDown 1.8s ease-in-out infinite; }

/* ─── MARQUEE ───────────────────────────────────────────────────────────── */
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.marquee-track {
  display: flex;
  white-space: nowrap;
  animation: marquee 18s linear infinite;
}
.marquee-track:hover { animation-play-state: paused; }
```

---

### STEP 4 — Lenis + GSAP setup

`src/lib/scroll.js`:

```js
import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis

export function initLenis() {
  lenis = new Lenis({
    duration: 1.3,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  })

  // Connect Lenis to GSAP ticker for perfect sync
  gsap.ticker.add((time) => { lenis.raf(time * 1000) })
  gsap.ticker.lagSmoothing(0)

  // Tell ScrollTrigger about Lenis scroll position
  lenis.on('scroll', ScrollTrigger.update)

  return lenis
}

export function getLenis() { return lenis }
```

Initialize in `src/main.jsx`:
```jsx
import { initLenis } from './lib/scroll'
initLenis()
```

---

### STEP 5 — ThemeContext

`src/context/ThemeContext.jsx`:

```jsx
import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('sc-theme') || 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('sc-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
```

---

### STEP 6 — Navbar component

`src/components/landing/Navbar.jsx`

**Layout:** Fixed top. Left: logo. Center: nav links (hidden on mobile). Right: ThemeToggle + `Sign In` ghost btn + `Get Started` pill btn.

```jsx
// Exact visual spec:
// - Height: 72px
// - Background: transparent at scroll-top → backdrop-blur-md + bg(--bg)/80 after 60px scroll
// - Logo: font-display text, ~2rem, color: var(--accent)
//   - Text: "SAFE" in --accent color + "CAMPUS" in --text color
//   - Small shield icon (SVG, 24px) to the left of the text
// - Nav links: font-label 0.85rem, var(--text), hover: var(--accent)
//   - Links: "How It Works" · "Features" · "For Schools"
//   - Each link: smooth scroll to section ID via lenis.scrollTo('#section-id')
// - Right side:
//   - ThemeToggle button (sun/moon icon swap, Framer Motion AnimatePresence)
//   - "Sign In" → ghost btn → navigate('/auth')
//   - "Get Started →" → btn-primary small (font-size 1rem, padding 10px 24px)
// - Mobile (< 768px): hamburger menu button, slide-down overlay with all links

// useScrollPosition hook reads window.scrollY
// const isScrolled = scrollY > 60
// Apply class: isScrolled ? 'nav-scrolled' : ''
// .nav-scrolled { backdrop-filter: blur(12px); background: rgba(var(--bg-rgb), 0.8); }
```

**ThemeToggle inner logic:**
```jsx
import { AnimatePresence, motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'

// Render:
<AnimatePresence mode="wait">
  <motion.div
    key={theme}
    initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
    animate={{ opacity: 1, scale: 1, rotate: 0 }}
    exit={{ opacity: 0, scale: 0.6, rotate: 30 }}
    transition={{ duration: 0.22 }}
  >
    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
  </motion.div>
</AnimatePresence>
```

---

### STEP 7 — Section 1: Hero

`src/components/landing/HeroSection.jsx`

**Visual spec — exactly like DBM hero:**
```
Layout: two-column grid (lg:grid-cols-2)
Left column: text content
Right column: large decorative circle (600px) with floating stat cards inside

Left column:
  ┌─────────────────────────────────────────────────────┐
  │  [Small badge]  🛡️ NDMA GUIDELINES                   │  ← font-label 0.7rem, accent border
  │                                                      │
  │  PREPARE                                             │  ← font-display, text-hero (clamp 5rem→14rem)
  │  YOUR                                                │     color: var(--text)
  │  CAMPUS.                                             │
  │  SAVE                                                │  ← "SAVE LIVES." in var(--accent) color
  │  LIVES.                                              │
  │                                                      │
  │  [subheadline 1.1rem body font, max-w 420px]         │
  │  Interactive disaster education, virtual drills,     │
  │  and real-time AI alerts — built for Indian          │
  │  schools and colleges.                               │
  │                                                      │
  │  [btn-primary] GET STARTED FREE •                    │
  │  [btn-ghost]   HOW IT WORKS ↓                        │  ← side by side, gap 16px
  │                                                      │
  │  [scroll indicator] SCROLL  ↓ (bob-down animation)   │
  └─────────────────────────────────────────────────────┘

Right column:
  Large decorative circle (600px × 600px, var(--decor-circle) fill)
  positioned absolutely, partially off-screen to the right
  
  Inside/overlapping the circle:
  ┌──────────────┐  ┌──────────────┐
  │   500+       │  │   50K+       │  ← stat cards: bg-card, slight shadow, rounded-2xl
  │   Schools    │  │   Students   │     font-display for the number (3rem)
  └──────────────┘  └──────────────┘     font-label for the label (0.8rem)
        ┌──────────────┐
        │   5 Types    │
        │   of Drills  │
        └──────────────┘
  
  Floating yellow ball (DBM's decorative balls):
  <div style="width:40px; height:40px; background:var(--decor-yellow); border-radius:50%;
              position:absolute; top:15%; right:10%">
    <div style="...basketball line detail: two crossing lines in --accent color"/>
  </div>
  (Add 3-4 of these floating yellow balls scattered across the section at random positions)
```

**GSAP animation on mount:**
```js
useGSAP(() => {
  // Stagger each headline word up from below (clip-path reveal)
  gsap.from('.hero-word', {
    y: '110%',
    opacity: 0,
    stagger: 0.07,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.2,
  })
  // Stat cards fade in with scale
  gsap.from('.stat-card', {
    scale: 0.85,
    opacity: 0,
    stagger: 0.12,
    duration: 0.6,
    ease: 'back.out(1.4)',
    delay: 0.9,
  })
  // Float yellow balls randomly — continuous gentle float
  gsap.to('.decor-ball', {
    y: -18,
    duration: 2.2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    stagger: 0.4,
  })
}, [])
```

**Render structure:**
```jsx
// Each headline word wrapped for clip-path animation:
<div style={{ overflow: 'hidden' }}>
  <span className="hero-word font-display text-hero block">PREPARE</span>
</div>
// Repeat for YOUR, CAMPUS., with SAVE and LIVES. in accent color
```

---

### STEP 8 — Section 2: Marquee ticker

`src/components/landing/MarqueeTicker.jsx`

A full-width horizontal marquee strip between hero and next section.

```
Background: var(--accent)
Height: 56px
Text: repeating items separated by a bullet: 
  "DISASTER READY •" "SAVE LIVES •" "VIRTUAL DRILLS •" "AI-POWERED •" "NDMA CERTIFIED •" "EARTHQUAKE •" "FLOOD •" "FIRE •"
Font: font-display, text white, font-size 1.2rem
Speed: 18s linear infinite loop

Implementation:
<div style="overflow:hidden; background:var(--accent); padding: 14px 0;">
  <div className="marquee-track">
    {/* Duplicate items twice for seamless loop */}
    {items.concat(items).map((item, i) => (
      <span key={i} className="font-display text-white mx-8 text-xl">{item}</span>
    ))}
  </div>
</div>
```

---

### STEP 9 — Section 3: How It Works (the DBM process cards section)

`src/components/landing/HowItWorksSection.jsx`

**This is the direct adaptation of DBM's process card section — the most distinctive part.**

```
Section ID: "how-it-works"
Background: var(--bg-section)
Padding: 120px 0

Layout: Two-column grid (lg:grid-cols-2), vertically centered

LEFT side — Stacked tilted process cards (DBM's signature):
  Cards stack on top of each other, offset to the right as you scroll
  Card 1 (visible): slight tilt (-2deg), offset left
  Card 2: partially visible behind card 1, offset right (+1deg)
  
  Each card structure:
  ┌─────────────────────────────────────────────────────────┐
  │  [small label top: "STEP"]                              │
  │                                                         │
  │  SIGN UP                                                │  ← font-display text-card-xl
  │  YOUR SCHOOL                                            │     color: var(--text)
  │                                                         │
  │  01.                                                    │  ← font-display 5rem, var(--accent)
  │                                                         │
  │  REGISTER YOUR INSTITUTION WITH YOUR                    │  ← font-label 0.75rem, uppercase
  │  REGION AND ROLE IN UNDER 2 MINUTES.                    │     max-width, centered
  │                                                         │
  │  [bottom half: var(--decor-circle) background]         │
  │  [illustration placeholder: SVG of person at computer] │
  └─────────────────────────────────────────────────────────┘

  Card dimensions: 380px wide × 580px tall, rounded-3xl
  Background: var(--bg-card)
  Box shadow: 15px 15px 0px rgba(0,0,0,0.06)
  Apply .tilt-card class

  4 cards total (but only first 2 are visible at start):
  Card 1: "SIGN UP YOUR SCHOOL" — 01
  Card 2: "CHOOSE YOUR REGION" — 02  
  Card 3: "RUN VIRTUAL DRILLS" — 03
  Card 4: "TRACK PROGRESS" — 04

  Floating step number circles (like DBM's floating numbered bubbles):
  <div style="position:absolute; top:-12px; right:16px; 
              width:36px; height:36px; border-radius:50%;
              background:#E2D2CD; font-weight:bold; display:flex;
              align-items:center; justify-content:center; font-size:0.9rem">
    2
  </div>
  
  Step indicator circles on the RIGHT EDGE of viewport (like DBM's 1,2,3,4 on the right):
  Vertically stacked circles on the far right: 1 · 2 · 3 · 4
  Active step = larger, accent color bg, white text
  Inactive = muted

RIGHT side — Large section title:
  ┌─────────────────────────────────────────────────────────┐
  │                                                         │
  │                                                         │
  │   HOW IT                                                │  ← font-display, text-section
  │   WORKS?                                                │     color: var(--accent)
  │                                                         │
  │   JUST REGISTER YOUR INSTITUTION AND                    │  ← font-label, 0.75rem
  │   WE'LL TAKE CARE OF THE REST.                          │     max-w 300px
  │                                                         │
  └─────────────────────────────────────────────────────────┘

BELOW cards — 3 info cards in a row (like DBM's step 02/03/04 cards):
  Card: bg-card, rounded-2xl, p-8, border border-(--border)
  ┌──────────┐  ┌──────────┐  ┌──────────┐
  │  02      │  │  03      │  │  04      │
  │          │  │          │  │          │
  │ COMPLETE │  │  JOIN    │  │ EARN     │
  │ MODULES  │  │  DRILLS  │  │ BADGES   │
  │          │  │          │  │          │
  │ Study    │  │ Virtual  │  │ Track    │
  │ disaster │  │ scenario │  │ scores,  │
  │ safety   │  │ drills   │  │ build    │
  │ content  │  │ for your │  │ resilient│
  │ for your │  │ region   │  │ campus   │
  │ region   │  │          │  │          │
  └──────────┘  └──────────┘  └──────────┘
```

**GSAP scroll animation for cards:**
```js
useGSAP(() => {
  // Cards stack/unstack as user scrolls — pin the section
  const cards = gsap.utils.toArray('.process-card')
  
  ScrollTrigger.create({
    trigger: '.how-it-works-section',
    start: 'top top',
    end: `+=${cards.length * 300}`,
    pin: true,
    scrub: 1,
    onUpdate: (self) => {
      const progress = self.progress
      const activeCard = Math.floor(progress * cards.length)
      cards.forEach((card, i) => {
        if (i < activeCard) {
          gsap.to(card, { x: -60, opacity: 0.4, duration: 0.3 })
        } else if (i === activeCard) {
          gsap.to(card, { x: 0, opacity: 1, rotate: -2, duration: 0.3 })
        } else {
          gsap.to(card, { x: 20, opacity: 0.7, duration: 0.3 })
        }
      })
    }
  })
}, [])
```

---

### STEP 10 — Section 4: Role cards

`src/components/landing/RolesSection.jsx`

**Inspired by DBM's colored service sections (pink bg, full-width bold text)**

```
Background alternates:
  - var(--bg) for the section container
  - Each role = its own full-viewport-width panel

Layout: horizontal scroll snapping OR vertical scroll with pinned animation
For MVP: simple 4-column grid (lg:grid-cols-2 gap-4)

Each role card:
  Height: 320px (desktop), full-width (mobile)
  
  Layout inside card:
  ┌─────────────────────────────────────────────────────────────────┐
  │ [top-left: small section number "01"] [top-right: role badge]   │
  │                                                                  │
  │  🎓 STUDENTS                                                     │  ← font-display 4rem
  │                                                                  │
  │  Learn at your own pace.                                         │  ← body text 1rem
  │  Region-specific disaster modules,                               │
  │  AI quizzes, and badges for your campus.                         │
  │                                                                  │
  │                        [GET STARTED →]                           │  ← btn-ghost right-aligned
  └─────────────────────────────────────────────────────────────────┘

Card backgrounds:
  Student:  bg - var(--bg-card), border: var(--accent)
  Teacher:  bg - var(--bg-section)
  Admin:    bg - var(--accent) → text: white
  Parent:   bg - var(--bg-card)

Framer Motion stagger on scroll:
  Use `whileInView` with stagger

  <motion.div
    variants={{ hidden: { opacity: 0, y: 48 }, visible: { opacity: 1, y: 0 } }}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
  >
```

---

### STEP 11 — Section 5: Features (the "OUR SERVICES" section)

`src/components/landing/FeaturesSection.jsx`

**Direct port of DBM's "OUR SERVICES" section with the massive oversized headline.**

```
Top of section:
  ┌─────────────────────────────────────────────────────────────────┐
  │ [top-left: "02"] [section number badge]                         │
  │                                                                  │
  │  OUR                                                             │  ← font-display
  │  FEATURES  [yellow ball floating in the letter O]               │     text-section
  │                                                                  │     var(--accent)
  │  ↓                                                               │  ← bounce arrow
  └─────────────────────────────────────────────────────────────────┘

Yellow ball in headline (exact DBM detail):
<h2 className="font-display text-section" style={{color:'var(--accent)'}}>
  OUR 
  <span style={{position:'relative'}}>
    FEATURES
    <div style={{
      position:'absolute', top:'-8px', left:'12px',
      width:'clamp(28px,4vw,52px)', height:'clamp(28px,4vw,52px)',
      background:'var(--decor-yellow)',
      borderRadius:'50%',
      border:'2px solid var(--accent)',
    }}/>
  </span>
</h2>

Below headline — alternating left/right feature rows (DBM services list style):
Each feature row:
  Odd rows:  [icon/visual LEFT] [text RIGHT]
  Even rows: [text LEFT] [icon/visual RIGHT]

Feature 1: 📚 REGION-SPECIFIC MODULES
  Visual: A colored card (var(--accent) bg) with disaster type badges inside
  Text: "01 / LEARN" label + big title + description + bullet points + CTA button

Feature 2: 🎮 VIRTUAL DRILL SIMULATOR  
  Visual: Mock scenario card showing a flood decision tree
  Text: "02 / SIMULATE" label + description

Feature 3: 🤖 AI SAFETY ASSISTANT
  Visual: Mock chat bubbles (Q: "What to do in earthquake?" A: "Drop, Cover, Hold...")
  Text: "03 / AI" label + description

Feature 4: 📊 ADMIN DASHBOARD
  Visual: Mini bar chart / progress rings placeholder
  Text: "04 / MANAGE" label + description

CTA button style (DBM's rounded pill):
  className="btn-primary" with "EXPLORE FEATURES •" text

Framer Motion for each row:
  odd rows: initial={{ x: -60, opacity: 0 }} → whileInView={{ x: 0, opacity: 1 }}
  even rows: initial={{ x: 60, opacity: 0 }} → whileInView={{ x: 0, opacity: 1 }}
  viewport={{ once: true, margin: '-100px' }}
```

---

### STEP 12 — Section 6: Stats / Testimonials

`src/components/landing/StatsSection.jsx`

**Inspired by DBM's testimonials section with the timeline scrubber**

```
Background: var(--bg-section)

Top: large question headline
  ┌─────────────────────────────────────────────────────────────────┐
  │     HAVE                                                         │  ← font-display text-section
  │     QUESTIONS?                                                   │     var(--text)
  │                                                                  │
  │     CONTACT US AT schools@safecampus.in.                         │  ← font-label, accent color
  │                                                                  │
  │                 [REGISTER NOW •]                                  │  ← btn-primary
  └─────────────────────────────────────────────────────────────────┘

Floating yellow basketballs (exact DBM "HAVE QUESTIONS?" section):
Scatter 6-8 yellow decorative balls at random positions
  <div className="decor-ball" style={{
    width: '60px', height: '60px',
    background: 'var(--decor-yellow)',
    borderRadius: '50%',
    position: 'absolute',
    // random top/left values
  }}>
    {/* Basketball line detail: two SVG lines crossing */}
    <svg width="60" height="60">
      <path d="M0 30 Q30 10 60 30" fill="none" stroke="var(--accent)" strokeWidth="1.5"/>
      <path d="M30 0 Q10 30 30 60" fill="none" stroke="var(--accent)" strokeWidth="1.5"/>
    </svg>
  </div>

Below: 3 stat cards in a row
  Card: font-display huge number + font-label label
  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
  │    500+      │  │   50,000+    │  │     5        │
  │   Schools    │  │  Students    │  │ Drill Types  │
  └──────────────┘  └──────────────┘  └──────────────┘

  GSAP count-up when in view:
  gsap.from({ val: 0 }, {
    val: 500,
    duration: 2,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.stats-section', start: 'top 70%' },
    onUpdate() { el.textContent = Math.round(this.targets()[0].val) + '+' }
  })
```

---

### STEP 13 — Section 7: CTA Banner + Footer

`src/components/landing/CTABanner.jsx`
`src/components/landing/Footer.jsx`

**CTA Banner:**
```
Background: var(--accent) — full bleed red section
Padding: 100px 0

Content (centered):
  ┌─────────────────────────────────────────────────────────────────┐
  │                                                                  │
  │              IS YOUR CAMPUS                                      │  ← font-display
  │              PREPARED?                                           │     white text
  │                                                                  │     text-section
  │   Join thousands of institutions building a                      │  ← body font
  │   culture of safety across India.                                │     white, opacity 0.85
  │                                                                  │
  │              [REGISTER YOUR INSTITUTION →]                       │  ← btn-primary but
  └─────────────────────────────────────────────────────────────────┘     bg: white, text: accent

Large decorative background text (DBM's "PAWS & PLAY" watermark style):
<div style={{
  position: 'absolute', inset: 0,
  fontFamily: 'Impact', fontSize: '20vw',
  color: 'rgba(255,255,255,0.06)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  pointerEvents: 'none', userSelect: 'none', overflow: 'hidden',
  lineHeight: 1,
}}>
  SAFE CAMPUS
</div>
```

**Footer:**
```
Background: var(--bg) (or dark variant)
3-column grid:

Column 1: Brand
  - SAFECAMPUS logo (font-display 2rem, accent color)
  - Tagline: "Prepare your campus. Save lives."
  - Social icons: Instagram, Twitter, LinkedIn (lucide-react)

Column 2: Quick Links
  - How It Works · Features · For Schools · Sign In

Column 3: Legal
  - Privacy Policy · Terms of Service · Contact

Bottom bar:
  "© 2025 SafeCampus. All rights reserved. Backed by NDMA guidelines."
  font-label 0.7rem, var(--text-muted)
```

---

### STEP 14 — Landing page assembly

`src/pages/Landing.jsx`:

```jsx
import { useEffect } from 'react'
import { getLenis } from '../lib/scroll'
import Navbar from '../components/landing/Navbar'
import HeroSection from '../components/landing/HeroSection'
import MarqueeTicker from '../components/landing/MarqueeTicker'
import HowItWorksSection from '../components/landing/HowItWorksSection'
import RolesSection from '../components/landing/RolesSection'
import FeaturesSection from '../components/landing/FeaturesSection'
import StatsSection from '../components/landing/StatsSection'
import CTABanner from '../components/landing/CTABanner'
import Footer from '../components/landing/Footer'

export default function Landing() {
  // Set up smooth scroll links for nav
  const handleNavScroll = (sectionId) => {
    getLenis()?.scrollTo(`#${sectionId}`, { duration: 1.4, offset: -80 })
  }

  return (
    <div style={{ background: 'var(--bg)' }}>
      <Navbar onNavClick={handleNavScroll} />
      <HeroSection />
      <MarqueeTicker />
      <section id="how-it-works"><HowItWorksSection /></section>
      <section id="roles"><RolesSection /></section>
      <section id="features"><FeaturesSection /></section>
      <section id="stats"><StatsSection /></section>
      <CTABanner />
      <Footer />
    </div>
  )
}
```

---

### STEP 15 — Routing + App.jsx

`src/App.jsx`:
```jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Learn from './pages/Learn'
import Drill from './pages/Drill'
import Emergency from './pages/Emergency'
import Admin from './pages/Admin'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/"          element={<Landing />} />
            <Route path="/auth"      element={<Auth />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/learn"     element={<ProtectedRoute><Learn /></ProtectedRoute>} />
            <Route path="/drill"     element={<ProtectedRoute><Drill /></ProtectedRoute>} />
            <Route path="/emergency" element={<ProtectedRoute><Emergency /></ProtectedRoute>} />
            <Route path="/admin"     element={<ProtectedRoute><Admin /></ProtectedRoute>} />
            <Route path="*"          element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
```

---

## 📦 DATA / CONSTANTS for this phase

`src/lib/landingContent.js`:

```js
export const MARQUEE_ITEMS = [
  'DISASTER READY', 'SAVE LIVES', 'VIRTUAL DRILLS',
  'AI-POWERED', 'NDMA CERTIFIED', 'EARTHQUAKE',
  'FLOOD SAFETY', 'FIRE RESPONSE', 'FREE FOR SCHOOLS',
]

export const STATS = [
  { value: 500,   suffix: '+', label: 'Schools' },
  { value: 50000, suffix: '+', label: 'Students Trained' },
  { value: 5,     suffix: '',  label: 'Drill Types' },
]

export const ROLES = [
  {
    number: '01',
    icon: '🎓',
    title: 'STUDENTS',
    description: 'Learn at your own pace. Complete region-specific disaster modules, earn badges, and test yourself with AI-generated quizzes.',
    cta: 'Start Learning',
  },
  {
    number: '02',
    icon: '👩‍🏫',
    title: 'TEACHERS',
    description: 'Run virtual drills for your entire class in real time. Monitor who is prepared and who needs more training.',
    cta: 'Manage Drills',
  },
  {
    number: '03',
    icon: '🏫',
    title: 'ADMINS',
    description: 'Track your institution\'s preparedness score. Schedule drills, view participation reports, manage emergency contacts.',
    cta: 'View Dashboard',
  },
  {
    number: '04',
    icon: '👨‍👩‍👧',
    title: 'PARENTS',
    description: 'Stay informed during emergencies. Get instant alerts and know your child\'s school is always prepared.',
    cta: 'Stay Informed',
  },
]

export const FEATURES = [
  {
    number: '01', category: 'LEARN',
    title: 'REGION-SPECIFIC MODULES',
    description: 'Content tailored to your state\'s disaster risks. Flood safety for Assam, earthquake prep for Gujarat — always relevant.',
    bullets: ['Curated by NDMA guidelines', 'Available in Hindi & English', 'Updates with new research'],
    cta: 'Browse Modules',
  },
  {
    number: '02', category: 'SIMULATE',
    title: 'VIRTUAL DRILL SIMULATOR',
    description: 'Interactive scenario-based drills with branching decisions. Wrong choices show real consequences. Right choices build instinct.',
    bullets: ['AI-generated custom scenarios', 'Live class drill mode', 'Survival score tracking'],
    cta: 'Try a Drill',
  },
  {
    number: '03', category: 'AI',
    title: 'AI SAFETY ASSISTANT',
    description: 'Ask anything about disaster safety in plain language. Powered by Grok AI with NDMA knowledge base.',
    bullets: ['Available 24/7', 'Answers in Hindi & English', 'Location-aware responses'],
    cta: 'Ask SafeAI',
  },
  {
    number: '04', category: 'MANAGE',
    title: 'ADMIN DASHBOARD',
    description: 'Real-time preparedness scores for every class, every student. Know exactly who completed what and when.',
    bullets: ['Drill participation reports', 'Exportable data', 'Emergency contact directory'],
    cta: 'See Dashboard',
  },
]

export const PROCESS_CARDS = [
  {
    step: '01',
    title: 'SIGN UP\nYOUR SCHOOL',
    description: 'REGISTER YOUR INSTITUTION WITH YOUR REGION AND ROLE IN UNDER 2 MINUTES.',
  },
  {
    step: '02',
    title: 'CHOOSE\nYOUR REGION',
    description: 'SELECT YOUR STATE AND DISTRICT. WE SHOW ONLY CONTENT RELEVANT TO YOUR AREA.',
  },
  {
    step: '03',
    title: 'RUN VIRTUAL\nDRILLS',
    description: 'LAUNCH AI-GENERATED DRILL SCENARIOS FOR YOUR ENTIRE CLASS IN ONE CLICK.',
  },
  {
    step: '04',
    title: 'TRACK\nPROGRESS',
    description: 'WATCH YOUR INSTITUTION\'S PREPAREDNESS SCORE GROW OVER TIME.',
  },
]
```

---

## 🗂️ FINAL FOLDER STRUCTURE for this phase

```
src/
  pages/
    Landing.jsx               ← assembles all sections
    Auth.jsx                  ← (from Phase 1, leave untouched)
  
  components/
    landing/
      Navbar.jsx              ← fixed top nav with theme toggle
      HeroSection.jsx         ← oversized type + floating stat cards
      MarqueeTicker.jsx       ← red bg scrolling text strip
      HowItWorksSection.jsx   ← tilted stacked process cards
      RolesSection.jsx        ← 4 role cards grid
      FeaturesSection.jsx     ← alternating feature rows
      StatsSection.jsx        ← count-up stats + questions CTA
      CTABanner.jsx           ← full-bleed red CTA
      Footer.jsx              ← 3-col footer
    
    ThemeToggle.jsx           ← sun/moon swap (Framer Motion)
    ProtectedRoute.jsx        ← (from Phase 1)
  
  context/
    ThemeContext.jsx          ← (build here in Phase 2)
    AuthContext.jsx           ← (from Phase 1)
  
  lib/
    tokens.js                 ← color design tokens
    typography.js             ← font stack constants
    scroll.js                 ← Lenis + GSAP init
    landingContent.js         ← all text content for landing
  
  styles/
    globals.css               ← CSS variables, .font-display, buttons, marquee
```

---

## ✅ PHASE 2 DONE WHEN:

- [ ] Landing page renders all 7 sections without errors
- [ ] `font-display` (Impact) is loading — headline text is visibly condensed and bold
- [ ] Dark mode: background is near-black, accent red is brighter, text is off-white
- [ ] Light mode: background is warm cream, accent red same, text near-black
- [ ] Theme toggle switches modes with icon swap animation
- [ ] Theme persists after browser refresh
- [ ] Lenis smooth scrolling is active (no jerky native scroll feel)
- [ ] Hero text animates in on page load (stagger clip-path)
- [ ] Yellow decorative balls are floating (GSAP yoyo)
- [ ] Marquee ticker runs continuously
- [ ] Process cards show with tilt effect
- [ ] Features section has alternating left/right layout
- [ ] Stats count up when scrolled into view
- [ ] All nav links smooth-scroll to their sections
- [ ] "Get Started" and "Sign In" navigate to `/auth`
- [ ] Mobile responsive (hamburger menu works)

---

## ⚠️ IMPORTANT NOTES FOR CLAUDE CODE / CURSOR

1. **Never use inline `style={{ color: '#E33621' }}`** — always use `style={{ color: 'var(--accent)' }}` so dark/light mode works automatically.

2. **GSAP inside React** — always use the `useGSAP` hook from `@gsap/react` (not `useEffect`) to avoid animation memory leaks.

3. **Lenis + React Router** — when navigating to a new route, call `lenis.destroy()` in a cleanup and `initLenis()` again. Or use a persistent Lenis instance in a context.

4. **No lorem ipsum** — all text content is in `src/lib/landingContent.js`. Import from there, never hardcode strings in components.

5. **The big circles** (`decor-circle`) are pure CSS divs, not SVGs. They are `position: absolute`, `border-radius: 50%`, `pointer-events: none`, `z-index: 0`. Content sits at `z-index: 1` relative to them.

6. **Barba.js is NOT in this phase** — add it in Phase 5 only. Mixing Barba.js with React Router early causes routing conflicts.

---
*Phase 2 of SafeCampus hackathon build — DBM design language applied*