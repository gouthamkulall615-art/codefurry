import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Target,
  ShieldAlert,
  Activity,
  Sparkles,
  TrendingUp,
  CheckSquare,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { PiPulse, PiArrowRight } from "react-icons/pi";
import ThemeToggle from "../components/ThemeToggle";

const FEATURES = [
  {
    id: "goal-alignment",
    icon: Target,
    title: "Goal Alignment",
    tag: "Target Fit",
    tagColor: "bg-banyan-100 dark:bg-banyan-900/30 text-banyan-700 dark:text-banyan-400",
    headline: "Does your SIP actually match your goal?",
    description:
      "Most investors set a SIP amount and hope for the best. Nivesh takes a different approach — it checks if your monthly contribution, current savings, and target timeframe actually add up to your dream corpus. Whether it's a house down-payment, your child's education, or early retirement, Goal Alignment tells you exactly where you stand.",
    bullets: [
      "Calculates the exact SIP required to meet your goal",
      "Shows the gap between your current plan and your target",
      "Suggests realistic adjustments if you're under-invested",
      "Takes inflation into account for long-term goals",
    ],
    gradient: "from-banyan-500/10 to-transparent",
    accentColor: "text-banyan-600 dark:text-banyan-400",
    borderColor: "border-banyan-500/30",
  },
  {
    id: "risk-reality",
    icon: ShieldAlert,
    title: "Risk Reality",
    tag: "Drawdown Proof",
    tagColor: "bg-kumkum-100 dark:bg-kumkum-900/30 text-kumkum-700 dark:text-kumkum-400",
    headline: "What if markets crash 20% tomorrow?",
    description:
      "A 20% market crash is not a rare event — it has happened multiple times in the last two decades. Most investors panic-sell at exactly the wrong time, permanently destroying their wealth. Risk Reality simulates how your specific portfolio and SIP plan would fare during a drawdown, and whether you'd actually have the stomach to stay invested.",
    bullets: [
      "Simulates real-world drawdown scenarios (20%, 35%, 50%)",
      "Measures how long your portfolio takes to recover",
      "Checks if your asset mix is panic-proof",
      "Recommends rebalancing if your risk is misaligned",
    ],
    gradient: "from-kumkum-500/10 to-transparent",
    accentColor: "text-kumkum-600 dark:text-kumkum-400",
    borderColor: "border-kumkum-500/30",
  },
  {
    id: "sip-health",
    icon: Activity,
    title: "SIP Health",
    tag: "Sustainability",
    tagColor: "bg-marigold-100 dark:bg-marigold-900/30 text-marigold-700 dark:text-marigold-400",
    headline: "Is your SIP amount sustainable for the long run?",
    description:
      "Committing ₹15,000/month sounds great — until an EMI increases or a medical emergency hits. SIP Health measures whether your monthly commitment is truly affordable based on your income, existing obligations, and emergency buffer. A SIP you can't maintain is worse than no SIP at all.",
    bullets: [
      "Calculates affordability as a % of your take-home income",
      "Flags SIPs that could disrupt your monthly cash flow",
      "Suggests the optimal SIP range for your income bracket",
      "Accounts for annual income growth and expense inflation",
    ],
    gradient: "from-marigold-500/10 to-transparent",
    accentColor: "text-marigold-600 dark:text-marigold-400",
    borderColor: "border-marigold-500/30",
  },
  {
    id: "personalized-insights",
    icon: Sparkles,
    title: "Personalized Insights",
    tag: "Smart Engine",
    tagColor: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
    headline: "Advice that's actually about you, not just averages.",
    description:
      "Generic financial advice ignores your unique situation. Nivesh's AI engine analyzes your goal, risk tolerance, income, and existing portfolio to generate insights that are specific to your trade-offs. Should you increase your SIP by ₹2,000 or extend your horizon by 2 years? We tell you exactly which move gives you the most bang for the buck.",
    bullets: [
      "AI-generated insights based on your specific inputs",
      "Trade-off analysis: SIP amount vs. investment horizon",
      "Bias-free — no product recommendations, just math",
      "Plain-English explanations with no jargon",
    ],
    gradient: "from-blue-500/10 to-transparent",
    accentColor: "text-blue-600 dark:text-blue-400",
    borderColor: "border-blue-500/30",
  },
  {
    id: "scenario-analysis",
    icon: TrendingUp,
    title: "Scenario Analysis",
    tag: "Monte Carlo",
    tagColor: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400",
    headline: "See your wealth across 1,000 possible futures.",
    description:
      "The future is uncertain — but that doesn't mean you should plan blindly. Nivesh runs 1,000 Monte Carlo simulations using real market return distributions to show you the realistic range of your final wealth. Instead of one optimistic number, you'll see the best case, worst case, and most likely outcome for your SIP.",
    bullets: [
      "1,000 simulations using real market return distributions",
      "Shows P10 (pessimistic), P50 (likely), P90 (optimistic) outcomes",
      "Stress-tests against both bull runs and prolonged bear markets",
      "Helps set realistic expectations so you don't panic or over-celebrate",
    ],
    gradient: "from-purple-500/10 to-transparent",
    accentColor: "text-purple-600 dark:text-purple-400",
    borderColor: "border-purple-500/30",
  },
  {
    id: "clear-decisions",
    icon: CheckSquare,
    title: "Clear Decisions",
    tag: "Zero Jargon",
    tagColor: "bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400",
    headline: "Turn financial complexity into plain-English actions.",
    description:
      "Financial planning is full of confusing numbers, ratios, and percentages that most people don't know how to act on. Nivesh translates all your analysis results into clear, prioritized, actionable steps — like 'Increase your SIP by ₹3,000' or 'Reduce equity allocation to 60%'. No guesswork, no jargon, just a clear next move.",
    bullets: [
      "Converts complex analysis into 3–5 concrete actions",
      "Prioritized by impact — highest leverage moves first",
      "Updates dynamically as your inputs change",
      "Designed to be shared with your financial advisor",
    ],
    gradient: "from-teal-500/10 to-transparent",
    accentColor: "text-teal-600 dark:text-teal-400",
    borderColor: "border-teal-500/30",
  },
];

export default function FeaturesPage() {
  const location = useLocation();

  // Scroll to hash on page load
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-paper-50 dark:bg-ink-950 text-ink-900 dark:text-paper-50 transition-colors">

      {/* ── Header ── */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 dark:border-white/10 bg-paper-50/80 dark:bg-ink-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-ink-900 dark:text-paper-50 group focus:outline-none">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-ink-900 dark:bg-ink-800 text-marigold-500 transition-transform group-hover:rotate-12">
              <PiPulse className="text-xl" />
            </div>
            <span className="text-xl font-bold tracking-tight">Nivesh</span>
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              to="/questionnaire"
              className="flex items-center gap-1.5 rounded-full bg-marigold-500 px-4 py-2 text-sm font-semibold text-ink-900 hover:bg-marigold-400 transition-colors"
            >
              Start check-in <ArrowRight className="text-sm" />
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="py-12 sm:py-16 border-b border-slate-200/60 dark:border-white/10 relative overflow-hidden">
        {/* Background Subtle Radial Gradient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-marigold-500/10 dark:bg-marigold-500/5 blur-3xl pointer-events-none rounded-full" />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Top Navigation & Category Badge */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-6">
            <Link
              to="/"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200/80 dark:border-white/10 bg-paper-50/80 dark:bg-ink-900/80 px-3.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-marigold-600 dark:hover:text-marigold-400 hover:border-marigold-500/40 transition-all cursor-pointer"
            >
              <ArrowLeft className="text-sm" /> Back to Home
            </Link>
            <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-paper-100 dark:bg-ink-900 border border-slate-200 dark:border-white/10 px-3.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              Intelligent SIP Engine
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight max-w-3xl mx-auto">
            Everything Nivesh can do <span className="text-marigold-500">for your SIP.</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
            Six intelligent modules that evaluate drawdown risks, goal fit, and compounding trajectory.
          </p>

          {/* Quick Feature Badges Row to fill left & right space */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 max-w-3xl mx-auto">
            <a href="#goal-alignment" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-paper-50/80 dark:bg-ink-900/80 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-marigold-500/50 hover:text-marigold-600 dark:hover:text-marigold-400 transition-all cursor-pointer">
              <Target className="text-xs shrink-0 text-banyan-500" />
              <span>Goal Alignment</span>
            </a>
            <a href="#risk-reality" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-paper-50/80 dark:bg-ink-900/80 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-marigold-500/50 hover:text-marigold-600 dark:hover:text-marigold-400 transition-all cursor-pointer">
              <ShieldAlert className="text-xs shrink-0 text-kumkum-500" />
              <span>Risk Reality</span>
            </a>
            <a href="#sip-health" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-paper-50/80 dark:bg-ink-900/80 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-marigold-500/50 hover:text-marigold-600 dark:hover:text-marigold-400 transition-all cursor-pointer">
              <Activity className="text-xs shrink-0 text-marigold-500" />
              <span>SIP Health</span>
            </a>
            <a href="#personalized-insights" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-paper-50/80 dark:bg-ink-900/80 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-marigold-500/50 hover:text-marigold-600 dark:hover:text-marigold-400 transition-all cursor-pointer">
              <Sparkles className="text-xs shrink-0 text-blue-500" />
              <span>AI Insights</span>
            </a>
            <a href="#scenario-analysis" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-paper-50/80 dark:bg-ink-900/80 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-marigold-500/50 hover:text-marigold-600 dark:hover:text-marigold-400 transition-all cursor-pointer">
              <TrendingUp className="text-xs shrink-0 text-purple-500" />
              <span>Scenario Analysis</span>
            </a>
            <a href="#clear-decisions" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-paper-50/80 dark:bg-ink-900/80 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-marigold-500/50 hover:text-marigold-600 dark:hover:text-marigold-400 transition-all cursor-pointer">
              <CheckSquare className="text-xs shrink-0 text-teal-500" />
              <span>Clear Decisions</span>
            </a>
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              to="/questionnaire"
              className="inline-flex items-center gap-2 rounded-full bg-marigold-500 px-7 py-3.5 text-sm font-semibold text-ink-900 hover:bg-marigold-400 transition-all hover:scale-105 shadow-lg cursor-pointer"
            >
              Start your check-in <PiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Feature Sections ── */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
        {FEATURES.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <section
              key={feature.id}
              id={feature.id}
              className={`scroll-mt-24 flex flex-col ${idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 lg:gap-16 items-center`}
            >
              {/* Visual card */}
              <div className={`w-full lg:w-5/12 shrink-0`}>
                <div className={`relative rounded-3xl border ${feature.borderColor} bg-paper-50 dark:bg-ink-900 p-10 shadow-xl overflow-hidden`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-60`} />
                  <div className="relative z-10 flex flex-col items-start gap-5">
                    {/* Title + Icon on same line */}
                    <div className="flex items-center justify-between w-full gap-3">
                      <h3 className="text-2xl font-bold text-ink-900 dark:text-paper-50">{feature.title}</h3>
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-paper-100 dark:bg-ink-800 border border-slate-200/60 dark:border-white/10 shadow-sm">
                        <Icon className={`text-3xl ${feature.accentColor}`} />
                      </div>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${feature.tagColor}`}>
                      {feature.tag}
                    </span>
                    <ul className="space-y-2.5 w-full">
                      {feature.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                          <span className={`mt-0.5 shrink-0 text-base ${feature.accentColor}`}>✓</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="w-full lg:w-7/12">
                <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${feature.accentColor}`}>
                  Feature {String(idx + 1).padStart(2, "0")}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900 dark:text-paper-50 leading-snug">
                  {feature.headline}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
                <Link
                  to="/questionnaire"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink-900 dark:bg-paper-50 px-6 py-3 text-sm font-semibold text-paper-50 dark:text-ink-900 hover:scale-105 transition-all shadow-sm"
                >
                  Try it now <PiArrowRight />
                </Link>
              </div>
            </section>
          );
        })}
      </div>

      {/* ── Final CTA ── */}
      <section className="border-t border-slate-200/80 dark:border-white/10 py-24">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-900 dark:text-paper-50">
            Ready to check your SIP's reality?
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            Takes under 3 minutes. No account needed. 100% private.
          </p>
          <Link
            to="/questionnaire"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-marigold-500 px-8 py-4 text-base font-semibold text-ink-900 hover:bg-marigold-400 transition-all hover:scale-105 shadow-lg"
          >
            Start your check-in <PiArrowRight className="text-lg" />
          </Link>
        </div>
      </section>
    </div>
  );
}
