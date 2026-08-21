# Nivesh — Design System & UI Specification

**Stack:** React + Tailwind CSS + react-icons + Google Fonts
**Design goal:** Feel like a real fintech product a first-time investor would trust with their money — calm, precise, quietly confident. Not a hackathon form. Not a generic SaaS template.

---

## 0. The Idea Behind the Design

Nivesh's whole product is about turning financial *anxiety* into *steadiness* — a SIP is, by definition, a rhythm: the same small amount, every month, regardless of noise. That rhythm is the design's throughline.

**Signature element:** A **steady pulse line** — a thin, calm heartbeat-style line motif (flat, then one gentle even wave, repeating) used as a recurring graphic device: in the logo mark, as section dividers, and echoed in how the results chart itself is drawn. A panicked investor's mental image is a jagged, spiking line; Nivesh's visual language is the opposite — even, deliberate, unhurried. This is the one place the design takes a real risk; everything else stays quiet and disciplined around it.

This also gives you a natural answer if a judge asks "why does it look like that?" — the pulse *is* the metaphor for financial confidence.

---

## 1. Design Tokens

### 1.1 Color Palette

Avoid default AI-cliché palettes (cream+terracotta, black+neon, newspaper hairlines). Instead: a deep indigo "trust" register paired with a warm marigold accent — grounded in Indian visual culture (marigold = new beginnings, optimism) without being literal or kitschy.

| Token | Hex | Use |
|---|---|---|
| `ink-900` | `#12162C` | Primary text, hero/nav background, high-contrast surfaces |
| `ink-700` | `#2A2F4C` | Secondary dark surfaces, card headers on dark bg |
| `paper-50` | `#F7F5F0` | Main app background (warm, soft neutral — not stark white) |
| `paper-100` | `#EFEBE2` | Card backgrounds on paper, subtle section breaks |
| `marigold-500` | `#E8A33D` | Primary accent — CTAs, active states, highlights |
| `marigold-600` | `#CE8A26` | Hover/pressed state for accent elements |
| `banyan-600` | `#2F6F5E` | Positive/growth data (best-case line, upside states) |
| `kumkum-500` | `#C1503F` | Downside/risk data — muted brick, never alarm-red |
| `slate-500` | `#6B7280` | Secondary text, captions, placeholder text |
| `slate-200` | `#E2E1DC` | Borders, dividers, input outlines |

**Rule:** no pure black (`#000`) and no pure white (`#FFF`) anywhere — every surface and every text color comes from this table. This alone prevents the "default template" look.

### 1.2 Typography

Two-face system + one utility face, none of them the overused Fraunces/Playfair/Inter default stack.

| Role | Font (Google Fonts) | Weight(s) | Used for |
|---|---|---|---|
| Display | **Bricolage Grotesque** | 600 / 800 | Headlines, the hero line, big result numbers |
| Body | **Plus Jakarta Sans** | 400 / 500 / 600 | All UI text, form labels, buttons, narrative text |
| Data/Mono | **IBM Plex Mono** | 400 / 500 | Currency figures, chart axis labels, the ₹ amounts — gives numbers a "ticker" precision that plain sans-serif numerals lack |

**Import (add to `index.html` or via `@import` in your global CSS):**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;800&family=Plus+Jakarta+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
```

**Tailwind config addition:**
```js
// tailwind.config.js
theme: {
  extend: {
    fontFamily: {
      display: ['"Bricolage Grotesque"', 'sans-serif'],
      body: ['"Plus Jakarta Sans"', 'sans-serif'],
      mono: ['"IBM Plex Mono"', 'monospace'],
    },
    colors: {
      ink: { 900: '#12162C', 700: '#2A2F4C' },
      paper: { 50: '#F7F5F0', 100: '#EFEBE2' },
      marigold: { 500: '#E8A33D', 600: '#CE8A26' },
      banyan: { 600: '#2F6F5E' },
      kumkum: { 500: '#C1503F' },
      slate: { 200: '#E2E1DC', 500: '#6B7280' },
    },
  },
}
```

**Type scale (mobile → desktop, Tailwind classes):**
- Hero headline: `text-4xl md:text-6xl font-display font-extrabold` (weight 800)
- Section heading: `text-2xl md:text-3xl font-display font-semibold` (weight 600)
- Body: `text-base font-body` (weight 400)
- Labels/buttons: `text-sm font-body font-semibold uppercase tracking-wide`
- Big result number: `text-5xl md:text-6xl font-mono font-medium`

### 1.3 Spacing, Radius, Shadow

- **Spacing scale:** stick to Tailwind defaults (4px base) — don't invent a custom scale, it's not where the distinctiveness should live.
- **Radius:** `rounded-2xl` (16px) for cards, `rounded-full` for buttons and the pulse-line badge. Avoid sharp corners (feels cold/native) and avoid overly round `rounded-3xl` everywhere (feels like a toy app).
- **Shadow:** one soft, warm shadow only — `shadow-[0_8px_30px_rgba(18,22,44,0.08)]` — never Tailwind's default harsh `shadow-lg`. Consistency here is what separates "designed" from "default."

---

## 2. Iconography

**Library:** `react-icons`, using the **Phosphor** set (`react-icons/pi`) in **regular/light weight** — thin-line icons read as premium and calm; avoid filled/bootstrap-style icons (`react-icons/fa`, `react-icons/bs`) which read as generic and dated.

```bash
npm install react-icons
```
```jsx
import { PiTrendUp, PiShieldCheck, PiSparkle, PiTranslate, PiArrowRight, PiPulse } from "react-icons/pi";
```

| Icon | Use |
|---|---|
| `PiPulse` | Logo mark / brand motif (ties to the signature pulse line) |
| `PiTrendUp` | Best-case growth indicator |
| `PiShieldCheck` | Downside/safety framing, "your plan holds up" |
| `PiSparkle` | AI narrative card marker ("Nivesh says") |
| `PiTranslate` | Language toggle |
| `PiArrowRight` | Primary CTA buttons |
| `PiArrowCounterClockwise` | "Try another scenario" reset action |

**Rule:** icons are always `strokeWidth`-light and sized consistently (`text-xl` inline with text, `text-3xl` standalone) — never mix icon weights or styles on the same screen. One icon set, one weight, everywhere.

---

## 3. Screen-by-Screen Layout

### 3.1 Landing

```
┌────────────────────────────────────────────┐
│  [pulse-icon] Nivesh          [PiTranslate] │  ← ink-900 bg, paper-50 text
│                                              │
│         ~~/‾\~~~~/‾\~~~~/‾\~~~~             │  ← thin pulse-line graphic,
│                                              │     marigold stroke, animates
│   Know if you can actually                  │     in on load (one pass, not looping)
│   handle the ride.                          │  ← Bricolage 800, paper-50
│                                              │
│   Nivesh checks your SIP against your       │  ← Plus Jakarta 400, slate-500
│   real goals and real risk tolerance —      │     on ink-900 bg
│   before the market does it for you.        │
│                                              │
│   [ Start your check-in →  ]                │  ← marigold-500 pill button
│                                              │
└────────────────────────────────────────────┘
```
- Background: `ink-900`, full-bleed, with the pulse-line as an SVG that draws itself in once on page load (stroke-dashoffset animation, ~1.2s, ease-out — not a looping/pulsing animation, which would read as "busy" and cheap).
- This dark hero, followed by a light `paper-50` body for the rest of the app, gives the product a clear "front door" moment without going full-dark-mode (which would hurt chart/data readability later).

### 3.2 Questionnaire

Multi-step, one question per screen (not a long single-scroll form) — reduces cognitive load and lets you animate progress, which reads as more "product-like" than a native HTML form dump.

```
┌────────────────────────────────────────────┐
│  ●●●○○○○  Step 3 of 6                       │  ← slim progress dots, marigold-500 filled
│                                              │
│  How long can you leave this                │  ← font-display, ink-900
│  money untouched?                            │
│                                              │
│   ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐        │
│   │ 1-3y │ │ 3-5y │ │5-10y │ │ 10y+ │        │  ← selectable pill/card group,
│   └──────┘ └──────┘ └──────┘ └──────┘        │     not a native <select> dropdown
│                                              │
│                            [ Next  →]        │
└────────────────────────────────────────────┘
```
- Background: `paper-50`. Cards: `paper-100` with `slate-200` border, `marigold-500` border + `ink-900` text when selected — never a default blue browser-focus ring.
- The one open-text field (goal) gets a large, borderless underline-style input (`border-b-2 border-slate-200 focus:border-marigold-500`) rather than a boxed input — feels more like a considered question than a form field.
- The "gut-check" question (drop-20% scenario) is the one place to use a slightly heavier illustration or icon treatment (e.g., `PiTrendDown` in kumkum-500 next to the scenario text) since it's the emotional core question — give it a beat of visual weight the others don't have.

### 3.3 Loading State

```
┌────────────────────────────────────────────┐
│                                              │
│            ~~/‾\~~~~/‾\~~~~                 │  ← pulse-line looping gently here
│                                              │     (this is the one place looped
│      Nivesh is checking your numbers…        │      motion is earned — it's a
│                                              │      wait-state, not decoration)
└────────────────────────────────────────────┘
```
Keep copy in Nivesh's voice, not generic "Loading...": rotate through 2-3 short lines like "Running the maths…" → "Thinking about your goal…" if the AI call takes a few seconds.

### 3.4 Results — the core screen

This is where most of the design effort should go, since it's the "aha moment."

```
┌────────────────────────────────────────────┐
│  Your SIP, honestly assessed        [🌐 हिं]│  ← language toggle top-right, icon+label
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │  [PiTrendUp] Best case      [PiShield]  │ │  ← two stat chips side by side
│  │  ₹8,50,000                  ₹6,90,000   │ │     mono font for numbers
│  │  by 2036                    even in a   │ │
│  │                              bad year    │ │
│  └────────────────────────────────────────┘ │
│                                              │
│   ╱‾‾‾‾╱                                     │  ← chart: banyan-600 solid line
│  ╱    ╱‾‾╲___╱‾‾                             │     (best case), kumkum-500
│ ╱_____________________                      │     dashed line (downside),
│  2026    2030    2036                       │     paper-100 card bg, soft shadow
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ [PiSparkle] Nivesh says                 │ │  ← distinct card: paper-100 bg,
│  │                                          │ │     marigold-500 left border accent,
│  │  "Since you said you'd feel uneasy      │ │     Plus Jakarta 400 body text,
│  │  but hold steady, this SIP fits you     │ │     generous line-height (leading-relaxed)
│  │  well for your house goal..."           │ │
│  └────────────────────────────────────────┘ │
│                                              │
│  [ PiArrowCounterClockwise Try another  ]    │  ← ghost/outline button, not filled
└────────────────────────────────────────────┘
```

**Chart implementation notes (Recharts):**
- Strip Recharts' default styling completely — no default gray gridlines, no default legend box.
- `<CartesianGrid strokeDasharray="2 6" stroke="#E2E1DC" vertical={false} />` — horizontal-only, dashed, subtle.
- Best-case line: `stroke="#2F6F5E" strokeWidth={2.5}`. Downside line: `stroke="#C1503F" strokeWidth={2} strokeDasharray="6 4"`.
- Custom tooltip component (not Recharts default box) styled to match: `paper-50` bg, `rounded-xl`, `shadow`, mono font for the value.
- Axis labels in `IBM Plex Mono`, `text-xs`, `slate-500` — this one detail (mono numerals on the axes) is a fast, cheap way to make the chart feel financial-grade rather than default-chart-library.

**Stat chips:** rounded pill cards (`rounded-2xl`), icon in a small colored circle badge (`bg-banyan-600/10 text-banyan-600` for the positive one, `bg-kumkum-500/10 text-kumkum-500` for the downside one) — colored icon-in-a-tinted-circle is a well-established "this is a real product" pattern, much stronger than a bare icon floating in whitespace.

**"Nivesh says" card:** this is the emotional payoff — give it the most breathing room on the page (`p-6` minimum, `leading-relaxed` text, slightly larger than body text at `text-base md:text-lg`). Consider a subtle fade-up entrance animation (200-300ms, `translate-y-2 → 0` + opacity) timed just after the chart renders, so it feels like the AI is "arriving" after the numbers, not appearing all at once.

### 3.5 Language Toggle Detail
Small pill switch top-right of Results screen: `[EN | हिं]` using `PiTranslate` icon + two-letter labels, active state in `ink-900` bg with `paper-50` text, inactive in `slate-500`. Toggling re-renders only the "Nivesh says" card content (cached, instant) — no full page reload/flash.

---

## 4. Component Patterns (reusable rules)

| Component | Rule |
|---|---|
| Primary button | `bg-marigold-500 hover:bg-marigold-600 text-ink-900 font-semibold rounded-full px-6 py-3` — pill shape, dark text on marigold for contrast (not white-on-marigold, which reduces contrast/legibility) |
| Secondary/ghost button | `border border-slate-200 text-ink-900 rounded-full px-6 py-3 hover:bg-paper-100` — no fill, used for "Try another" / back actions |
| Selectable option card | Unselected: `border border-slate-200 bg-paper-50`. Selected: `border-2 border-marigold-500 bg-marigold-500/5` — never rely on color alone, also show a small `PiCheckCircle` icon when selected (accessibility) |
| Input fields | Underline style, not boxed — `border-b-2 border-slate-200 focus:border-marigold-500 bg-transparent focus:outline-none` |
| Cards | `bg-paper-100 rounded-2xl p-6 shadow-[0_8px_30px_rgba(18,22,44,0.08)]` |
| Focus states | Always visible — `focus-visible:ring-2 focus-visible:ring-marigold-500 focus-visible:ring-offset-2` on every interactive element, no exceptions (this is both accessibility and polish) |

---

## 5. Motion Guidelines (use sparingly, on purpose)

1. **Hero pulse-line:** draws once on landing load (~1.2s), does not loop.
2. **Loading pulse-line:** loops gently only while actually waiting on the AI call — stops the instant results are ready.
3. **Step transitions (questionnaire):** slide + fade, ~200ms, direction matches forward/back navigation.
4. **Results reveal:** chart fades/scales in first, "Nivesh says" card follows ~150ms later — creates sequence, not simultaneous pop-in.
5. **Everything else stays static.** No hover-bounce on every button, no confetti, no auto-looping background animation on content screens — that's the fastest way to read as an AI-generated template rather than a considered product.

---

## 6. What Makes This *Not* Look Cheap — Checklist

- [ ] No pure black/white anywhere — always the token colors
- [ ] No default browser focus ring (blue) — always `marigold-500` ring
- [ ] No default `<select>` dropdowns for the questionnaire — use custom card/pill selectors
- [ ] No Recharts default gridlines/legend/tooltip — all restyled per §3.4
- [ ] Icons are one consistent set (Phosphor via react-icons) and one weight, never mixed with emoji or another icon library
- [ ] Numbers/currency always in `IBM Plex Mono`, never the body sans-serif — this single choice does a lot of work
- [ ] Buttons are pill-shaped and consistent across the whole app — no mixing rounded-md and rounded-full
- [ ] The dark hero (`ink-900`) appears only on Landing — everything after is `paper-50`, so the app doesn't feel like a mismatched patchwork of light/dark sections
- [ ] Every loading/empty/error state is written in Nivesh's voice, never raw "Loading..." or "Error: undefined"

---

## 7. Responsive Notes

- Questionnaire option cards: 2-column grid on mobile (`grid-cols-2`), 4-column on desktop (`md:grid-cols-4`)
- Stat chips on Results: stack vertically on mobile (`flex-col`), side-by-side on desktop (`md:flex-row`)
- Chart: fixed height `h-64` on mobile, `h-80` on desktop — never let Recharts auto-stretch full viewport height
- Hero headline: `text-4xl` mobile → `text-6xl` desktop, always test line-break points manually (don't let the display font wrap awkwardly mid-phrase)
