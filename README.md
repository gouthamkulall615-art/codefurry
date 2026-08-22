# Nivesh

Nivesh is a web-based financial planning application designed for Indian retail investors to model Systematic Investment Plan (SIP) contributions. The application supports both forward wealth estimation (calculating future corpus from monthly contributions) and reverse goal planning (calculating required monthly contributions to reach a target corpus). It features a multi-factor risk profiling engine, a 1,000-scenario Monte Carlo probability simulator, an interactive plan optimizer, a year-by-year narrative simulation called Investor Twin, and an integrated educational chatbot assistant named Nivesh Sathi.

## Features

- **Dual-Mode SIP Planning**:
  - Forward Mode: Calculates estimated wealth growth across conservative, moderate, and optimistic return scenarios for a fixed monthly SIP.
  - Reverse Mode: Computes required monthly contributions to reach a specific financial goal within a targeted horizon.
- **Multi-Factor Risk Profiling Engine**: Evaluates risk tolerance on a 0–100 scale using six weighted financial and behavioral dimensions (Investment Horizon, Market Drawdown Reaction, Emergency Fund Cushion, Investing Experience, Income Stability, and Age / Recovery Runway).
- **Monte Carlo Fan Chart Simulation**: Simulates 1,000 market paths to project 10th, 25th, 50th (median), 75th, and 90th percentile portfolio distribution bands alongside an empirical goal probability calculation.
- **Fix My Plan (Lever Optimization)**: Generates actionable alternative scenarios adjusting monthly SIP amount, timeline horizon, or target corpus when the baseline probability of reaching a goal is sub-optimal.
- **Investor Twin (`/investor-twin`)**: A standalone narrative experience that transforms computed plan data into a step-by-step, year-by-year first-person story illustrating portfolio growth milestones and drawdown management.
- **Deterministic Narrative Analysis**: Automatically generates plain-language summaries on the results dashboard tailored to the user's specific inputs and goal progress.
- **Nivesh Sathi Floating Assistant**: In-app conversational AI widget powered by Google Gemini (gemini-3.6-flash) providing financial education and contextual answers about the user's active plan.
- **Theme Support**: Complete Light and Dark theme implementations with custom color palettes and system theme persistence.
- **User Authentication**: Firebase Authentication integration supporting email/password registration and Google OAuth sign-in.

## Tech Stack

### Production Dependencies

| Package | Version | Purpose |
| :--- | :--- | :--- |
| `react` | `^19.2.8` | Core UI library |
| `react-dom` | `^19.2.8` | DOM renderer for React |
| `react-router-dom` | `^7.18.2` | Client-side routing |
| `recharts` | `^3.10.1` | Financial chart visualization (ComposedChart, Area, Line) |
| `firebase` | `^12.18.0` | Authentication and user state management |
| `react-icons` | `^5.7.0` | SVG icons (Phosphor Icons package) |
| `lucide-react` | `^1.16.0` | Vector icon set for features and navigation UI |
| `clsx` | `^2.1.1` | Utility for constructing className strings conditionally |
| `tailwind-merge` | `^3.6.0` | Utility for merging Tailwind CSS classes safely |

### Development Dependencies

| Package | Version | Purpose |
| :--- | :--- | :--- |
| `vite` | `^8.2.0` | Frontend build tool and development server |
| `@vitejs/plugin-react` | `^6.0.4` | Fast Refresh and JSX transformation for React |
| `tailwindcss` | `^4.3.3` | Utility-first CSS framework |
| `@tailwindcss/vite` | `^4.3.3` | Vite plugin for Tailwind CSS v4 |
| `oxlint` | `^1.75.0` | Static code analysis and linting |
| `json-server` | `^1.0.0-beta.15` | Local mock REST API server |
| `@types/react` | `^19.2.17` | TypeScript definitions for React |
| `@types/react-dom` | `^19.2.3` | TypeScript definitions for React DOM |

## Project Structure

```
Nivesh/
├── api/                        # Vercel serverless functions (secure backend proxy)
│   ├── chat.js                 # Gemini chat completion proxy for Nivesh Sathi
│   └── narrative.js            # Gemini plan narrative generation proxy
├── public/                     # Static assets
├── src/
│   ├── assets/                 # Application images and media
│   ├── components/             # Reusable UI components
│   │   ├── landing/            # Landing page sections (Hero, Features, FAQ, Footer, etc.)
│   │   ├── BackButton.jsx      # Navigation back button component
│   │   ├── CursorGlow.jsx      # Interactive background cursor effect
│   │   ├── MagneticButton.jsx  # Interactive physics-based button wrapper
│   │   ├── NiveshSathi.jsx     # Floating chat assistant UI and state
│   │   ├── ProtectedRoute.jsx  # Route wrapper checking authentication state
│   │   ├── PulseLine.jsx       # SVG loading animation component
│   │   ├── ScrollToTop.jsx     # Route change scroll reset handler
│   │   └── ThemeToggle.jsx     # Dark/Light mode toggle switch
│   ├── config/
│   │   └── firebase.js         # Firebase app and auth initialization
│   ├── lib/                    # Core calculation engines and utility modules
│   │   ├── AuthContext.jsx     # Authentication context and custom hook
│   │   ├── ThemeContext.jsx    # Theme provider and custom hook
│   │   ├── engine.js           # Comprehensive investment calculation helpers
│   │   ├── gemini.js           # Direct browser client for Gemini API calls
│   │   ├── investorTwinNarrative.js # Narrative beat generator for Investor Twin
│   │   ├── monteCarloSimulator.js   # 1,000-iteration Monte Carlo simulation math
│   │   ├── narrativeGenerator.js    # Deterministic plain-language narrative engine
│   │   ├── niveshSathiPrompt.js     # Nivesh Sathi prompt engineering & API handler
│   │   ├── planOptimizer.js         # Fix My Plan alternative calculation engine
│   │   ├── riskProfiler.js          # 6-factor weighted risk classification engine
│   │   ├── sipCalculator.js         # Deterministic SIP and Reverse SIP math
│   │   ├── useInView.js             # Intersection observer animation hook
│   │   └── utils.js                 # Tailwind class merge helper
│   ├── pages/                  # Route page components
│   │   ├── Cookies.jsx         # Cookie policy page
│   │   ├── InvestorTwin.jsx    # Investor Twin simulation page
│   │   ├── Landing.jsx          # Public landing page
│   │   ├── Login.jsx           # Sign in and registration page
│   │   ├── PrivacyPolicy.jsx   # Privacy policy page
│   │   ├── Questionnaire.jsx   # Multi-step goal and risk questionnaire
│   │   ├── Results.jsx         # Projections, Monte Carlo fan chart, and optimizer dashboard
│   │   └── TermsOfService.jsx  # Terms of service page
│   ├── services/
│   │   ├── api.js              # REST client wrapper
│   │   └── firebaseAuth.js     # Firebase authentication helper methods
│   ├── App.jsx                 # Router configuration and global provider assembly
│   ├── index.css               # Design tokens, custom colors, and typography styles
│   └── main.jsx                # Application root entry point
├── .env.example                # Template for required environment variables
├── .oxlintrc.json              # Oxlint rules configuration
├── db.json                     # Mock database for json-server
├── index.html                  # HTML document template
├── package.json                # Project dependencies and script declarations
├── package-lock.json           # Exact dependency lockfile
└── vite.config.js              # Vite and Tailwind plugin configuration
```

## Prerequisites

- **Node.js**: Version `18.0.0` or higher
- **Package Manager**: `npm` (version `9.0.0` or higher)

## Installation and Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/gouthamkulall615-art/codefurry.git
   cd codefurry
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy the example configuration file and fill in your credentials:
   ```bash
   cp .env.example .env
   ```

4. **Start the local development server**:
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:5173`.

5. **(Optional) Run the local mock database server**:
   ```bash
   npm run server
   ```
   The JSON mock server will run at `http://localhost:5000`.

## Environment Variables

The application requires the following variables configured in `.env`:

| Variable | Required | Description |
| :--- | :---: | :--- |
| `VITE_FIREBASE_API_KEY` | Yes | Firebase Web API key for authentication |
| `VITE_FIREBASE_AUTH_DOMAIN` | Yes | Firebase authentication domain |
| `VITE_FIREBASE_PROJECT_ID` | Yes | Firebase project identifier |
| `VITE_FIREBASE_STORAGE_BUCKET` | Yes | Firebase Cloud Storage bucket URL |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Yes | Firebase Cloud Messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Yes | Firebase Web Application ID |
| `VITE_FIREBASE_MEASUREMENT_ID` | No | Google Analytics measurement ID for Firebase |
| `GEMINI_API_KEY` | Yes | Google Gemini API key used server-side by `/api/chat` and `/api/narrative` serverless functions |
| `VITE_API_URL` | No | Base URL for the optional backend API (defaults to `/api`) |

## Available Scripts

The following scripts are defined in `package.json`:

- `npm run dev`: Starts the Vite development server with Hot Module Replacement.
- `npm run build`: Compiles and bundles production assets into the `dist/` directory.
- `npm run lint`: Runs the Oxlint static code analysis suite across project files.
- `npm run preview`: Locally previews the production build from the `dist/` directory.
- `npm run server`: Launches `json-server` watching `db.json` on port 5000.

## Routes Overview

| Path | Component | Description |
| :--- | :--- | :--- |
| `/` | `Landing.jsx` | Marketing homepage with product overview, features, FAQs, and entry CTA |
| `/questionnaire` | `Questionnaire.jsx` | Multi-step interactive flow capturing goal type, target corpus, timeline, and risk parameters |
| `/results` | `Results.jsx` | Core dashboard displaying SIP projections, Monte Carlo fan chart, Risk Profile card, narrative assessment, and Fix My Plan optimizer |
| `/investor-twin` | `InvestorTwin.jsx` | Year-by-year narrative simulation illustrating timeline milestones and portfolio growth |
| `/features` | `FeaturesPage.jsx` | Dedicated overview of the six core modules with breakdown details |
| `/login` | `Login.jsx` | User authentication interface with Email/Password and Google OAuth sign-in |
| `/privacy` | `PrivacyPolicy.jsx` | Application privacy policy and data protection documentation |
| `/terms` | `TermsOfService.jsx` | Terms of service and disclaimer notices |
| `/cookies` | `Cookies.jsx` | Cookie usage policy and settings explanation |
| `/help` | `Landing.jsx` | Help center redirect |

## Known Limitations

- **Client-Side Plan Persistence**: Active questionnaire answers and plan settings are persisted primarily in browser `localStorage` (`nivesh_sip_answers`) rather than a remote database. Clearing browser cache resets the plan state.
- **Serverless API Execution**: The `/api/chat` and `/api/narrative` serverless functions run automatically on Vercel deployments. For local full-stack development with API routes, run `vercel dev` instead of standalone `npm run dev`.
- **Simulated Market Distributions**: Monte Carlo simulations and return assumptions are statistical approximations based on historical parameters and do not account for real-time asset class movements, expense ratios, or tax liabilities.

