<div align="center">

```text
███╗   ██╗██╗██╗   ██╗███████╗███████╗██╗  ██╗
████╗  ██║██║██║   ██║██╔════╝██╔════╝██║  ██║
██╔██╗ ██║██║██║   ██║█████╗  ███████╗███████║
██║╚██╗██║██║╚██╗ ██╔╝██╔══╝  ╚════██║██╔══██║
██║ ╚████║██║ ╚████╔╝ ███████╗███████║██║  ██║
╚═╝  ╚═══╝╚═╝  ╚═══╝  ╚══════╝╚══════╝╚═╝  ╚═╝
```

### **ನಿವೇಶ — Nivesh SIP Reality Check**
*The premium digital portal for Indian retail investors to stress-test plans, model volatility, and align financial goals.*

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-12-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![Gemini AI](https://img.shields.io/badge/Gemini_AI-1.5_Flash-4285F4?style=flat-square&logo=google-gemini&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![Monte Carlo](https://img.shields.io/badge/Simulations-1,000_Passes-9B5DE5?style=flat-square)
![Languages](https://img.shields.io/badge/Languages-EN-blue?style=flat-square)

</div>

---

## 🎯 What is Nivesh?

**Nivesh** (ನಿವೇಶ) means *investment* or *foundation*. It is a high-fidelity, interactive civic-fintech web application engineered to bridge the gap between abstract compound interest formulas and real-world market volatility. 

Traditional calculators present linear, static compounding graphs (e.g. "12% returns every year"). Nivesh stress-tests your SIP contributions against real-world drawdowns, runs Monte Carlo simulations to show P10 (pessimistic) and P90 (optimistic) bands, and optimizes timelines using annual step-ups.

---

## ✨ Features at a Glance

### 👤 For Retail Investors
| Feature | Description |
|---|---|
| 🎯 **Goal Alignment** | Checks if your monthly SIP actually matches your target timeframe and required corpus. |
| 🛡️ **Risk Reality** | Simulates how your portfolio behaves during 20%, 35%, and 50% drawdowns, showing recovery windows. |
| ❤️ **SIP Health** | Calculates affordability, sustainability, and consistency based on income, emergency funds, and EMI commitments. |
| 📈 **Scenario Analysis** | Runs 1,000 Monte Carlo simulations using real return distributions to show P10, P50, and P90 outcomes. |
| ☑️ **Clear Decisions** | Translates complex statistical charts into plain-English, prioritized action items. |
| 📱 **Adaptive Sidebar** | Desktop-grade sidebar drawer for mobile navigation, featuring quick stats and real-time planning toggle. |

### 🛠️ Core Calculation Engines
| Module | Description |
|---|---|
| **Monte Carlo Simulator** | Generates 1,000 randomized return paths calibrated against market variance. |
| **SIP Step-up Engine** | Models annual SIP increases (default 10%) to show the powerful compounding impact of rising incomes. |
| **Milestone Timeline** | Tracks exit horizons and highlights the specific years you cross key financial goals. |
| **Drawdown Emulator** | Calculates recovery paths to illustrate why retail investors panic-sell during corrections. |

---

## 🗂️ Project Structure

```
codefurry/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── logo-dark.png
│   │   └── logo-light.png
│   ├── components/
│   │   ├── landing/
│   │   │   ├── DashboardMockup.jsx   ← Interactive compounding & drawdown chart mockup
│   │   │   ├── FAQ.jsx
│   │   │   ├── Features.jsx          ← Six core modules preview card section
│   │   │   ├── FinalCTA.jsx
│   │   │   ├── Footer.jsx            ← Footer with newsletter sign-up action
│   │   │   ├── Header.jsx            ← Header with Lucide-styled mobile drawer navigation
│   │   │   ├── Hero.jsx
│   │   │   ├── HowItWorks.jsx
│   │   │   ├── MarqueeStrip.jsx
│   │   │   └── ProductPreview.jsx
│   │   ├── MilestoneTimeline.jsx    ← Results timeline component
│   │   ├── NiveshSathi.jsx           ← Floating Gemini AI assistant chatbot widget
│   │   ├── ProtectedRoute.jsx
│   │   ├── PulseLine.jsx
│   │   ├── ScrollToTop.jsx
│   │   └── ThemeToggle.jsx
│   ├── config/
│   │   └── firebase.js               ← Firebase client configuration and instance exports
│   ├── lib/
│   │   ├── AuthContext.jsx
│   │   ├── monteCarloSimulator.js    ← Multi-simulation probability engine
│   │   ├── planOptimizer.js
│   │   ├── riskProfiler.js
│   │   ├── sipCalculator.js          ← Compound formula with step-up support
│   │   └── utils.js
│   ├── pages/
│   │   ├── Cookies.jsx
│   │   ├── FeaturesPage.jsx          ← Detailed feature sections with Lucide indicators
│   │   ├── InvestorTwin.jsx
│   │   ├── Login.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   ├── Questionnaire.jsx         ← 8-step input form with inline ticks and keyboard listeners
│   │   ├── Results.jsx               ← Projections, Monte Carlo curves, and AI assessments
│   │   └── TermsOfService.jsx
│   ├── App.jsx                       ← Root navigation tree & routes mapping
│   └── main.jsx
├── README.md
└── vite.config.js
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 + Vite 8 (Hot Module Replacement) |
| **Routing** | React Router DOM v7 |
| **Backend / Auth** | Firebase v12 (Firestore + Web Auth) |
| **AI Processing** | Google Gemini API via `@google/generative-ai` |
| **Charts** | Recharts (Responsive SVG area, line, & probability bands) |
| **Icons** | Lucide React + React Icons (`react-icons/pi`) |
| **Styling** | Vanilla CSS + TailwindCSS v4 |
| **Linting** | OxLint |

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Install & Run

```bash
# 1. Clone the repository
git clone https://github.com/gouthamkulall615-art/codefurry.git
cd codefurry

# 2. Install dependencies
npm install

# 3. Configure environment keys
cp .env.example .env
# Set VITE_GEMINI_API_KEY and Firebase variables in .env

# 4. Start local development server
npm run dev
```

The app will be live at **http://localhost:5173** 🎉

### Build for Production

```bash
# Compile and minify production assets
npm run build

# Preview build locally
npm run preview
```

---

## 🌐 Routes

| Path | Page |
|---|---|
| `/` | Landing / Homepage |
| `/features` | Core Feature Deep-Dive |
| `/questionnaire` | 8-Step Interactive Reality Check |
| `/results` | Custom Projections, Monte Carlo Curves, & AI Analysis |
| `/investor-twin` | Behavioral Avatar Simulator |
| `/login` | User Portal & Authentication Page |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |
| `/cookies` | Cookie Policy |

---

## 🤖 AI Companion: Nivesh Sathi

**Nivesh Sathi** is a floating assistant (bottom-right on all screens) powered by Google Gemini:
- **Contextual Knowledge**: Evaluates user inputs in real-time by reading local state from `localStorage` to explain projection charts.
- **Guideline Compliant**: Grounded strictly in SIP mathematics, compounding theory, and behavioral finance. It declines stock tips or specific scheme pitches.

---

## 🤝 Contributing

1. Fork the repository.
2. Create your feature branch: `git checkout -b feature/amazing-feature`.
3. Commit your changes: `git commit -m 'feat: add amazing feature'`.
4. Push to the branch: `git push origin feature/amazing-feature`.
5. Open a Pull Request.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for details.

---

<div align="center">

*Made with ❤️ for Indian retail investors.*

**ಜೈ ಹಿಂದ್ 🇮🇳**

</div>
