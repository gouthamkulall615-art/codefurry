# Nivesh: Your SIP Confidence Coach — Implementation Plan

**Project:** Nivesh (निवेश)
**Problem Statement:** WealthTech & Investment Solutions
**Build window:** 24 hours

---

## 1. Product Scope

**One-line pitch:** Nivesh doesn't just calculate your SIP — it tells you, in your own language, whether you can actually handle the ride, before you start.

**In scope:**
- Risk/goal questionnaire
- SIP growth calculation (best-case + downside scenario)
- Chart visualization of both scenarios
- AI-generated personalized plain-language explanation
- English/Hindi toggle for the AI narrative

**Out of scope (say this out loud in the pitch, don't apologize for it):**
- Real brokerage/bank account linking
- User auth/login system beyond a demo skip
- Multi-asset portfolio tracking
- Live market data feeds
- Persistent database/user accounts across sessions

---

## 2. System Architecture

```
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐
│   React Frontend │ ───► │  FastAPI Backend  │ ───► │  Claude API      │
│  (Questionnaire, │ ◄─── │  (Calc engine +   │ ◄─── │  (Narrative gen) │
│   Chart, Result) │      │   API orchestration)│    │                 │
└─────────────────┘      └──────────────────┘      └─────────────────┘
```

- **Frontend:** React + Tailwind CSS + Recharts
- **Backend:** Python + FastAPI (single service, no separate DB needed)
- **AI layer:** Claude API (Sonnet), called server-side from FastAPI so the API key never touches the client
- **Hosting (if deploying):** Vercel/Netlify (frontend), Render/Railway (backend)
- **State:** No database required — everything lives in the single session, computed on submit. This is a deliberate scope decision to save build time.

---

## 3. Screens / User Flow

| # | Screen | Purpose |
|---|---|---|
| 1 | Landing | Project name, one-line pitch, "Start" button |
| 2 | Questionnaire | 6 questions, one screen or short multi-step form |
| 3 | Loading state | Brief animated state while calc + AI call run |
| 4 | Results | Chart (best-case + downside) + AI narrative + language toggle |
| 5 | (Optional) Reset/Try Again | Loop back to questionnaire with different inputs — good for live demo flexibility |

---

## 4. The Questionnaire — Exact Fields

| Field | Type | Purpose |
|---|---|---|
| Age | number input | Determines horizon runway |
| Investment goal | short text or preset dropdown ("House," "Retirement," "Wealth building," "Not sure yet") | Anchors the AI narrative — used verbatim in the prompt |
| Investment horizon | slider/dropdown (1–30 years) | Drives the projection math |
| Monthly SIP amount | number input (₹) | The core number to project |
| Income stability | single-select ("Salaried/fixed," "Variable/freelance") | Adjusts how the AI frames risk suitability |
| Gut-check question | single-select: "If your investment dropped 20% in a bad month, you'd..." → "Panic and sell" / "Feel uneasy but hold" / "See it as a buying opportunity" | Real risk-tolerance signal, used directly in the AI prompt |

**Validation needed:** age > 0, SIP amount > 0, horizon > 0 — keep it minimal, don't over-engineer form validation.

---

## 5. Calculation Engine (Backend Logic)

Two calculations run on submit:

**A. Best-case SIP future value** — standard compound SIP formula:
```
FV = P × [((1 + r)^n − 1) / r] × (1 + r)
```
Where P = monthly SIP amount, r = assumed monthly return rate (e.g., 12% annual → r = 0.01), n = number of months (horizon in years × 12).

**B. Downside scenario** — same SIP contributions, but simulate a shock:
- Apply normal growth up to a shock point (e.g., mid-horizon)
- Apply a -20% single-period hit at that point
- Resume normal growth for the remainder
- Output the final value under this path, plus the year-by-year series for charting

**Output object returned by the backend (example):**
```json
{
  "best_case_series": [{"year": 1, "value": 63000}, {"year": 2, "value": 130000}, ...],
  "downside_series": [{"year": 1, "value": 63000}, {"year": 2, "value": 98000}, ...],
  "best_case_final": 850000,
  "downside_final": 690000,
  "goal_amount_estimate": null
}
```

Keep the return assumption configurable (default 12% annual, hardcode for MVP — don't build a market-data-driven return estimator, that's scope creep).

---

## 6. AI Narrative Layer

**Endpoint:** `POST /generate-narrative`

**Input sent to Claude (constructed server-side):**
- Goal (verbatim from user)
- Age, horizon, income stability
- Gut-check answer
- best_case_final, downside_final (from calc engine)
- Language flag (English/Hindi)

**Prompt template (core of the whole product — spend real iteration time here):**
> "You are a calm, honest financial guide speaking to a first-time Indian investor. Given: goal = {goal}, age = {age}, horizon = {horizon} years, income stability = {income_stability}, and their own words on how they'd react to a 20% drop = '{gut_check}'. Their SIP is projected to reach ₹{best_case_final} in the best case and ₹{downside_final} even through a bad-market scenario. Write a 3–4 sentence explanation, in plain language with no financial jargon, that: (1) refers to their goal by name, (2) is honest about the downside without being alarming, (3) connects to how they said they'd react emotionally to a drop. Respond in {language}."

**Output:** plain text (or short JSON with a single `narrative` field) rendered directly on the Results screen.

**Language toggle implementation:** simplest approach — re-call the same endpoint with `language: "Hindi"` when the toggle is flipped, rather than trying to translate client-side. Cache both responses after first generation so toggling is instant on stage.

---

## 7. API Contract (Backend Endpoints)

| Endpoint | Method | Input | Output |
|---|---|---|---|
| `/calculate` | POST | age, goal, horizon, sip_amount, income_stability, gut_check | best_case_series, downside_series, best_case_final, downside_final |
| `/generate-narrative` | POST | all questionnaire fields + calc outputs + language | narrative text |
| `/health` | GET | — | status check (useful for debugging live) |

Keep `/calculate` and `/generate-narrative` separate so the chart can render immediately while the AI call (slightly slower) finishes — better perceived performance for the demo.

---

## 8. Frontend Component Breakdown

```
src/
  components/
    Landing.jsx
    Questionnaire.jsx        // form state, validation, submit handler
    ResultsChart.jsx         // Recharts line chart, two series
    NarrativeCard.jsx        // AI text + language toggle
    LoadingState.jsx
  App.jsx                    // routes/state machine between screens
  api.js                     // fetch wrappers for /calculate and /generate-narrative
```

**Chart spec (Recharts):**
- X-axis: year
- Two lines: best-case (solid) and downside (dashed or shaded band)
- Tooltip on hover showing exact values
- Goal label/annotation if a target amount is inferable

---

## 9. Build Order (ties back to the 24h roadmap)

1. FastAPI skeleton + `/health` endpoint working
2. `/calculate` endpoint with the SIP math, tested with dummy inputs (no frontend yet)
3. `/generate-narrative` endpoint wired to Claude API, tested with a hardcoded payload
4. React shell: Landing → Questionnaire → Results routing (no real data yet, dummy state)
5. Wire Questionnaire submit → `/calculate` → chart renders
6. Wire chart result → `/generate-narrative` → narrative card renders
7. Add language toggle (re-call with cached results)
8. Polish pass: spacing, colors, mobile responsiveness, loading/error states
9. Full run-through + bug bash
10. Pitch deck + rehearsal

---

## 10. Deliverables Checklist for the Demo

- [ ] Working end-to-end flow: questionnaire → chart → AI narrative
- [ ] English/Hindi toggle functioning
- [ ] At least 2–3 pre-tested input combinations that produce good-looking demo results (know your "safe" demo inputs in advance)
- [ ] Backup screen-recording of the full flow in case of live failure
- [ ] Pitch deck (from the earlier plan's Section 6 outline)
- [ ] One rehearsed demo script with timing

---

## 11. Known Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Claude API latency during live demo | Show loading state with personality ("Nivesh is thinking..."), pre-cache one known-good demo run as fallback |
| Bad/edge-case inputs breaking the chart | Clamp inputs (min/max validation), test 2–3 known-good combos beforehand |
| Team running out of time on polish | Freeze features at hour ~18, polish-only after that — no exceptions |
| Judges asking "is this real data?" | Be upfront: calculation is real math, return assumption is a stated industry-standard estimate, not live market data — framed as a deliberate MVP scope choice |
