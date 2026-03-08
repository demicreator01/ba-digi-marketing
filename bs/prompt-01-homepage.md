# BA Digi Marketing — Homepage Build Prompt
## Vite + React + TypeScript

I have a Vite + React + TypeScript + React Router DOM project already set up. No Tailwind CSS. No Framer Motion. All styling is plain CSS. All animations are CSS transitions/keyframes + JavaScript Intersection Observer.

---

## DESIGN SYSTEM

### Fonts (add to index.html)
```html
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Sora:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### CSS Variables (create `src/styles/variables.css`)
```css
:root {
  --bg: #0b0b0e;
  --bg-card: #141417;
  --bg-elevated: #1c1c20;
  --bg-surface: #111114;
  --cream: #e8e2d6;
  --cream-bright: #f5f0e8;
  --text-primary: #e8e2d6;
  --text-secondary: rgba(232,226,214,0.50);
  --text-tertiary: rgba(232,226,214,0.30);
  --copper: #c09a6b;
  --copper-light: #d4b088;
  --copper-glow: rgba(192,154,107,0.20);
  --copper-surface: rgba(192,154,107,0.06);
  --emerald: #5a9e7c;
  --emerald-dim: rgba(90,158,124,0.15);
  --border-subtle: rgba(232,226,214,0.06);
  --border-medium: rgba(232,226,214,0.12);
  --border-accent: rgba(192,154,107,0.25);
  --serif: 'DM Serif Display', Georgia, serif;
  --sans: 'Sora', sans-serif;
  --mono: 'DM Mono', monospace;
}
```

### Typography Hierarchy
- **Display headings:** `var(--serif)` — large section titles, hero headline
- **Body text:** `var(--sans)` weight 300 for body, 400 for emphasis, 500–600 for bold
- **Labels/Tags:** `var(--mono)` size 10px, letter-spacing 0.2em, uppercase, color `var(--copper)`
- **Primary text color:** `var(--text-primary)` — warm cream, NOT pure white
- **Secondary text:** `var(--text-secondary)` — 50% opacity cream
- **Tertiary text:** `var(--text-tertiary)` — 30% opacity cream

### Animation Rules
- CSS only. No animation libraries.
- Scroll reveal: Intersection Observer toggling a `.visible` class on `.reveal` elements
- Reveal animation: `opacity 0 → 1`, `translateY(24px) → 0`, `transition: 0.7s ease`
- Hero load: staggered `@keyframes fadeUp` with animation-delay (0.2s, 0.4s, 0.6s, 0.8s, 1.0s)
- Hover transitions: `0.35s ease`
- Cards on hover: `background` shifts to `var(--bg-elevated)`, border becomes `var(--border-accent)`, no translateY lift unless specifically noted

---

## PROJECT STRUCTURE

```
src/
├── App.tsx
├── main.tsx
├── styles/
│   ├── variables.css
│   └── global.css
├── components/
│   ├── shared/
│   │   ├── Navbar.tsx + Navbar.css
│   │   ├── Footer.tsx + Footer.css
│   │   ├── ProgressBar.tsx + ProgressBar.css
│   │   ├── SectionDivider.tsx + SectionDivider.css
│   │   └── ScrollReveal.tsx
│   └── home/
│       ├── Hero.tsx + Hero.css
│       ├── HeroVisual.tsx + HeroVisual.css
│       ├── Pillars.tsx + Pillars.css
│       ├── ProofOfCraft.tsx + ProofOfCraft.css
│       ├── WhyBaDigi.tsx + WhyBaDigi.css
│       ├── PackagesPreview.tsx + PackagesPreview.css
│       └── FinalCTA.tsx + FinalCTA.css
├── pages/
│   ├── HomePage.tsx
│   ├── ServicesPage.tsx       # placeholder
│   ├── PackagesPage.tsx       # placeholder
│   └── ContactPage.tsx        # placeholder
└── index.html
```

---

## ROUTER SETUP (App.tsx)

4 routes: `/` (Home), `/services`, `/packages`, `/contact`. Scroll to top on every route change. Only Home is fully built. Placeholder pages show a centered heading, "Coming Soon" subtext, and a link back to Home — same dark styling.

---

## GLOBAL STYLES (global.css)

- `body`: `font-family: var(--sans)`, `background: var(--bg)`, `color: var(--text-primary)`, `overflow-x: hidden`, `-webkit-font-smoothing: antialiased`
- Grain overlay on `body::before` — fixed, full screen, fractalNoise SVG, opacity 0.025, pointer-events none, z-index 9999
- Scrollbar: 3px width, track `var(--bg)`, thumb `var(--copper)`
- `.reveal`: `opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s ease`
- `.reveal.visible`: `opacity: 1; transform: translateY(0)`
- `@keyframes fadeUp`: from `opacity:0, translateY(20px)` to `opacity:1, translateY(0)`
- All `a` tags: `text-decoration: none; color: inherit`
- `*, *::before, *::after`: `box-sizing: border-box; margin: 0; padding: 0`

---

## SHARED COMPONENTS

### Navbar
- Fixed top, full width, z-index 100
- Background: `rgba(11,11,14,0.92)` with `backdrop-filter: blur(20px)`
- Border bottom: `1px solid var(--border-subtle)`
- Padding: 24px 60px desktop, 16px 24px mobile
- Left: "BA" logo in `var(--serif)` 22px `var(--copper)`
- Right: nav links — Home, Services, Packages, Contact — `var(--sans)` 12px weight 400 `var(--text-secondary)` letter-spacing 0.08em. Hover: `var(--cream)`
- Active link: `var(--cream)` with 4px copper dot below (absolute positioned)
- Far right: "Get a Proposal" CTA — `var(--mono)` 10px uppercase, `background: var(--copper)`, `color: var(--bg)`, padding 10px 24px, hover: `var(--copper-light)`
- Mobile (≤680px): hamburger toggle, full-screen dark overlay menu, links stacked centered, CTA at bottom full-width
- Links use React Router `<Link>` or `<NavLink>`

### Footer
- Padding: 28px 60px
- Border top: `1px solid var(--border-subtle)`
- Flex row, space-between
- Left: "BA Digi Marketing" — `var(--mono)` 10px `var(--text-tertiary)`
- Right: nav links in `var(--mono)` 10px `var(--text-tertiary)`, gap 24px, hover `var(--cream)`
- Mobile: stack vertically, center

### ProgressBar
- Fixed top, full width, height 1px, `background: var(--copper)`, z-index 1000
- Width calculated from scroll position via `useEffect` + scroll listener
- Update width via `useRef` not `useState`

### ScrollReveal
- Accepts `children` and optional `className`
- `useRef` + `useEffect` with `IntersectionObserver` (threshold 0.1)
- Wraps children in `<div className="reveal">`
- Adds `visible` class on intersection, unobserves after first trigger

### SectionDivider
- 1px height, `background: linear-gradient(90deg, transparent, var(--border-medium), transparent)`, opacity 0.5
- Margin: 0 60px desktop, 0 40px tablet, 0 24px mobile

---

## HOME PAGE SECTIONS

### Section 1: Hero (Hero.tsx + HeroVisual.tsx)

Full viewport height, flex, align center. Padding: 140px 60px 100px desktop.

**Two-column grid on desktop:** `grid-template-columns: 1fr 1fr`, gap 80px, align items center.
**Tablet (≤1024px) and below:** single column, HeroVisual hidden entirely.

**Left column — hero content:**
- Tag: `var(--mono)` 10px copper uppercase `"BA DIGI MARKETING"` — fadeUp delay 0.2s
- H1: `var(--serif)` `clamp(44px, 5.5vw, 76px)` — `"Digital Marketing &"` / `"Creative Services"` cream-bright, then `<em>` italic copper `"Built to Perform."` on its own line — delay 0.4s
- Sub: `var(--sans)` 15px weight 300 `var(--text-secondary)` max-width 460px line-height 1.7 — delay 0.6s. Copy: `"Website development, marketing campaigns, and creative design — engineered for businesses that take growth seriously."`
- Two CTAs side by side (delay 0.8s):
  - Primary: `"Get a Proposal →"` — `background: var(--copper)`, `color: var(--bg)`, `var(--mono)` 11px uppercase, padding 16px 36px, hover: copper-light + box-shadow glow
  - Secondary: `"View Packages"` — transparent, `border: 1px solid var(--border-medium)`, cream, hover: border-accent + rgba bg
- Trust bar (delay 1.0s): three items — `◆ Strategy-first approach` · `◆ Transparent pricing` · `◆ End-to-end delivery` — `var(--mono)` 10px `var(--text-tertiary)`, `◆` in `var(--copper)`

**Right column — HeroVisual component:**

A `position: relative` container, height 480px, containing three overlapping CSS-only browser frames. Each frame floats with a gentle up-down animation using `@keyframes floatFrame`.

`@keyframes floatFrame`:
```css
0%, 100% { transform: translateY(0px) rotate(var(--rot)); }
50%       { transform: translateY(-8px) rotate(var(--rot)); }
```
Each frame uses an inline CSS variable `--rot` for its unique rotation angle, so it maintains its tilt while floating.

Behind the frames group: a slow pulsing radial glow — `rgba(192,154,107,0.04)` animating between 0.04 and 0.08 opacity, 6s loop (`@keyframes pulseGlow`).

**Frame 1** (largest, top-right, behind):
- Width 320px, Height 220px
- `--rot: 2deg`, z-index 1
- Float: 7s duration
- Contains: mock hero block (dark gradient rectangle 60px tall with a 60% width text placeholder line), three text lines (80%, 60%, 40% width), two mock buttons (one copper-filled 60px wide, one outlined 50px)

**Frame 2** (small, bottom-left, front):
- Width 240px, Height 170px
- `--rot: -3deg`, z-index 3
- Float: 9s duration, 1s delay
- Contains: three mock pillar cards side by side, each with a colored top border (copper / emerald / cream at 0.5 opacity) and a tiny mono label ("Build", "Grow", "Launch") at 5px

**Frame 3** (medium, overlapping middle):
- Width 200px, Height 140px
- `--rot: -1.5deg`, z-index 2
- Float: 8s duration, 2s delay
- Contains: two stat boxes — `"£3k / Starter"` and `"£20k / Enterprise"` — number in `var(--serif)` 14px copper, label in mono 5px tertiary uppercase

Each frame shares this structure:
```
.browser-frame
  .browser-frame-bar         ← 28px height, var(--bg-surface), border-bottom subtle
    .browser-dot (×3)        ← 8px circles, rgba(232,226,214,0.10/0.07/0.05)
    .browser-url             ← flex:1, 14px height, rgba(232,226,214,0.04), border-radius 3px
  .browser-body              ← padding 16px, height calc(100% - 28px)
```

Frame base styles:
```css
border-radius: 8px;
overflow: hidden;
border: 1px solid var(--border-medium);
background: var(--bg-card);
box-shadow: 0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(232,226,214,0.04);
```

All frame content (placeholder lines, buttons, cards, stat boxes) is pure CSS — no images, no icons.

---

### Section 2: Pillars (Pillars.tsx)

Padding 100px 60px. Border-top `1px solid var(--border-subtle)`.
- Label: `"WHAT WE DO"`
- Title: `"One Agency. Three Disciplines."` — `var(--serif)` `clamp(30px, 4vw, 52px)`
- Sub: 14px weight 300 secondary max-width 540px margin-bottom 56px

Three cards in `display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px`:
- Each: `background: var(--bg-card)`, padding 44px 36px, hover `var(--bg-elevated)`
- Top accent line: 28px wide, 2px height — BUILD = `var(--copper)`, GROW = `var(--emerald)`, LAUNCH = `rgba(232,226,214,0.4)`
- Pillar name: `var(--serif)` 24px cream-bright
- Tagline: 13px italic secondary
- Services list: `var(--sans)` 13px weight 300 secondary, each with a 4px dot in the pillar's accent colour

**BUILD** — tagline: `"Foundations that scale."` — services: Custom Web Development / E-Commerce Solutions / Graphic Design & Brand Identity / Presentation Design

**GROW** — tagline: `"Data-driven performance."` — services: Search Engine Marketing (SEO/PPC) / Social Media Campaigns / Traffic Generation / Analytics & Reporting

**LAUNCH** — tagline: `"Creative that converts."` — services: End-to-End Marketing Campaigns / Online Advertising (Google, Meta) / Conversion Optimisation / Go-To-Market Strategy

Tablet: 1 column. Mobile: 1 column.

---

### Section 3: Proof of Craft (ProofOfCraft.tsx)

Padding 100px 60px. Border-top `1px solid var(--border-subtle)`.
- Label: `"OUR WORK"`
- Title: `"Every project is a proof of concept."` cream-bright, then `<em>` italic copper `"For what we'd build for you."`

**2×2 grid of placeholder cards** (`display: grid; grid-template-columns: repeat(2, 1fr); gap: 2px`):

Each card:
- `background: var(--bg-card)`
- `aspect-ratio: 16/10`
- `border: 1px solid var(--border-subtle)`
- `position: relative`
- `overflow: hidden`
- Hover: `border-color: var(--border-accent)`

**Two texture layers using pseudo-elements:**

`::after` — inner grid pattern:
```css
position: absolute;
inset: 0;
background-image:
  linear-gradient(rgba(232,226,214,0.02) 1px, transparent 1px),
  linear-gradient(90deg, rgba(232,226,214,0.02) 1px, transparent 1px);
background-size: 24px 24px;
pointer-events: none;
z-index: 0;
```

`::before` — radial gradient glow (per card):
- Card 1: `radial-gradient(ellipse at 30% 40%, rgba(192,154,107,0.04) 0%, transparent 60%)`
- Card 2: `radial-gradient(ellipse at 70% 60%, rgba(90,158,124,0.04) 0%, transparent 60%)`
- Card 3: same as Card 1
- Card 4: same as Card 2
- `transition: opacity 0.35s ease` — on hover: opacity doubles (0.04 → 0.08)

**Label inside each card:**
- `var(--mono)` 9px uppercase copper `"WEBSITE"` / `"CAMPAIGN"` / `"SOCIAL"` / `"PRESENTATION"`
- `position: relative; z-index: 1` — must sit above both pseudo-elements
- Centered vertically and horizontally
- Hover: color shifts to `var(--copper-light)`

Note below grid: `"Portfolio pieces will be added with your approval."` — `var(--mono)` 10px tertiary italic centered.

Mobile: grid becomes 1 column.

---

### Section 4: Why BA Digi (WhyBaDigi.tsx)

Padding 100px 60px. Border-top `1px solid var(--border-subtle)`.
- Label: `"WHY BA DIGI"`
- Two-column layout: `grid-template-columns: 55% 45%`, gap 60px, align-items start. Tablet/mobile: single column.

**Left column — 4 differentiator rows:**
Each: padding 24px 0, border-bottom `1px solid var(--border-subtle)`. First item: padding-top 0.
- Heading: `var(--sans)` 15px weight 500 `var(--cream-bright)`
- Body: 13px weight 300 `var(--text-secondary)` line-height 1.6

Differentiators:
1. `"Strategy before execution."` — `"We don't start building until the thinking is done. Every decision is grounded in commercial reality."`
2. `"Transparent, structured pricing."` — `"No hourly billing surprises. Our packages are fixed-scope. You know exactly what you're getting."`
3. `"Full-stack delivery."` — `"Design, development, marketing — one team, one relationship. No vendor juggling."`
4. `"Built for growth, not busywork."` — `"We focus on work that moves the needle. Not vanity metrics, not volume — results."`

**Right column — manifesto panel:**
- `background: var(--bg-elevated)`, padding 40px
- `border-left: 2px solid var(--copper)`
- `::before`: top 1px `linear-gradient(90deg, var(--copper), transparent)` opacity 0.3
- Text: `var(--sans)` 15px weight 300 secondary line-height 1.8
  - `"We're not a freelancer marketplace. We're not a volume agency."`
  - `<strong>` weight 600 `var(--cream-bright)`: `"We're a focused creative studio that builds things properly."`

---

### Section 5: Packages Preview (PackagesPreview.tsx)

Padding 100px 60px. Border-top `1px solid var(--border-subtle)`.
- Label: `"PACKAGES"`
- Title: `"Transparent. Structured."` cream-bright + `<em>` italic copper `"Real."`
- Sub: `"Clear deliverables, no hidden costs. Our packages are designed to provide maximum value for serious businesses."` — 14px weight 300 secondary

**Four cards** `grid-template-columns: repeat(4, 1fr); gap: 2px`:
- Each: `background: var(--bg-card)`, padding 40px 28px, hover `var(--bg-elevated)`
- `display: flex; flex-direction: column`

Card elements:
- `.pkg-from`: mono 9px tertiary uppercase
- `.pkg-price`: `var(--serif)` 32px `var(--copper-light)`
- `.pkg-name`: `var(--serif)` 18px cream-bright
- `.pkg-desc`: 12px weight 300 secondary line-height 1.65
- `.pkg-target`: mono 9px tertiary uppercase, margin-top 16px, padding-top 16px, border-top `1px solid var(--border-subtle)`

**Premium card** gets: `border-left: 2px solid var(--copper)`, badge `"POPULAR"` absolute top-right — mono 8px copper, `border: 1px solid var(--border-accent)`, padding 3px 10px

Tiers: Starter £3,000 / Growth £5,000 / Premium £10,000 (popular) / Enterprise Bespoke

Below cards — two links centered:
- `"See all packages →"` — mono 11px copper, hover copper-light + letter-spacing widens. Links to `/packages`
- `"Not sure which? Get a recommendation →"` — mono 11px tertiary, hover copper. Links to `/packages#configurator`

Tablet: 2 columns. Mobile: 1 column.

---

### Section 6: Final CTA (FinalCTA.tsx)

Padding 140px 60px. Text-align center. Border-top `1px solid var(--border-subtle)`. Radial glow `::before` from bottom center, `rgba(192,154,107,0.05)`, `@keyframes pulseGlow`.

- Label: `"GET STARTED"`
- Heading: `var(--serif)` `clamp(36px, 5vw, 64px)` — `"Ready to build something"` cream-bright, `<em>` italic copper `"that actually works?"`
- Sub: 15px weight 300 secondary max-width 460px centered — `"We handle the technical and creative heavy lifting so you can focus on running your business. Let's start the conversation."`
- Two CTAs: `"Get a Proposal →"` (primary → `/contact`) + `"Book a Call"` (secondary → `/contact`)
- Disclaimer: `"No commitment. No sales pressure. Just a clear conversation."` — mono 10px tertiary
- Trust bar: same three items as hero trust bar

---

## RESPONSIVE BREAKPOINTS

### Tablet (≤1024px)
- Navbar padding: 20px 40px
- Section padding: 80px 40px
- Hero: single column, HeroVisual hidden
- Pillars: 1 column
- Packages preview: 2 columns
- WhyBaDigi: single column
- SectionDivider margin: 0 40px

### Mobile (≤680px)
- Navbar: hamburger, full-screen overlay
- Section padding: 64px 24px
- Hero padding: 100px 24px 60px
- Hero CTAs: stack vertically, full width
- All grids: 1 column
- Trust bar: flex-wrap
- SectionDivider margin: 0 24px

### Small mobile (≤400px)
- Section padding: 48px 16px

---

## CRITICAL RULES

- NO Tailwind CSS. All styles in `.css` files per component.
- NO Framer Motion, GSAP, or any animation library.
- Every component gets its own `.css` file.
- `ScrollReveal` wrapper on every section's content elements.
- Import `variables.css` and `global.css` in `main.tsx`.
- All links between pages use React Router `<Link>` — no `<a href>` for internal navigation.
- SVG icons are inline JSX — no external icon libraries.
- Scroll to top on route change.
