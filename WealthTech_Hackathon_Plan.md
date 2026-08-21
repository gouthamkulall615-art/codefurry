# Hackathon Execution Plan: WealthTech & Investment Solutions

**Problem Statement:** Financial literacy in India is growing, but financial confidence is not. Students begin SIPs without understanding risk, professionals struggle to manage investments spread across multiple platforms, and first-time investors often rely on social media hype instead of data-driven decisions. Design an innovative, user-centric platform for investing, saving, budgeting or personal finance that transforms complex financial and market data into clear, personalized, and actionable insights.

---

## 1. Market Research

### The landscape right now
India's wealth management market is large and growing fast — valued at roughly **$171 billion in 2025**, projected to reach **$436 billion by 2034** (~10.6% CAGR), driven by rising household financialization and a young, mobile-first investor base. The India-specific WealthTech *solutions* segment (the software/platforms layer, not the broader advisory industry) is smaller but growing much faster — from **~$154 million (FY24) toward ~$708 million (FY32)**, a ~21% CAGR. Investor interest backs this up: Indian WealthTech startups raised **$560.8M across 18 deals in Q1 2026**, an 84% YoY jump, with average deal sizes climbing to a five-quarter high of $31.2M — a sign investors are betting on fewer, stronger players rather than spraying capital everywhere.

The user base is exploding underneath this: India crossed **21+ crore (210 million+) demat accounts by late 2025/2026**, up from ~4 crore in FY20. Monthly SIP inflows have grown from ~₹4,000 crore to **over ₹31,000 crore**. Critically, this growth is skewed toward exactly the users your problem statement describes: the share of investors under 30 rose from 22.6% (2019) to **38.4% (Feb 2026)**, and much of the new growth is coming from **tier-2/tier-3 cities** via mobile-first platforms. But activity lags registration hard — of ~12.8 crore registered investors, only ~1.48 crore were actually active as of Feb 2026. That gap between "signed up" and "confidently participating" *is* your problem statement in one stat.

### Existing solutions and their gaps
| Category | Examples | What they solve | Where they fall short |
|---|---|---|---|
| Discount brokers | Zerodha, Groww, Upstox, Angel One | Cheap, fast trade execution | Optimized for *transacting*, not for *understanding risk* or building a coherent plan; minimal personalized guidance |
| Robo-advisors | Kuvera, INDmoney, Scripbox | Automated goal-based investing, portfolio tracking | Often shallow "risk profiling" (a 5-question quiz), weak explainability, limited handling of scattered multi-platform portfolios |
| Portfolio aggregators | INDmoney, smallcase | Consolidate holdings across platforms | Show *what* you own, rarely explain *why* it matters or what to do next in plain language |
| Content/community platforms | social media finance influencers, Telegram tip groups | Accessible, relatable, free | Frequently unreliable, incentive-misaligned, and exactly what the problem statement flags as the *wrong* source of decisions |
| Traditional advisors | Bank RMs, IFAs, PMS providers | Deep personalization, trust | Human advisory still dominates (46%+ share) precisely because trust and clarity are unsolved digitally — expensive, not scalable, inaccessible to smaller-ticket investors |

**The core unmet need:** nobody has cleanly solved *translation* — turning raw market/portfolio data into a plain-language, personalized, risk-aware narrative a non-expert can act on with confidence. Most tools give you data (charts, holdings, NAVs). Very few give you a decision.

### Target audience and pain points
- **First-jobber/student SIP starters (largest growth segment, under-30 = 38%+ of investors):** start SIPs because "everyone says invest," with no real grasp of risk, horizon, or what the money is *for*.
- **Working professionals with fragmented portfolios:** mutual funds in one app, stocks in another, EPF/PPF elsewhere, insurance somewhere else — no unified picture, so no one can tell them if they're actually on track for a goal.
- **Social-media-hype-driven first-timers:** act on influencer stock tips or trending "multibagger" calls rather than personal risk capacity or goals; high regret/churn.
- **Tier-2/3 city new investors:** driving the fastest account growth, often with lower financial literacy, less access to advisors, and a real need for guidance in accessible language.

### Relevant trends and technology enablers
- **Younger, mobile-first, non-metro investor base** — design for regional language, low-friction UX, not desktop dashboards.
- **Rapid SIP growth** shows appetite for automated, low-effort investing — but *step-up* and *goal-linkage* features remain underused, meaning there's room to nudge better behavior, not just execution.
- **AI/LLM-driven personalization** is the clear frontier: using LLMs to explain portfolio risk in plain language, generate personalized nudges, or do spend/goal analysis is currently underexploited by incumbents, who mostly still use static rule-based robo-advisory logic.
- **Open APIs (Account Aggregator framework, broker APIs like Zerodha Kite, Groww API, mutual fund RTAs)** make it realistic to prototype real account-linking/consolidation flows in a hackathon rather than pure mockups.

---

## 2. Execution Plan

### Step-by-step ideation → build flow
1. **Narrow the scope (Hour 0–2):** Do not try to build "a platform for investing, saving, budgeting AND personal finance." Pick **one** user + **one** core moment of confusion (see MVP section). This single decision determines whether your demo feels focused or scattered.
2. **Define the "aha" moment (Hour 2–3):** What's the one screen/interaction that makes a judge go "oh, that's clever"? Design backwards from that moment.
3. **Lock the data source (Hour 3–4):** Decide whether you're using real market data (via free APIs), sample/mock CSVs, or a hybrid. Don't wait until hour 20 to discover your data source doesn't work.
4. **Wireframe before code (Hour 4–6):** Paper or Figma sketch of 3–5 core screens. Get team alignment before anyone opens an IDE.
5. **Build in vertical slices, not layers:** Get one end-to-end flow (input → processing → output) working ugly-but-functional before polishing anything. A working ugly demo beats a beautiful broken one.
6. **Integrate early, integrate often:** merge frontend/backend/AI components every few hours, not once at the end.
7. **Freeze features ~4–6 hours before deadline**, shift entirely to polish, bug-fixing, and rehearsing the pitch.

### 24–36 hour sprint roadmap (adjust proportionally for 48h)
| Time block | Milestone |
|---|---|
| Hr 0–2 | Team kickoff, scope lock, pick MVP angle, assign roles |
| Hr 2–4 | Wireframes, data source finalized, tech stack decided, repo/project setup |
| Hr 4–6 | Core backend/data pipeline skeleton + basic UI shell |
| Hr 6–12 | Build core feature #1 (e.g., risk profiling engine) end-to-end |
| Hr 12–16 | Build core feature #2 (e.g., portfolio consolidation view) |
| Hr 16–20 | Integrate AI/LLM layer for personalized insights/explanations |
| Hr 20–24 | First full end-to-end run-through; bug bash |
| Hr 24–28 | UI polish, empty states, error handling, sample data cleanup |
| Hr 28–30 | Build pitch deck, record backup demo video |
| Hr 30–34 | Rehearse pitch 3+ times, refine storytelling, final bug fixes |
| Hr 34–36 | Buffer, sleep if possible, final checks before presenting |

### Roles for a 4-person team
- **Frontend/UX lead** — owns UI, user flow, visual polish, ensures the "aha moment" screen is flawless.
- **Backend/Data lead** — owns data ingestion (APIs/mock data), portfolio logic, calculations (SIP projections, risk scores).
- **AI/ML lead** — owns the LLM integration: personalized insight generation, plain-language explanations, risk narrative.
- **Product/Pitch lead** — owns scope discipline (says no to feature creep), market research, pitch deck, demo script, timing rehearsals.

*(3-person team: merge Backend and AI roles. 2-person team: one owns frontend+pitch, one owns backend+AI.)*

---

## 3. Minimum Viable Product (MVP)

Pick **one** of these MVP angles — don't attempt all:

**Angle A — Risk-Aware SIP Starter Kit** (best for first-time student investors)
- Short, honest risk-tolerance questionnaire (not just a 5-tick quiz — includes horizon, goal, and loss-tolerance scenarios)
- SIP calculator showing projected growth *and* realistic downside scenarios in plain language
- Plain-language "what this actually means for you" summary generated via LLM, avoiding jargon

**Angle B — Unified Portfolio Clarity Dashboard** (best for professionals with scattered investments)
- Manual/CSV or mock-API import of holdings across 2–3 sources (MF, stocks, EPF)
- Single consolidated view: asset allocation, goal progress, risk concentration
- AI-generated plain-language summary: "You're 70% concentrated in equity, here's what that means if the market drops 15%"

**Angle C — Hype vs. Fundamentals Checker** (best for social-media-driven first-timers)
- User pastes a stock/fund name or a "hot tip" they saw online
- Tool pulls basic fundamentals/volatility data and gives an LLM-generated, balanced explainer: what's driving the hype vs. what the numbers actually show
- Nudges toward goal-based thinking instead of impulse decisions

**MVP feature floor (non-negotiable for the demo):**
1. One clear data input path (even if mocked)
2. One core calculation/analysis engine
3. One AI-generated, personalized, plain-language output
4. A UI clean enough that a judge unfamiliar with finance can follow it in under 2 minutes

**Explicitly out of scope for a hackathon:** real money movement/brokerage integration, regulatory compliance (SEBI registration as an advisor), multi-user auth systems beyond a demo login, production-grade security.

---

## 4. Unique Selling Proposition (USP)

What can make this stand out versus existing robo-advisors and aggregators:
- **Explainability over automation.** Most competitors optimize for "set and forget." Your USP is the opposite: make the *why* visible, in the user's language, at the moment of decision — this directly answers "confidence," which is the stated gap, not just "convenience."
- **Personalized narrative, not generic tips.** LLM-generated insights tailored to the specific user's numbers and goals, not templated advice — this is the underexploited edge since most incumbents still use static rule engines.
- **Regional language / low-literacy friendly framing** — a genuinely differentiated angle given that growth is coming from tier-2/3 cities; even a basic Hindi/regional toggle for key outputs is a strong differentiator in front of judges.
- **"Hype-check" framing (if using Angle C)** directly counters a stated pain point (social media hype) that no major incumbent product addresses head-on.
- **Scalability story:** Account Aggregator (AA) framework integration path, expansion into more asset classes, potential B2B licensing to smaller brokers/advisors who lack a personalization layer.

---

## 5. Execution Perspectives — Tech Stack Options

**Option 1 — Rapid Prototyping Stack (best for beginners, fastest to build)**
- Frontend: React + Tailwind CSS (or plain HTML/CSS/JS if time-constrained)
- Backend: Node.js + Express, or Python + FastAPI
- Data: mock/sample CSV datasets + simple SIP/risk calculation logic in code
- AI layer: Anthropic Claude API or OpenAI API for generating plain-language insights from structured data
- Hosting: Vercel/Netlify (frontend) + Render/Railway (backend)
- *Why:* minimal setup overhead, huge community support, fastest path to a working demo.

**Option 2 — Data-Driven / Real-API Stack (best if team has stronger backend skills)**
- Frontend: React + Recharts/Chart.js for visualizations
- Backend: Python (FastAPI/Flask) for numeric/financial calculations (pandas, numpy)
- Data: real market data via free APIs (e.g., NSE/BSE data feeds, Yahoo Finance API, AMFI NAV data for mutual funds), Account Aggregator sandbox if available
- AI layer: LLM API for narrative generation + a simple rules-based risk-scoring model underneath for transparency
- Database: PostgreSQL or Firebase for storing sample user profiles/portfolios
- *Why:* stronger "this uses real data" credibility with judges, more impressive technically, moderate extra setup time.

**Option 3 — Innovation/Cost-Effective Stack (best for a bold, memorable demo)**
- Frontend: Streamlit or Gradio (extremely fast to build data-heavy interactive UIs, Python-only)
- Backend: same Python process (no separate backend needed)
- AI layer: LLM API + prompt-engineered structured output (JSON) driving dynamic UI elements
- Data: mock data, generated synthetic portfolios for demo realism
- *Why:* lowest engineering overhead, lets a small or less experienced team focus almost entirely on the AI/insight quality and storytelling rather than plumbing — ideal for 2–3 person teams or first-time hackathon participants.

---

## 6. Pitch Deck Outline

1. **Title slide** — Project name, tagline, team names
2. **Problem Statement** — Lead with the stat: only ~1.48 crore of 12.8 crore registered investors are active. Confidence, not access, is the bottleneck.
3. **Market Insights** — India's $171B wealth management market, 84% YoY WealthTech funding growth, under-30 investors now 38%+ of the base — this is a large, underserved, rapidly growing audience.
4. **Solution Overview** — One clear sentence describing what the product does and for whom. One screenshot/GIF of the core "aha" screen.
5. **MVP Details** — What's built and working right now, demoed live (or via backup video).
6. **USP** — Explainability + personalization + accessibility, contrasted directly against Zerodha/Groww/Kuvera-style tools.
7. **Technology Stack** — Which option you chose and why it fit your team/timeline.
8. **Future Roadmap** — Real Account Aggregator integration, regional language expansion, B2B licensing to smaller advisors/brokers, more asset classes.
9. **Team & Roles** — Who built what (judges like seeing real ownership, not a vague "we all did everything").
10. **Closing/Ask slide** — What you'd do with more time, and a clear closing line that echoes your opening stat.

---

## 7. Tips for Beginners to Win

- **The demo is the pitch.** Judges remember what they *saw* work, not what you *said* you built. Rehearse the live demo path until it's boring to you — that's when it's ready.
- **Lead with the human problem, not the tech.** Open with a relatable scenario (a student starting a SIP with zero risk understanding) before any architecture talk.
- **Have a backup video/screen-recording** of your working demo in case of live-demo failure (wifi, crashes) — this alone saves many teams from disaster.
- **Keep scope small and finished, not big and half-built.** Judges consistently reward a polished narrow solution over an ambitious broken one.
- **Numbers make you credible.** Weave 2–3 real market stats into your pitch naturally (like the ones in Section 1) — it signals you understand the problem beyond "we thought this would be cool."
- **Practice your timing.** Most hackathon pitches are 3–5 minutes; rehearse with a timer, not just mentally.
- **Assign one clear "storyteller"** for the pitch even if the whole team is on stage — a single coherent voice beats four people talking over each other.
- **Anticipate the obvious judge question** ("how is this different from Groww/Kuvera/INDmoney?") and have a one-line answer ready — don't let it be improvised.
- **End with a forward-looking line**, not just "thank you" — leave judges with a sense of where this goes next.
