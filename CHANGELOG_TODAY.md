# Nivesh — Daily Changelog (August 22, 2026)

A comprehensive summary of all architectural improvements, new features, bug fixes, and design enhancements completed today across the Nivesh application.

---

## 🚀 1. New Features & Core Engines

### **A. Multi-Factor Risk Profiling Engine**
- **New File**: `src/lib/riskProfiler.js`
- **What was built**:
  - Replaced single-question gut-check classification with a **0–100 weighted multi-factor scoring engine** across 6 parameters:
    1. *Investment Horizon* (25 pts)
    2. *Market Drawdown Reaction* (25 pts)
    3. *Emergency Fund Cushion* (15 pts)
    4. *Investing Experience* (15 pts)
    5. *Income Stability* (12 pts)
    6. *Age & Recovery Runway* (8 pts)
  - Defines brackets: `Conservative (< 40)`, `Moderate (40–69)`, and `Aggressive (≥ 70)`.
  - Maps calibrated return expectations and volatility metrics to the downstream Monte Carlo simulation.
- **Questionnaire Integration (`src/pages/Questionnaire.jsx`)**:
  - Added **Income Stability** and **Emergency Fund Cushion** questions to both `FORWARD_STEPS` and `REVERSE_STEPS`.
  - Persists `riskScore`, `riskProfile`, `riskBreakdown`, and `riskExplanation` in state and `localStorage`.
- **Results Page UI (`src/pages/Results.jsx`)**:
  - Added a dedicated **"Investor Risk Profile"** card featuring:
    - Dynamic colored category badge (`Conservative`, `Moderate`, or `Aggressive`).
    - Visual 0–100 horizontal score progress bar with category markers.
    - Plain-language narrative summary.
    - 6-factor score breakdown grid with progress indicators.

---

### **B. Investor Twin Standalone Storytelling Feature**
- **New Files**:
  - `src/lib/investorTwinNarrative.js`
  - `src/pages/InvestorTwin.jsx`
- **Route**: `/investor-twin`
- **What was built**:
  - Created a persona who "lives through" the user's investment plan year by year.
  - Deterministic narrative generator translating projected points into first-person milestones (early discipline, mid-term drawdown conviction, compounding acceleration, and goal achievement).
  - UI includes an animated pulsing badge (`PiPulse`), timeline step indicators, accumulated corpus displays (`formatINR`), progress dots, and interactive year-by-year navigation controls.
  - Added an entry point CTA button (*"Meet your Investor Twin"*) on the Results page.
  - Safe fallback: redirects to `/questionnaire` if no stored plan is found.

---

### **C. Deterministic "Nivesh Says" Narrative Engine**
- **New File**: `src/lib/narrativeGenerator.js`
- **What was built**:
  - Replaced the flaky external Gemini API call on the Results page with a zero-latency, deterministic narrative generator.
  - Formulates natural, conversational assessments reflecting the user's specific risk language, goal timeline, and projected downside performance against target amounts.
  - Cleaned up the card header to **"Nivesh says"** and removed the redundant `EN/HI` language toggle.

---

## 🛠️ 2. Bug Fixes & Stability Improvements

1. **Fixed Gemini Chat API Truncation (`src/lib/gemini.js` & `src/lib/niveshSathiPrompt.js`)**:
   - Added `generationConfig` with `maxOutputTokens: 500` and `temperature: 0.7` to prevent incomplete, truncated sentence responses.
   - Formatted system instructions to avoid markdown leaks in chat bubbles.

2. **Fixed Fatal Crash on Results Page (`Results.jsx`)**:
   - Resolved `ReferenceError: probPercent is not defined` by memoizing the simulation probability percentage directly from `monteCarloData.probabilityOfSuccess`.

3. **Fixed Recharts Duplicate Key Warnings (`Results.jsx`)**:
   - Added explicit unique keys to all `<Area>` and `<Line>` elements across both the simple projection chart (`simple-area-best`, `simple-area-downside`, `simple-line-best`, `simple-line-downside`) and the Monte Carlo fan chart (`fan-area-p10`, `fan-area-band10-90`, `fan-area-p25`, `fan-area-band25-75`, `fan-line-p50`).

4. **Fixed Results Navigation History Loop (`Results.jsx`)**:
   - Updated the top "Back" button from `navigate(-1)` to an explicit link to the Landing page (`<Link to="/">`), preventing navigation loops when returning from `/investor-twin`.

5. **Fixed Dark Mode Hover & Low-Contrast States**:
   - Corrected non-existent Tailwind theme classes (`dark:hover:bg-ink-850`, `dark:hover:bg-ink-750`, `dark:to-ink-850`) across `MarqueeStrip.jsx`, `DashboardMockup.jsx`, and `Login.jsx`.
   - Guaranteed readable contrast across all buttons, chips, and cards in both light and dark themes.

6. **Removed Unstable Onboarding Tour**:
   - Cleaned out `react-joyride`, deleted `TourContext.jsx` and `TourOverlay.jsx`, and purged tour references from `App.jsx`, `Header.jsx`, `Hero.jsx`, `Questionnaire.jsx`, and `NiveshSathi.jsx` to eliminate browser freezing bugs.

---

## 📁 3. File Summary

| File Path | Status | Key Changes |
| :--- | :---: | :--- |
| `src/lib/riskProfiler.js` | **NEW** | Multi-factor risk scoring engine & rate mappings |
| `src/lib/investorTwinNarrative.js` | **NEW** | Year-by-year narrative generator for Investor Twin |
| `src/pages/InvestorTwin.jsx` | **NEW** | Interactive story simulation page for `/investor-twin` |
| `src/lib/narrativeGenerator.js` | **NEW** | Deterministic plain-language narrative generator |
| `src/pages/Questionnaire.jsx` | **MODIFIED** | Added income stability & emergency fund questions; integrated scoring |
| `src/pages/Results.jsx` | **MODIFIED** | Added Risk Profile card, Investor Twin button, Recharts keys, removed flaky AI call |
| `src/App.jsx` | **MODIFIED** | Registered `/investor-twin` route; purged tour wrapper |
| `src/lib/gemini.js` | **MODIFIED** | Added `generationConfig` (maxOutputTokens) to prevent mid-sentence cutoff |
| `src/lib/niveshSathiPrompt.js` | **MODIFIED** | Updated prompt context with risk scores and explanations |
| `src/components/landing/MarqueeStrip.jsx` | **MODIFIED** | Fixed dark mode hover contrast (`dark:hover:bg-ink-800`) |
| `src/components/landing/DashboardMockup.jsx` | **MODIFIED** | Cleaned invalid Tailwind ink tokens |
| `src/pages/Login.jsx` | **MODIFIED** | Cleaned invalid Tailwind ink tokens |

---

## 🔍 Verification Status
- **Build**: `npm run build` completed with **0 errors**.
- **Lint**: `npm run lint` completed with **0 errors**.
