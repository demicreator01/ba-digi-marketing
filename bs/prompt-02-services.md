# BA Digi Marketing — Services Page Build Prompt
## Vite + React + TypeScript

I have an existing Vite + React + TypeScript project for BA Digi Marketing. The homepage is already built. I need you to build the **Services page** as a new route `/services` — a fully new `ServicesPage.tsx` with all its component files. Do not touch the homepage or any existing files except `App.tsx` to add the route.

---

## ROUTE SETUP

Add `/services` to the existing React Router setup in `App.tsx`. The route renders `ServicesPage.tsx` from `src/pages/`. Scroll-to-top on route change should already be handled.

---

## PAGE ASSEMBLY (`src/pages/ServicesPage.tsx`)

Import and render components in this exact order:

```tsx
<ProgressBar />
<Navbar />
<ServicesHero />
<BuildSection />
<SectionDivider />
<GrowSection />
<SectionDivider />
<LaunchSection />
<SectionDivider />
<ProcessSection />
<ServicesCTA />
<Footer />
```

---

## COMPONENT 1: ServicesHero
`src/components/services/ServicesHero.tsx` + `ServicesHero.css`

- Min-height: 70vh, flex column, align center, justify center
- Padding: 160px 60px 100px desktop → 130px 40px 80px tablet → 110px 24px 64px mobile
- Background: single radial gradient glow centered top — `rgba(192,154,107,0.05)` fading to transparent at 65%
- Absolute bottom: 1px line `linear-gradient(90deg, transparent, var(--border-medium), transparent)`

Content (staggered `@keyframes fadeUp`):
- Tag: `var(--mono)` 10px copper uppercase `"Our Services"` — delay 0.2s
- Pillar row: three words side by side with separator dots
  - `"Build"` — `var(--serif)` `clamp(52px, 8vw, 100px)`, color `var(--copper)`
  - separator `"·"` — same font, `clamp(32px, 5vw, 64px)`, `var(--text-tertiary)`, padding 0 16px
  - `"Grow"` — same size, color `var(--emerald)`
  - separator `"·"`
  - `"Launch"` — same size, color `var(--cream-bright)`
  - delay 0.4s
- Sub: `var(--sans)` 15px weight 300 `var(--text-secondary)` max-width 520px centered line-height 1.75 — delay 0.6s
  - Copy: `"Three disciplines. One infrastructure. Every project follows this logic — built from the ground up, grown with intention, launched with precision."`

---

## COMPONENT 2: BuildSection
`src/components/services/BuildSection.tsx` + `BuildSection.css`

Padding: 100px 60px. Border-top: `1px solid var(--border-subtle)`. ID: `build`

**Pillar header** — flex row, gap 60px, margin-bottom 52px. Tablet: collapse to column.

Left column (width 180px, flex-shrink 0):
- Copper accent line (28px × 2px), `background: var(--copper)`
- Pillar name `"Build"` — `var(--mono)` 13px letter-spacing 0.12em uppercase `var(--text-tertiary)`
- Large faded number `"01"` — `var(--mono)` 48px `var(--border-subtle)` line-height 1

Right column:
- Heading: `"We Create the Assets."` — `var(--serif)` `clamp(28px, 3.5vw, 44px)` cream-bright
- Intro: 14px weight 300 secondary max-width 560px line-height 1.75
  - Copy: `"Everything starts with something built. Before you can grow an audience or launch a campaign, you need a foundation that works — a website that converts, visuals that communicate, and materials that open doors."`

**3 service cards** — `display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px`

Each card:
- `background: var(--bg-card)`, padding 40px 32px
- `transition: background 0.35s ease`
- Hover: `background: var(--bg-elevated)`
- Top border reveal on hover: `::before` pseudo — `height: 1px`, `background: var(--copper)`, `transform: scaleX(0)` → `scaleX(1)` on hover, `transform-origin: left`, `transition: 0.35s ease`

Card elements:
- SVG icon: 36×36px inline JSX, stroke `var(--copper)`, opacity 0.6, margin-bottom 20px
- Name: `var(--serif)` 20px cream-bright, margin-bottom 12px
- Desc: 13px weight 300 secondary line-height 1.7, margin-bottom 24px
- Capabilities list: `var(--mono)` 10px letter-spacing 0.08em uppercase `var(--text-tertiary)`, flex column gap 8px. Each with a 3px copper dot, flex row gap 8px

**Card 1 — Web Development:**
- SVG: browser window with screen
- Desc: `"Custom-designed, performance-optimised websites built to convert visitors into clients. From landing pages to full platforms — engineered properly."`
- Capabilities: Custom design & development / CMS integration / E-commerce solutions / Performance optimisation / Technical SEO foundations

**Card 2 — Graphic Design:**
- SVG: four squares grid
- Desc: `"Brand identity, social media assets, advertising creatives and visual systems that create consistency across every touchpoint."`
- Capabilities: Brand identity & logo / Social media assets / Ad creatives / Marketing collateral / Visual style guides

**Card 3 — Presentation Design:**
- SVG: monitor with slides/lines
- Desc: `"Pitch decks, investor presentations, and sales materials that make the right impression in high-stakes rooms."`
- Capabilities: Investor pitch decks / Sales presentations / Company overviews / Data visualisation / Template systems

Tablet (≤1024px): 2 columns. Mobile (≤680px): 1 column.

---

## COMPONENT 3: GrowSection
`src/components/services/GrowSection.tsx` + `GrowSection.css`

Identical structure to BuildSection but:
- Accent colour throughout: `var(--emerald)` instead of `var(--copper)`
- Pillar name: `"Grow"`, color `var(--emerald)`, number `"02"`
- Heading: `"We Drive the Results."`
- Intro: `"Once you have the foundation, the work is to grow it. Bring the right audience to the right place at the right time — with data behind every decision and full visibility at every step."`
- Top border on card hover: `background: var(--emerald)`
- Capability dots: `var(--emerald)`

**Card 1 — Digital Marketing:**
- SVG: globe with meridian lines
- Desc: `"Strategy-led digital marketing across channels — SEO, content, email, and social — designed around your business goals, not vanity metrics."`
- Capabilities: SEO strategy & execution / Content marketing / Email campaigns / Social media management / Funnel design

**Card 2 — Online Advertising:**
- SVG: chart with rising line and circle/badge
- Desc: `"Paid performance across Google, Meta, and LinkedIn. Every pound tracked, every campaign optimised — no guesswork, no wasted spend."`
- Capabilities: Google Ads (Search & Display) / Meta Ads (Facebook & Instagram) / LinkedIn campaigns / Retargeting & remarketing / A/B testing & CRO

**Card 3 — Traffic Generation:**
- SVG: target/crosshair with radiating lines
- Desc: `"Beyond paid ads — organic, referral, and partnership-driven growth strategies that build sustainable, compounding audience momentum."`
- Capabilities: Organic growth strategy / Referral programmes / Partnership development / Analytics & reporting / Conversion tracking

---

## COMPONENT 4: LaunchSection
`src/components/services/LaunchSection.tsx` + `LaunchSection.css`

Same pillar header pattern:
- Accent line: `background: rgba(232,226,214,0.35)` (cream)
- Pillar name: `"Launch"`, color `var(--cream)`, number `"03"`
- Heading: `"We Orchestrate the Full Play."`
- Intro: `"When Build and Grow work together under a single strategic brief, the result is a campaign — end-to-end, fully managed, and built to perform from day one. This is the top of what we do."`

**One full-width card** (not a grid of three):
- `background: var(--bg-card)`, `border: 1px solid var(--border-subtle)`, padding 52px
- Hover: `border-color: var(--border-accent)`
- `::before`: top 1px `linear-gradient(90deg, rgba(232,226,214,0.3), rgba(232,226,214,0.05))`
- Inner layout: `display: grid; grid-template-columns: 1fr 1fr; gap: 60px`. Tablet: single column.

**Left side:**
- Name: `var(--serif)` 28px cream-bright `"Marketing Campaigns"`
- Desc: `"End-to-end campaign delivery — strategy through to reporting. We handle creative, channels, budget allocation, launch, and continuous optimisation. One brief. Full execution. Clear results."`
- Capabilities: `display: grid; grid-template-columns: 1fr 1fr; gap: 10px 24px` — 8 items in mono 10px uppercase tertiary with 3px `rgba(232,226,214,0.25)` dots
  - Campaign strategy / Creative direction / Multi-channel management / Budget allocation / Launch coordination / Performance reporting / Ongoing optimisation / Post-campaign analysis

**Right side — Campaign Flow diagram:**
- Label: `"Campaign flow"` mono 9px letter-spacing 0.18em uppercase tertiary, margin-bottom 24px
- 5 flow steps in a flex row, `position: relative`
- Connecting line: `::before` pseudo — `position: absolute; top: 28px; left: 20px; right: 20px; height: 1px; background: linear-gradient(90deg, var(--border-medium), var(--border-subtle)); opacity: 0.3`
- Each step: flex column, align center, gap 12px, `position: relative; z-index: 1`
- Node: 40px × 40px circle, `background: var(--bg-elevated)`, `border: 1px solid var(--border-medium)`, mono 11px copper number
- On card hover: node border → `var(--border-accent)`, background → `var(--bg-card)`
- Label below: mono 8px letter-spacing 0.12em uppercase tertiary, centered, line-height 1.4
- Steps: 01 Strategy & Brief / 02 Creative & Assets / 03 Launch & Activate / 04 Optimise & Scale / 05 Report & Refine

Mobile (≤680px): flow steps become vertical column, left-aligned, connecting line hidden.

---

## COMPONENT 5: ProcessSection
`src/components/services/ProcessSection.tsx` + `ProcessSection.css`

- `background: var(--bg-surface)` — visual break from main bg
- Padding: 100px 60px. Border-top: `1px solid var(--border-subtle)`. ID: `process`
- Label: `"How We Work"` copper mono
- Title: `var(--serif)` `clamp(28px, 3.5vw, 44px)` `"Predictable. Transparent. Delivered."`
- Sub: `"A clear process means no surprises. You know exactly what happens, when it happens, and what you'll receive at every stage."` — 14px weight 300 secondary max-width 480px

**Timeline** — `display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; position: relative`

Connecting line on `.process-timeline::before`:
```css
position: absolute;
top: 28px;
left: calc(12.5% + 1px);
right: calc(12.5% + 1px);
height: 1px;
background: linear-gradient(90deg, var(--copper), var(--border-subtle));
opacity: 0.3;
```

Each step wrapped in `ScrollReveal` with staggered delay (0.1s, 0.2s, 0.3s, 0.4s):

- Node: 56px × 56px circle, `border: 1px solid var(--border-accent)`, `background: var(--bg-card)`, mono 14px copper number. Hover: `background: var(--bg-elevated)`, `border-color: var(--copper)`
- Step name: `var(--serif)` 20px cream-bright, margin-bottom 10px
- Description: 13px weight 300 secondary line-height 1.7 max-width 220px
- Tag: mono 9px uppercase tertiary, margin-top 16px, padding-top 16px, `border-top: 1px solid var(--border-subtle)`

**4 steps:**
1. **Discovery** — `"We listen first. Map the landscape, understand your goals, your audience, and your competition before touching a pixel."` — Tag: `"Week 1"`
2. **Strategy** — `"Define the approach, channels, timeline, and budget. You approve the full plan before anything is built or spent."` — Tag: `"Week 1–2"`
3. **Execution** — `"Build, launch, manage. Regular check-ins, full visibility into progress. No disappearing acts, no vague updates."` — Tag: `"Ongoing"`
4. **Results** — `"Measure, report, refine. A clear picture of what was delivered, what performed, and what comes next."` — Tag: `"End of project"`

Tablet (≤1024px): 2 columns, connecting line hidden. Mobile (≤680px): 1 column, vertical.

---

## COMPONENT 6: ServicesCTA
`src/components/services/ServicesCTA.tsx` + `ServicesCTA.css`

- Padding: 120px 60px, text-align center, border-top `1px solid var(--border-subtle)`
- Radial glow `::before` from bottom center: `rgba(192,154,107,0.05)`, `pulseGlow` animation
- Label: `"Get Started"` copper mono
- Heading: `var(--serif)` `clamp(32px, 4.5vw, 56px)` — `"Know what you need?"` cream-bright, `<em>` italic copper `"Let's scope it out."`
- Sub: `"Tell us what you're working on. We'll map out the approach, the timeline, and exactly what it will cost."` — 14px weight 300 secondary max-width 400px centered
- Two buttons: `"Get a Proposal →"` (btn-primary → `/contact`) + `"View Packages"` (btn-secondary → `/packages`)
- Mobile: buttons stack vertically, full width

---

## SCROLL REVEAL

Wrap every section's label, heading, intro, and cards in the existing `ScrollReveal` component with `threshold: 0.08`. Use staggered delays (0.1s, 0.2s, 0.3s, 0.4s) on card groups. Do not wrap hero content — it uses `@keyframes fadeUp` on page load.

---

## CRITICAL RULES

- No Tailwind. All styles in each component's `.css` file
- No animation libraries. CSS transitions + keyframes + Intersection Observer only
- Reuse existing `Navbar`, `Footer`, `ProgressBar`, `ScrollReveal`, `SectionDivider` exactly as-is
- All colours, fonts, spacing from existing `variables.css`
- SVG icons are inline JSX — no external icon libraries
- Do not modify any existing file except `App.tsx` (to add the route)
