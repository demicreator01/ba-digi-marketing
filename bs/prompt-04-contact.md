# BA Digi Marketing — Contact Page Build Prompt
## Vite + React + TypeScript

I have an existing Vite + React + TypeScript project for BA Digi Marketing. The homepage, Services, and Packages pages are already built. I need you to build the **Contact page** as a new route `/contact` — a fully new `ContactPage.tsx` with all its component files. Do not touch any existing files except `App.tsx` to add the route.

---

## ROUTE SETUP

Add `/contact` to the existing React Router setup in `App.tsx`. The route renders `ContactPage.tsx` from `src/pages/`. Scroll-to-top on route change should already be handled.

---

## PAGE ASSEMBLY (`src/pages/ContactPage.tsx`)

```tsx
<ProgressBar />
<Navbar />
<ContactHero />
<ContactMain />
<ClosingNote />
<Footer />
```

---

## CRITICAL CONSTANT — one variable, top of ContactForm.tsx

```tsx
// ── FORMSPREE ENDPOINT
// To switch accounts: replace this URL with the new Formspree endpoint
// Everything else works automatically
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjgakazd';
```

This is the only thing that needs to change when switching to the business Formspree account. It must be a standalone constant at the top of the file, clearly commented.

---

## COMPONENT 1: ContactHero
`src/components/contact/ContactHero.tsx` + `ContactHero.css`

- Min-height: 52vh, flex, align center, justify center, text-align center
- Padding: 160px 60px 80px desktop → 130px 40px 70px tablet → 110px 24px 60px mobile
- Radial gradient glow `::before` centered top: `rgba(192,154,107,0.06)` fading to transparent at 65%
- Absolute bottom: 1px line `linear-gradient(90deg, transparent, var(--border-medium), transparent)`

Content (staggered `@keyframes fadeUp`):
- Tag: `var(--mono)` 10px copper uppercase `"Get in Touch"` — delay 0.2s
- H1: `var(--serif)` `clamp(38px, 5.5vw, 72px)` line-height 1.05 — `"Let's Talk About"` cream-bright, `<em>` italic copper `"Your Project."` — delay 0.4s
- Sub: 15px weight 300 secondary max-width 480px centered line-height 1.75 — `"Whether you're ready to start or just exploring — we're here. Tell us what you're working on and we'll tell you exactly how we'd approach it."` — delay 0.6s

---

## COMPONENT 2: ContactMain
`src/components/contact/ContactMain.tsx` + `ContactMain.css`

This component renders the two-column layout. It reads the `?package=` query parameter using `useSearchParams` from `react-router-dom` and passes it down as a prop to `ContactForm`.

```tsx
import { useSearchParams } from 'react-router-dom';
import ContactLeft from './ContactLeft';
import ContactForm from './ContactForm';

export default function ContactMain() {
  const [searchParams] = useSearchParams();
  const packageParam = searchParams.get('package');

  return (
    <section className="contact-section">
      <div className="contact-grid">
        <ContactLeft />
        <ContactForm packageParam={packageParam} />
      </div>
    </section>
  );
}
```

Section padding: 100px 60px desktop → 80px 40px tablet → 64px 24px mobile.

Grid:
```css
display: grid;
grid-template-columns: 1fr 1fr;
gap: 80px;
align-items: start;
```
Tablet (≤1024px): single column, gap 60px.

---

## COMPONENT 3: ContactLeft
`src/components/contact/ContactLeft.tsx` + `ContactLeft.css`

Wrapped in `ScrollReveal`.

**Heading:**
`var(--serif)` `clamp(24px, 3vw, 36px)` cream-bright line-height 1.1 — `"Prefer to talk"` / `"directly?"`

**Sub:**
14px weight 300 secondary line-height 1.75 max-width 380px margin-bottom 44px —
`"No forms required. Reach us on WhatsApp, email, or phone — whichever feels right for you."`

---

### WhatsApp Button — most prominent element

```
href: https://wa.me/447393907350
target: _blank
rel: noopener noreferrer
background: #25D366
color: #fff
padding: 18px 28px
font-family: var(--sans), 15px, weight 500
display: flex; align-items: center; gap: 14px
width: fit-content
transition: background 0.3s, box-shadow 0.3s
hover: background #20bd5a + box-shadow 0 0 28px rgba(37,211,102,0.25)
margin-bottom: 28px
```

WhatsApp SVG icon — 22×22px, `fill="currentColor"`, inline JSX. Use the full WhatsApp logo path:
```tsx
<svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
</svg>
```

---

### Contact Items List

Flex column, no gap, border separators. Each item wraps in `<a>` if it has an href, `<div>` if not.

Each item styles:
```css
display: flex;
align-items: center;
gap: 16px;
padding: 18px 0;
border-bottom: 1px solid var(--border-subtle);
transition: all 0.3s;
```
First item also: `border-top: 1px solid var(--border-subtle)`
Hover: icon border → `var(--border-accent)`, value color → `var(--copper-light)`

Icon container: 36px circle, `background: var(--bg-elevated)`, `border: 1px solid var(--border-subtle)`, `border-radius: 50%`, flex center. SVG inside: 14×14px, `stroke: var(--copper)`, `stroke-width: 1.5`, `fill: none`.

Label: mono 9px tertiary uppercase, margin-bottom 3px.
Value: 14px weight 400 cream.

**4 contact items:**

1. **Email** — `href="mailto:Danielactor94b@gmail.com"` — SVG: envelope (`<rect x="2" y="4" width="20" height="16" rx="2"/>` + `<path d="M2 7l10 7 10-7"/>`) — label `"Email"` — value `"Danielactor94b@gmail.com"`

2. **Phone** — `href="tel:+447393907350"` — SVG: phone handset (`<path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>`) — label `"Phone"` — value `"+44 7393 907350"`

3. **Response time** — no href (`<div>`) — SVG: clock (`<circle cx="12" cy="12" r="10"/>` + `<polyline points="12 6 12 12 16 14"/>`) — label `"Response time"` — value `"Within 24 hours"`

4. **Based in** — no href (`<div>`) — SVG: location pin (`<path d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z"/>` + `<circle cx="12" cy="10" r="3"/>`) — label `"Based in"` — value `"United Kingdom"`

---

### Availability Panel

Margin-top 48px:
```css
background: var(--bg-card);
border: 1px solid var(--border-subtle);
border-left: 2px solid var(--copper);
padding: 24px 28px;
```

- Label: mono 9px copper uppercase letter-spacing 0.15em — `"Current availability"`
- Text: 13px weight 300 secondary line-height 1.7 — `"We're currently taking on new projects. Starter and Growth packages can begin within the week."`
- Status row: flex, align center, gap 8px, margin-top 12px — mono 10px letter-spacing 0.1em `var(--emerald)` — `"Accepting new clients"`
- Status dot: 7px circle, `background: var(--emerald)`, `@keyframes pulseGlow` 2s infinite

```css
@keyframes pulseGlow {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
}
```

Mobile (≤680px): WhatsApp button full width, `justify-content: center`.

---

## COMPONENT 4: ContactForm
`src/components/contact/ContactForm.tsx` + `ContactForm.css`

**Props:** `{ packageParam: string | null }`

Wrapped in `ScrollReveal` with delay class `reveal-d1`.

---

### State

```tsx
const [formData, setFormData] = useState({
  name: '',
  email: '',
  company: '',
  service: '',
  package: packageParam || '',
  budget: '',
  message: ''
});
const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
const [errorMessage, setErrorMessage] = useState('');
```

Sync `packageParam` into form state when it changes:
```tsx
useEffect(() => {
  if (packageParam) {
    setFormData(prev => ({ ...prev, package: packageParam }));
  }
}, [packageParam]);
```

---

### Package Context Tag

Rendered only when `packageParam` is not null. Sits above the form.

```css
display: flex;
align-items: center;
gap: 10px;
background: var(--copper-surface);
border: 1px solid var(--border-accent);
padding: 12px 16px;
margin-bottom: 28px;
```

- Small document SVG icon: 14×14px stroke copper (`<rect x="1" y="1" width="12" height="12" rx="1"/>` + `<path d="M4 7h6M4 4.5h6M4 9.5h4"/>`)
- Label: mono 9px tertiary — `"Enquiring about:"`
- Value: mono 11px copper — `{packageParam} Package`

---

### Form Field Base Styles

All inputs, selects, and textarea:
```css
background: var(--bg-elevated);
border: 1px solid var(--border-subtle);
color: var(--cream);
font-family: var(--sans);
font-size: 14px;
font-weight: 300;
padding: 14px 16px;
transition: border-color 0.3s, background 0.3s;
outline: none;
width: 100%;
appearance: none;
-webkit-appearance: none;
```
Focus: `border-color: var(--copper)`, `background: rgba(192,154,107,0.04)`
Placeholder: `color: var(--text-tertiary)`

Select dropdown arrow — custom SVG via background-image:
```css
background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23c09a6b' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
background-repeat: no-repeat;
background-position: right 16px center;
padding-right: 40px;
cursor: pointer;
```

Form label: mono 9px tertiary uppercase letter-spacing 0.15em, margin-bottom 8px. Each field wrapped in `.form-group` with `display: flex; flex-direction: column; gap: 8px`.

---

### Field Layout

**Row 1** — two columns (`grid-template-columns: 1fr 1fr; gap: 16px`). Mobile: single column.
- Name (required): label `"Your name *"`, placeholder `"John Smith"`
- Email (required): label `"Email address *"`, placeholder `"john@company.com"`

**Row 2** — full width:
- Company: label `"Company / business name"`, placeholder `"Your company (optional)"`

**Row 3** — two columns. Mobile: single column:
- Service dropdown (required): label `"What do you need? *"`
  - Options: `Select a service` (disabled, default) / `Website Development` / `Digital Marketing` / `Online Advertising` / `Traffic Generation` / `Marketing Campaign` / `Graphic Design` / `Presentation Design` / `Full Package (multiple services)` / `Not sure — need guidance`
- Package dropdown: label `"Package interest"`
  - Options: `Select a package` (disabled, default) / `Starter — from £3,000` / `Growth — from £5,000` / `Premium — from £10,000` / `Enterprise — from £20,000` / `Not sure yet`
  - **Value of selected option must match `packageParam` prop when pre-selecting.** The option values are: `Starter`, `Growth`, `Premium`, `Enterprise`, `Not sure`

**Row 4** — full width:
- Budget dropdown: label `"Budget range"`
  - Options: `Select your budget` (disabled, default) / `Under £3,000` / `£3,000 – £5,000` / `£5,000 – £10,000` / `£10,000 – £20,000` / `£20,000+` / `To be discussed`

**Row 5** — full width:
- Message textarea (required): label `"Tell us about your project *"`, `min-height: 120px`, `resize: vertical`, `line-height: 1.6`, placeholder `"What are you working on? What's the goal? Any specific requirements or timeline?"`

---

### Submit Button

```css
font-family: var(--mono);
font-size: 11px;
letter-spacing: 0.12em;
text-transform: uppercase;
background: var(--copper);
color: var(--bg);
padding: 18px 36px;
width: 100%;
margin-top: 8px;
display: flex;
align-items: center;
justify-content: center;
gap: 10px;
border: none;
cursor: pointer;
transition: background 0.35s, box-shadow 0.35s;
```
Hover: `background: var(--copper-light)`, `box-shadow: 0 0 28px rgba(192,154,107,0.3)`
Disabled: `opacity: 0.5`, `cursor: not-allowed`

Button text:
- `status === 'idle'` or `status === 'error'`: `"Send Message →"`
- `status === 'loading'`: `"Sending..."`
- `disabled` when `status === 'loading'`

**Disclaimer** below button: mono 9px tertiary centered — `"No commitment. We'll respond within 24 hours with a clear next step."`

---

### Error Message

Shown when `status === 'error'`. Rendered below the disclaimer.

```css
background: rgba(192,57,43,0.06);
border: 1px solid rgba(192,57,43,0.2);
padding: 14px 16px;
font-size: 13px;
font-weight: 300;
color: rgba(232,226,214,0.7);
line-height: 1.6;
margin-top: 8px;
```

Text from `errorMessage` state.

---

### Submit Handler

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // Validation
  if (!formData.name || !formData.email || !formData.service || !formData.message) {
    setStatus('error');
    setErrorMessage('Please fill in all required fields before sending.');
    return;
  }

  setStatus('loading');
  setErrorMessage('');

  try {
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));

    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      setStatus('success');
    } else {
      throw new Error('Failed');
    }
  } catch {
    setStatus('error');
    setErrorMessage(
      'Something went wrong. Please try again or reach us directly on WhatsApp or email.'
    );
  }
};
```

---

### Success State

Shown when `status === 'success'`. Replaces the entire form — render conditionally:
```tsx
{status === 'success' ? <FormSuccess /> : <form onSubmit={handleSubmit}>...</form>}
```

Also hide the package context tag when success.

```css
background: var(--bg-card);
border: 1px solid var(--border-accent);
padding: 48px 40px;
text-align: center;
animation: successReveal 0.6s ease both;
position: relative;
```

`::before`: top 2px `linear-gradient(90deg, var(--copper), var(--copper-light), transparent)`

```css
@keyframes successReveal {
  from { opacity: 0; transform: translateY(20px) scale(0.98); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
```

Elements:
- Icon: 48px circle `border: 1px solid var(--border-accent)`, centered, margin-bottom 20px. Checkmark SVG: `stroke: var(--copper)`, stroke-width 1.5, `<polyline points="4 10 8 14 16 6"/>`
- Title: `var(--serif)` 28px cream-bright — `"Message sent."`
- Sub: 14px weight 300 secondary max-width 360px centered margin-bottom 28px — `"We've received your enquiry and will respond within 24 hours with a clear next step. Check your inbox."`
- Note: mono 9px tertiary uppercase — `"Or message us directly on WhatsApp for a faster response"`

---

## COMPONENT 5: ClosingNote
`src/components/contact/ClosingNote.tsx` + `ClosingNote.css`

```css
padding: 60px;
border-top: 1px solid var(--border-subtle);
background: var(--bg-surface);
text-align: center;
```

Single paragraph — mono 11px letter-spacing 0.1em tertiary line-height 1.8:

```
Prefer not to fill in a form? That's fine.
[WhatsApp] · [Email] · [Phone] — no forms required.
```

Links:
- WhatsApp: `href="https://wa.me/447393907350"` target `_blank` rel `noopener noreferrer` — text `"Message us on WhatsApp"`
- Email: `href="mailto:Danielactor94b@gmail.com"` — text `"Send us an email"`
- Phone: `href="tel:+447393907350"` — text `"Call us directly"`

Link styles: `color: var(--copper)`, hover `var(--copper-light)`, `transition: color 0.3s`

Separators between links: `&nbsp;·&nbsp;` in tertiary color.

Mobile (≤680px): padding 40px 24px.

---

## RESPONSIVE BREAKPOINTS

### Tablet (≤1024px)
- Navbar: 20px 40px
- Hero: 130px 40px 70px
- Contact section: 80px 40px
- Contact grid: single column, gap 60px
- Closing note: 48px 40px
- Footer: 24px 40px

### Mobile (≤680px)
- Navbar: hamburger menu
- Hero: 110px 24px 60px
- Contact section: 64px 24px
- Form rows: single column
- WhatsApp button: full width, justify-content center
- Closing note: 40px 24px
- Footer: column, centered

### Small mobile (≤400px)
- Contact section: 48px 16px

---

## CRITICAL RULES

- No Tailwind. All styles in each component's `.css` file
- No animation libraries. CSS transitions + keyframes only
- `useSearchParams` from `react-router-dom` for reading `?package=` — NOT `window.location.search`
- `FORMSPREE_ENDPOINT` must be a single clearly commented constant at the top of `ContactForm.tsx` — the only line that changes when switching Formspree accounts
- Form submission uses `fetch` with `FormData` and `Accept: application/json` header — AJAX, no page redirect, no Formspree branding
- Success state replaces the form in place — no page navigation on submit
- Package dropdown must be pre-selected when `packageParam` prop is not null
- Package context tag only renders when `packageParam` is not null
- Reuse existing `Navbar`, `Footer`, `ProgressBar`, `ScrollReveal` exactly as-is
- All colours, fonts, spacing from existing `variables.css`
- SVG icons are inline JSX — no icon libraries
- Only modify `App.tsx` to add the `/contact` route
