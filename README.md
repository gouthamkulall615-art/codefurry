# Nivesh — SIP Reality Check

A premium fintech web app for Indian retail investors to plan SIP contributions,
stress-test their goals, and understand what realistic returns look like.

Built with React 19 + Vite 8, TailwindCSS v4, Recharts, and Firebase.

---

## Getting Started

```bash
npm install
cp .env.example .env   # fill in your keys (see below)
npm run dev            # starts Vite at http://localhost:5173
npm run server         # starts json-server at http://localhost:5000 (newsletter subscribers)
```

---

## Environment Variables

Copy `.env.example` to `.env` and fill in the values:

| Variable | Required | Description |
|---|---|---|
| `VITE_FIREBASE_API_KEY` | Yes | Firebase Web SDK key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Yes | Firebase auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Yes | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Yes | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Yes | Firebase messaging sender |
| `VITE_FIREBASE_APP_ID` | Yes | Firebase app ID |
| `VITE_FIREBASE_MEASUREMENT_ID` | Yes | Firebase Analytics measurement ID |
| `VITE_GEMINI_API_KEY` | Yes | Gemini API key — powers the AI narrative on Results and the **Nivesh Sathi** chat widget |

Get your Gemini API key at <https://aistudio.google.com/app/apikey>.

---

## Nivesh Sathi — AI Chat Widget

Nivesh Sathi is a floating chat assistant (bottom-right on every page) that:

- Explains SIPs, NAV, compounding, and mutual fund basics in beginner-friendly language.
- Walks users through the questionnaire and Results page.
- Can answer questions grounded in the user's own current plan (reads `localStorage`).
- Declines to give stock picks, market-timing advice, or personalised tax/legal advice.

**Required:** `VITE_GEMINI_API_KEY` must be set in `.env` for the chat to work.

> **Note for production deployments:** The Gemini key is currently sent in the
> Vite bundle (same approach as the Results page AI narrative). Before open-sourcing
> or deploying publicly, move the key to a server-side proxy endpoint so it is not
> exposed in client-side JavaScript.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run Oxlint |
| `npm run server` | Run json-server (newsletter backend) |

