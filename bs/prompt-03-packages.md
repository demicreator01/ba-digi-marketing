# BA Digi Marketing — Packages Page Build Prompt
## Vite + React + TypeScript

I have an existing Vite + React + TypeScript project for BA Digi Marketing. The homepage and Services page are already built. I need you to build the **Packages page** as a new route `/packages` — a fully new `PackagesPage.tsx` with all its component files. Do not touch any existing files except `App.tsx` to add the route.

---

## ROUTE SETUP

Add `/packages` to the existing React Router setup in `App.tsx`. The route renders `PackagesPage.tsx` from `src/pages/`. Scroll-to-top on route change should already be handled.

---

## PAGE ASSEMBLY (`src/pages/PackagesPage.tsx`)

```tsx
<ProgressBar />
<Navbar />
<PackagesHero />
<TierCards />
<SectionDivider />
<Configurator />
<SectionDivider />
<AlwaysIncluded />
<SectionDivider />
<PackagesFAQ />
<PackagesCTA />
<Footer />
```

---

## COMPONENT 1: PackagesHero
`src/components/packages/PackagesHero.tsx` + `PackagesHero.css`

- Min-height: 60vh, flex, align center, justify center, text-align center
- Padding: 160px 60px 100px desktop → 130px 40px 80px tablet → 110px 24px 64px mobile
- Radial gradient glow centered top: `rgba(192,154,107,0.05)` fading to transparent at 65%
- Absolute bottom: 1px line `linear-gradient(90deg, transparent, var(--border-medium), transparent)`

Content (staggered `@keyframes fadeUp`):
- Tag: `var(--mono)` 10px copper uppercase `"Pricing & Packages"` — delay 0.2s
- H1: `var(--serif)` `clamp(40px, 6vw, 80px)` — `"Transparent Pricing."` cream-bright, then `<em>` italic copper `"Structured Delivery."` — delay 0.4s
- Sub: 15px weight 300 secondary max-width 500px centered — `"Every package is scoped, priced, and delivered with full clarity. No hourly surprises. No scope creep. Just clear work at a clear price."` — delay 0.6s

---

## COMPONENT 2: TierCards
`src/components/packages/TierCards.tsx` + `TierCards.css`

Section padding 100px 60px. Border-top `1px solid var(--border-subtle)`. ID: `tiers`

Header wrapped in ScrollReveal:
- Label: `"Choose Your Tier"`
- Title: `"Four tiers. One standard."`
- Sub: `"Every tier delivers the same quality of thinking and execution — the difference is scope, depth, and scale."`

**Grid:** `display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px`
Tablet (≤1024px): 2 columns. Mobile (≤680px): 1 column.

Card base styles:
- `background: var(--bg-card)`, padding 44px 32px, `transition: background 0.35s`
- Hover: `background: var(--bg-elevated)`
- `display: flex; flex-direction: column`

`.featured` variant:
- `border: 1px solid var(--border-accent)`, `background: var(--bg-elevated)`
- `::before`: top 2px gradient `linear-gradient(90deg, var(--copper), var(--copper-light))`

Card elements in order:
1. Optional `.tier-badge` — absolute top-right, mono 8px copper, `border: 1px solid var(--border-accent)`, padding 3px 10px
2. `.tier-from` — mono 9px tertiary uppercase, margin-bottom 10px
3. `.tier-price` — `var(--serif)` 38px `var(--copper-light)` line-height 1
4. `.tier-name` — `var(--serif)` 20px cream-bright
5. `.tier-target` — mono 9px `var(--emerald)` uppercase, margin-bottom 20px
6. `.tier-desc` — 13px weight 300 secondary line-height 1.7, padding-bottom 24px, `border-bottom: 1px solid var(--border-subtle)`
7. `.tier-includes` — list, flex column gap 10px, `flex: 1`. Each `li`: 12px weight 300 secondary, flex gap 10px, `::before` 4px copper dot margin-top 5px
8. `.tier-cta` — mono 10px copper, margin-top 28px, inline-flex gap 6px, `transition: color 0.3s, gap 0.3s`. Hover: copper-light, gap 10px. Links to `/contact?package=TierName`

**Four tiers:**

**Starter** — from `"Starting from"`, price `"£3,000"`, target `"New brands & small businesses"`, desc `"A focused digital foundation. One core service, delivered properly. The right place to start when you need to establish your presence without overextending."`, includes:
- One core service (web, design, or marketing)
- Strategy session & brief alignment
- Up to 2 revision rounds
- Delivery within 3–4 weeks
- Post-delivery support (2 weeks)
- Full asset handover

**Growth** — from `"Starting from"`, price `"£5,000"`, target `"Businesses ready to scale"`, desc `"Two integrated services working together. Website plus marketing, or design plus advertising — combined into a single coordinated delivery."`, includes:
- Two combined services
- Full strategy & planning phase
- CMS integration included
- Up to 3 revision rounds
- Delivery within 4–6 weeks
- Post-delivery support (4 weeks)

**Premium** — `featured: true`, badge `"Most Popular"`, from `"Starting from"`, price `"£10,000"`, target `"Established businesses"`, desc `"Full-stack digital transformation. Custom platform, advanced SEO, initial marketing campaign — everything working as one system from day one."`, includes:
- Full web platform (custom design + dev)
- Advanced SEO foundations
- Initial marketing campaign included
- Brand identity assets
- Unlimited revisions
- Delivery within 6–10 weeks
- 90-day post-delivery support

**Enterprise** — from `"Custom retainer"`, price `"£20,000+"`, target `"Large-scale & ongoing projects"`, desc `"Dedicated team, ongoing management, multi-channel execution. Built for organisations that need continuous high-performance digital output."`, includes:
- Dedicated account team
- Full multi-channel marketing
- Monthly strategy & reporting
- Priority turnaround times
- Bespoke scope & deliverables
- Ongoing optimisation
- Quarterly business reviews

---

## COMPONENT 3: Configurator
`src/components/packages/Configurator.tsx` + `Configurator.css`

All quiz state lives in `useState` inside `Configurator.tsx`. No external state management.

Section: `background: var(--bg-surface)`, padding 100px 60px, border-top `1px solid var(--border-subtle)`. Subtle radial glow `::before` — `@keyframes pulseGlow` (opacity 0.03 → 0.07, 6s loop). ID: `configurator`

Header:
- Label: `"Not Sure Which Tier?"`
- Title: `"Let us recommend the right package."`
- Sub: `"Answer five quick questions. We'll map your answers to the tier that fits your goals, budget, and timeline — and tell you exactly why."`

Max-width wrapper: 720px, centered.

**STATE SHAPE:**
```tsx
const [currentStep, setCurrentStep] = useState(1);
const [answers, setAnswers] = useState({
  q1: null as number | null,
  q2: null as number | null,
  q3: null as number | null,
  q4: null as number | null,
  q4Budget: null as string | null,
  q5: 0
});
const [showResult, setShowResult] = useState(false);
const [result, setResult] = useState<ResultData | null>(null);
```

**PROGRESS TRACK:**
Flex row of 5 dots connected by 4 lines. Each dot: 28px circle, border `1px solid var(--border-medium)`, mono 9px, `transition: all 0.4s ease`.

Dot states:
- Default: `background: var(--bg-card)`, color tertiary
- `.active`: `border-color: var(--copper)`, `background: var(--copper-surface)`, color copper
- `.done`: `border-color: var(--copper)`, `background: var(--copper)`, color `var(--bg)`

Lines: `flex: 1`, height 1px, `background: var(--border-subtle)`. `.done`: `background: var(--copper)`, opacity 0.4.

**QUIZ PANEL:**
`background: var(--bg-card)`, `border: 1px solid var(--border-subtle)`, padding 52px (36px tablet, 28px 24px mobile). Min-height 320px.

Each step renders conditionally on `currentStep`. Structure per step:
- Step counter: mono 9px tertiary uppercase `"Question N of 5"`
- Question: `var(--serif)` `clamp(20px, 3vw, 28px)` cream-bright
- Hint: 12px weight 300 tertiary italic, margin-bottom 32px
- Options
- Nav bar: flex space-between, padding-top 28px, `border-top: 1px solid var(--border-subtle)`

**SINGLE SELECT OPTION** (Steps 1–4):
```css
background: var(--bg-elevated);
border: 1px solid var(--border-subtle);
padding: 16px 20px;
display: flex; align-items: center; gap: 16px;
font-size: 14px; font-weight: 300; color: var(--text-secondary);
transition: all 0.25s;
width: 100%; text-align: left;
```
Hover: `border-color: var(--border-accent)`, color cream, `background: rgba(192,154,107,0.04)`
Selected: `border-color: var(--copper)`, `background: var(--copper-surface)`, color cream-bright

Radio indicator: 18px circle. Selected: copper filled with 6px white dot inside.

**MULTI SELECT OPTION** (Step 5):
Grid `1fr 1fr`, gap 8px. Mobile: 1 column. Same hover/selected styles. Checkbox indicator: 16px square. Selected: copper filled with `✓` in `var(--bg)`.

**NAV BUTTONS:**
- Back: mono 10px tertiary, no bg/border. `disabled` → `opacity: 0; pointer-events: none`
- Next: mono 10px, copper filled, padding 12px 28px. `disabled` → opacity 0.3, not-allowed
- Step 5 Next text: `"See my recommendation →"` — always enabled (Q5 is optional)

**THE 5 QUESTIONS:**

**Q1** — `"What do you primarily need?"` hint: `"Pick the closest match — you can add more detail later."`
| Option | Score |
|--------|-------|
| A website or digital presence | 1 |
| Marketing & advertising | 2 |
| Design & creative assets | 1 |
| A full campaign — everything working together | 4 |
| Not sure yet — I need guidance | 2 |

**Q2** — `"What stage is your business at?"` hint: `"This helps us understand the right level of investment."`
| Option | Score |
|--------|-------|
| Just starting out — building from scratch | 1 |
| Established — need to grow and improve | 2 |
| Scaling fast — need infrastructure to match | 3 |
| Large / enterprise — complex requirements | 4 |

**Q3** — `"When do you want to start?"` hint: `"Urgency affects which package makes most sense."`
| Option | Score |
|--------|-------|
| This month — as soon as possible | 1 |
| Within 1–3 months | 2 |
| Within 3–6 months | 3 |
| Flexible — when the time is right | 2 |

**Q4** — `"What's your budget range?"` hint: `"This is the strongest signal — we'll always respect it."`
| Option | Score | Budget Key |
|--------|-------|------------|
| Under £3,000 | 1 | `under3k` |
| £3,000–£5,000 | 2 | `3to5k` |
| £5,000–£10,000 | 3 | `5to10k` |
| £10,000–£20,000 | 4 | `10to20k` |
| £20,000+ | 5 | `over20k` |

**Q5** — `"Which services do you need?"` hint: `"Select all that apply — your selection influences the recommendation."`
Multi-select. **Cap total Q5 score at maximum 3 regardless of selections.**
| Option | Score |
|--------|-------|
| Website development | 1 |
| Digital marketing | 1 |
| Online advertising | 1 |
| Traffic generation | 1 |
| Marketing campaigns | 2 |
| Graphic design | 1 |
| Presentation design | 1 |

**SCORING LOGIC:**
```tsx
function calculateResult(answers) {
  const total = (answers.q1 ?? 0) + (answers.q2 ?? 0) +
                (answers.q3 ?? 0) + (answers.q4 ?? 0) + answers.q5;
  const budget = answers.q4Budget;

  // Budget ceiling rule — budget is the hard anchor
  if (budget === 'under3k') return 'Starter';
  if (budget === '3to5k') return total >= 13 ? 'Growth' : 'Starter';
  if (budget === '5to10k') return total >= 13 ? 'Premium' : 'Growth';
  if (budget === '10to20k') return total >= 17 ? 'Enterprise' : 'Premium';
  if (budget === 'over20k') return 'Enterprise';

  // Fallback if Q4 somehow null
  if (total <= 8) return 'Starter';
  if (total <= 12) return 'Growth';
  if (total <= 16) return 'Premium';
  return 'Enterprise';
}
```

**CONFIDENCE MESSAGES:**
```tsx
const confidenceMessages = {
  Starter: [
    "A focused start is the smartest move. You need a solid foundation before scaling — this package gives you exactly that without overextending.",
    "Your answers point to a clear, single-service need. Getting this right first creates the platform everything else is built on."
  ],
  Growth: [
    "You're ready to combine services into a single coordinated effort. Two disciplines working together deliver more than twice the result of one.",
    "Your business stage and goals suggest you need more than the basics — but a focused two-service approach keeps it efficient and measurable."
  ],
  Premium: [
    "You have the runway for a full-stack approach. Your answers suggest you're ready for everything to work as one system from day one.",
    "This is the tier where businesses make the biggest leap. Full platform plus marketing means you're not building in stages — you're launching properly."
  ],
  Enterprise: [
    "You're operating at a scale that requires a dedicated team and continuous execution. The Enterprise tier is built for exactly this level of ambition.",
    "Your requirements go beyond a one-time project. Ongoing management with a dedicated team is the right infrastructure for where you're headed."
  ]
};
// Select: confidenceMessages[tier][total % 2]
```

**RESULT PANEL:**
Shown when `showResult === true`. Replaces quiz panel and progress track.
Animation: `@keyframes resultReveal` — `opacity 0, translateY(32px), scale(0.98)` → `opacity 1, translateY(0), scale(1)`, 0.6s ease.

Panel: `background: var(--bg-card)`, `border: 1px solid var(--border-accent)`, padding 52px.
`::before`: top 2px `linear-gradient(90deg, var(--copper), var(--copper-light), transparent)`.

Elements:
1. Tag: mono 9px copper `"Your Recommended Package"`
2. Tier name: `var(--serif)` `clamp(28px, 4vw, 44px)` cream-bright
3. Price: `var(--serif)` 20px copper
4. Reason block: 14px weight 300 secondary italic, line-height 1.75, max-width 520px, padding 20px, `background: var(--bg-elevated)`, `border-left: 2px solid var(--copper)`
5. Includes label: mono 9px tertiary uppercase `"What's included"`, margin-bottom 16px
6. Includes list: `grid 1fr 1fr`, gap 10px (mobile: 1 column). Each li: 13px weight 300 secondary, flex gap 10px, 4px copper dot
7. Actions: `"Get a Proposal for This Package →"` btn-primary → `/contact?package=TierName` + `"Start again"` mono 10px tertiary no bg/border

`restartQuiz()` resets all state to initial, returns to step 1.

---

## COMPONENT 4: AlwaysIncluded
`src/components/packages/AlwaysIncluded.tsx` + `AlwaysIncluded.css`

Padding 100px 60px. Border-top `1px solid var(--border-subtle)`.
Label: `"Every Package"`
Title: `"What's always included,"` cream-bright + `<em>` italic copper `"regardless of tier."`

Grid: `repeat(4, 1fr)` gap 2px. Tablet: 2 columns. Mobile: 1 column.

4 cards (`background: var(--bg-card)`, padding 36px 28px, hover `var(--bg-elevated)`):
Each: inline SVG icon 36×36 stroke `var(--copper)` opacity 0.5, name `var(--serif)` 17px cream-bright, desc 12px weight 300 secondary line-height 1.7.

1. **Dedicated point of contact** — SVG: person silhouette — `"One person responsible for your project. No account managers passing you around."`
2. **Clear project timeline** — SVG: calendar grid — `"A written timeline agreed before work starts. You know exactly when things land."`
3. **Full documentation** — SVG: document with lines — `"Everything handed over properly. Assets, credentials, guides — all yours at the end."`
4. **Post-delivery support** — SVG: star with rays — `"We don't disappear after delivery. Support period is built into every package."`

---

## COMPONENT 5: PackagesFAQ
`src/components/packages/PackagesFAQ.tsx` + `PackagesFAQ.css`

`background: var(--bg-surface)`, padding 100px 60px, border-top `1px solid var(--border-subtle)`.
Label: `"Common Questions"`
Title: `"Everything you need to know."`

FAQ list: max-width 720px, margin-top 48px. Use `useState` for open/closed — single `openIndex: number | null` state.

Each FAQ item:
- `border-bottom: 1px solid var(--border-subtle)`
- Question button: full width, flex space-between, padding 24px 0, `var(--sans)` 15px weight 400 cream, hover copper-light
- Icon: 20px circle, `border: 1px solid var(--border-medium)`, copper `+`. Open: `transform: rotate(45deg)`, `border-color: var(--copper)`
- Answer: `max-height: 0` → `max-height: 300px` on open, `transition: max-height 0.4s ease`. Content: 14px weight 300 secondary line-height 1.75

**6 FAQ items:**
1. `"Can I customise what's in a package?"` — `"Yes — every package is a starting point, not a rigid box. If you need something slightly different to what's listed, we scope it out during the proposal stage and adjust accordingly. The price reflects the adjusted scope."`
2. `"What if my project goes beyond the package scope?"` — `"We agree scope upfront so this rarely happens. If additional requirements emerge mid-project, we discuss them openly — nothing gets added to your bill without your explicit approval first."`
3. `"How long does a typical project take?"` — `"Starter packages typically deliver in 3–4 weeks. Growth in 4–6 weeks. Premium in 6–10 weeks. Enterprise timelines are agreed during scoping. Timelines start from strategy sign-off, not from the day you enquire."`
4. `"What are your payment terms?"` — `"We work on a 50% deposit to begin, 50% on delivery model for project work. Enterprise retainers are invoiced monthly in advance. We accept bank transfer and card payments. Payment links are issued on proposal acceptance."`
5. `"Can I add services after a project is delivered?"` — `"Absolutely. Many clients start with a Starter or Growth package and expand as they see results. Returning clients get priority scheduling and a 10% loyalty discount on the next project."`
6. `"Do you work with businesses outside the UK?"` — `"Yes — we work with clients globally. Pricing is in GBP but we can discuss alternative currencies. All communication and delivery happens remotely, so location is never a barrier."`

---

## COMPONENT 6: PackagesCTA
`src/components/packages/PackagesCTA.tsx` + `PackagesCTA.css`

Padding 130px 60px, text-align center, border-top `1px solid var(--border-subtle)`. Radial glow `::before` from bottom center, `pulseGlow` animation.

Label: `"Ready?"`
Heading: `var(--serif)` `clamp(32px, 4.5vw, 58px)` — `"Pick a package or"` cream-bright, `<em>` italic copper `"get a custom proposal."`
Sub: `"Not sure where to start? Tell us about your project and we'll recommend the right approach — no commitment required."`
Buttons: `"Get a Proposal →"` (btn-primary → `/contact`) + `"Book a Call"` (btn-secondary → `/contact`)
Mobile: stack, full width.

---

## CRITICAL RULES

- No Tailwind. All styles in each component's `.css` file
- No animation libraries. CSS transitions + keyframes + Intersection Observer only
- All quiz logic in `Configurator.tsx` using React `useState` only — no Redux, no Context
- Budget ceiling rule must be implemented exactly as specified — budget is the hard anchor
- Q5 multi-select score must be capped at 3 regardless of selections
- Result CTA must pass `?package=TierName` as URL query parameter to `/contact`
- Reuse existing `Navbar`, `Footer`, `ProgressBar`, `ScrollReveal`, `SectionDivider` exactly as-is
- All colours, fonts, spacing from existing `variables.css`
- Only modify `App.tsx` to add the `/packages` route
- SVG icons are inline JSX — no icon libraries
