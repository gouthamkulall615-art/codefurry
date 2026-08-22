import { useState, useMemo, useEffect, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  PiTrendUp,
  PiArrowLeft,
  PiArrowRight,
  PiShieldCheck,
  PiSparkle,
  PiArrowCounterClockwise,
  PiPulse,
  PiTarget,
  PiDiceFive,
  PiInfo,
  PiCheck,
  PiSliders,
  PiHourglass,
  PiCoins,
  PiLightning,
  PiX,
} from "react-icons/pi";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { cn } from "../lib/utils";
import { useTheme } from "../lib/ThemeContext";
import ThemeToggle from "../components/ThemeToggle";
import {
  calculateSipProjection,
  calculateReverseSipProjection,
  formatINR,
  calculateTotalInvested,
} from "../lib/sipCalculator";
import { runMonteCarloSimulation } from "../lib/monteCarloSimulator";
import { generateNarrative } from "../lib/narrativeGenerator";
import { calculatePlanAlternatives } from "../lib/planOptimizer";
import { computeRiskProfile } from "../lib/riskProfiler";
import MilestoneTimeline from "../components/MilestoneTimeline";


/**
 * Themed custom tooltip for deterministic 2-line chart
 */
function SimpleTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  // Deduplicate by dataKey — Area + Line sharing the same dataKey both appear
  // in `payload` by default; only show each series once.
  const seen = new Set();
  const uniquePayload = payload.filter((p) => {
    if (!p.dataKey || seen.has(p.dataKey)) return false;
    seen.add(p.dataKey);
    return true;
  });

  return (
    <div className="rounded-xl border border-slate-200 bg-paper-100/95 px-3.5 py-2.5 shadow-card backdrop-blur-md dark:border-ink-600 dark:bg-ink-700/95 dark:shadow-card-dark text-xs">
      <p className="mb-1.5 font-semibold text-slate-500 dark:text-paper-100/60">
        Year {label}
      </p>
      {uniquePayload.map((p) => {
        const isBest = p.dataKey === "best";
        const color = isBest ? "#2F6F5E" : "#C1503F";
        return (
          <div key={p.dataKey} className="flex items-center gap-2 py-0.5">
            <span
              className="inline-block h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: color }}
            />
            <span className="text-slate-600 dark:text-paper-100/80 font-normal">
              {isBest ? "Best case" : "Downside"}:
            </span>
            <span className="font-semibold text-ink-900 dark:text-paper-50 tabular-nums">
              {formatINR(p.value)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Themed custom tooltip for Monte Carlo Fan Chart showing all 5 percentiles
 */
function MonteCarloTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const point = payload[0]?.payload;
  if (!point) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-paper-100/95 px-3.5 py-2.5 shadow-card backdrop-blur-md dark:border-ink-600 dark:bg-ink-700/95 dark:shadow-card-dark text-xs min-w-[200px]">
      <p className="mb-1.5 font-semibold text-slate-500 dark:text-paper-100/60">
        Year {label}
      </p>
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-4 text-slate-600 dark:text-paper-100/80">
          <span className="font-normal">90th percentile:</span>
          <span className="font-semibold text-ink-900 dark:text-paper-50 tabular-nums">
            {formatINR(point.p90)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 text-slate-600 dark:text-paper-100/80">
          <span className="font-normal">75th percentile:</span>
          <span className="font-semibold text-ink-900 dark:text-paper-50 tabular-nums">
            {formatINR(point.p75)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 text-[#2F6F5E] dark:text-banyan-400 font-semibold py-0.5 border-y border-slate-200/50 dark:border-ink-600/50">
          <span>Median (50th):</span>
          <span className="font-semibold tabular-nums">{formatINR(point.p50)}</span>
        </div>
        <div className="flex items-center justify-between gap-4 text-slate-600 dark:text-paper-100/80">
          <span className="font-normal">25th percentile:</span>
          <span className="font-semibold text-ink-900 dark:text-paper-50 tabular-nums">
            {formatINR(point.p25)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 text-slate-600 dark:text-paper-100/80">
          <span className="font-normal">10th percentile:</span>
          <span className="font-semibold text-ink-900 dark:text-paper-50 tabular-nums">
            {formatINR(point.p10)}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Results — the "aha moment" screen (§3.4).
 * Supports forward SIP projections, reverse goal planning, Monte Carlo probability fan chart,
 * and "Fix My Plan" actionable scenario optimization.
 */
export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Chart view mode: "simple" | "fan"
  const [chartView, setChartView] = useState("simple");

  // Selected preview lever for "Fix My Plan": null | 'sip' | 'horizon' | 'target'
  const [previewLever, setPreviewLever] = useState(null);
  const [appliedFeedback, setAppliedFeedback] = useState("");

  // 1. Manage active plan in state so "Apply this change" works seamlessly
  const [answers, setAnswers] = useState(() => {
    if (location.state && Object.keys(location.state).length > 0) {
      return location.state;
    }
    try {
      const stored = localStorage.getItem("nivesh_sip_answers");
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Failed to parse stored answers", e);
    }
    return null;
  });

  // 2. Redirect to questionnaire if no answers exist
  useEffect(() => {
    if (!answers) {
      navigate("/questionnaire", { replace: true });
    }
  }, [answers, navigate]);

  const isReverse = answers?.mode === "reverse";

  const [stepUpEnabled, setStepUpEnabled] = useState(false);
  const stepUpPct = stepUpEnabled ? 0.10 : 0;

  // 3. Deterministic SIP calculation
  const {
    points: simplePoints,
    bestFinal,
    downsideFinal,
    requiredSipBest,
    requiredSipDownside,
  } = useMemo(() => {
    if (!answers) {
      return {
        points: [],
        bestFinal: 0,
        downsideFinal: 0,
        requiredSipBest: 0,
        requiredSipDownside,
      };
    }
    const params = { ...answers, stepUpPct };
    return isReverse
      ? calculateReverseSipProjection(params)
      : calculateSipProjection(params);
  }, [answers, isReverse, stepUpPct]);

  const flatBestFinal = useMemo(() => {
    if (!answers) return 0;
    const params = { ...answers, stepUpPct: 0 };
    const res = isReverse
      ? calculateReverseSipProjection(params)
      : calculateSipProjection(params);
    return res.bestFinal;
  }, [answers, isReverse]);

  const stepUpPremium = Math.max(0, bestFinal - flatBestFinal);

  // Derived effective monthly amount
  const effectiveMonthly = useMemo(() => {
    if (!answers) return 5000;
    return isReverse
      ? (requiredSipBest || answers.monthlyAmount || 5000)
      : (answers.monthlyAmount || 5000);
  }, [answers, isReverse, requiredSipBest]);

  // 4. Deterministic Plain-Language Narrative
  const narrative = useMemo(() => {
    if (!answers) return "";
    return generateNarrative({
      mode: answers.mode,
      goalLabel: answers.goalLabel,
      years: answers.years,
      riskLanguage: answers.riskLanguage,
      bestFinal,
      downsideFinal,
      goalAmount: answers.goalAmount,
      monthlyAmount: effectiveMonthly,
      requiredSipBest,
      requiredSipDownside,
    });
  }, [answers, effectiveMonthly, bestFinal, downsideFinal, requiredSipBest, requiredSipDownside]);

  // ── Multi-Factor Risk Assessment ──
  const riskAssessment = useMemo(() => {
    if (answers?.riskBreakdown && answers?.riskScore !== undefined) {
      return {
        score: answers.riskScore,
        category: answers.riskProfile || "moderate",
        breakdown: answers.riskBreakdown,
        explanation: answers.riskExplanation || "",
      };
    }
    return computeRiskProfile(answers || {});
  }, [answers]);

  // Derived return & volatility from risk profile
  const { meanReturn, volatility } = useMemo(() => {
    const category = riskAssessment?.category || answers?.riskProfile || "moderate";
    if (category === "conservative") {
      return { meanReturn: 0.08, volatility: 0.08 };
    } else if (category === "aggressive") {
      return { meanReturn: 0.14, volatility: 0.20 };
    }
    return { meanReturn: 0.12, volatility: 0.15 };
  }, [riskAssessment?.category, answers?.riskProfile]);

  // 4. Monte Carlo Simulation (memoized on questionnaire inputs)
  const monteCarloData = useMemo(() => {
    if (!answers) {
      return { points: [], finalValues: [], probabilityOfSuccess: null };
    }

    return runMonteCarloSimulation({
      monthlyAmount: effectiveMonthly,
      years: answers.years || 5,
      meanReturn,
      volatility,
      simulations: 1000,
      goalAmount: answers.goalAmount,
      stepUpPct,
    });
  }, [answers, effectiveMonthly, meanReturn, volatility, stepUpPct]);

  // Transform Monte Carlo points into stacked band widths for Recharts
  const fanChartData = useMemo(() => {
    return monteCarloData.points.map((p) => ({
      ...p,
      band10_90: Math.max(0, p.p90 - p.p10),
      band25_75: Math.max(0, p.p75 - p.p25),
    }));
  }, [monteCarloData.points]);

  const probPercent = useMemo(() => {
    if (monteCarloData.probabilityOfSuccess === null || monteCarloData.probabilityOfSuccess === undefined) {
      return 80;
    }
    return Math.round(monteCarloData.probabilityOfSuccess * 100);
  }, [monteCarloData.probabilityOfSuccess]);

  // 5. "Fix My Plan" Optimization Alternatives (memoized)
  const alternatives = useMemo(() => {
    if (!answers || !answers.goalAmount) return null;

    return calculatePlanAlternatives({
      monthlyAmount: effectiveMonthly,
      years: answers.years || 5,
      goalAmount: answers.goalAmount,
      meanReturn,
      volatility,
      simulations: 1000,
      currentProbability: monteCarloData.probabilityOfSuccess,
      stepUpPct,
    });
  }, [answers, effectiveMonthly, meanReturn, volatility, monteCarloData.probabilityOfSuccess, stepUpPct]);

  // Derived investment breakdown values for Donut Chart
  const totalPrincipal = useMemo(() => {
    if (!answers) return 0;
    return calculateTotalInvested(effectiveMonthly, (answers.years || 5) * 12, stepUpPct);
  }, [answers, effectiveMonthly, stepUpPct]);

  const bestReturns = useMemo(() => {
    return Math.max(0, bestFinal - totalPrincipal);
  }, [bestFinal, totalPrincipal]);

  const pieData = useMemo(() => {
    const principalColor = isDark ? "#475569" : "#94A3B8"; // slate-600 vs slate-400
    return [
      { name: "Principal Invested", value: totalPrincipal, color: principalColor },
      { name: "Estimated Earnings", value: bestReturns, color: "#2F6F5E" },
    ];
  }, [totalPrincipal, bestReturns, isDark]);

  // Handler to apply a suggested change to the active plan
  const handleApplyChange = useCallback(
    (leverType) => {
      if (!alternatives || !answers) return;

      let updated = { ...answers };
      let feedbackText = "";

      if (leverType === "sip") {
        const newSip = alternatives.increaseSip.newValue;
        updated.monthlyAmount = newSip;
        if (updated.mode === "reverse") {
          updated.mode = "forward";
        }
        feedbackText = `Monthly SIP updated to ${formatINR(newSip)}/mo!`;
      } else if (leverType === "horizon") {
        const newYears = alternatives.extendHorizon.newValue;
        updated.years = newYears;
        feedbackText = `Horizon extended to ${newYears} years!`;
      } else if (leverType === "target") {
        const newGoal = alternatives.reduceTarget.newValue;
        updated.goalAmount = newGoal;
        feedbackText = `Target adjusted to ${formatINR(newGoal)}!`;
      }

      try {
        localStorage.setItem("nivesh_sip_answers", JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to persist updated plan", e);
      }

      setAnswers(updated);
      setPreviewLever(null);
      setAppliedFeedback(feedbackText);

      setTimeout(() => {
        setAppliedFeedback("");
      }, 4000);
    },
    [alternatives, answers]
  );

  if (!answers) {
    return null;
  }

  const targetYear = new Date().getFullYear() + (answers.years || 5);

  /* Dynamic theme-aware colors */
  const gridColor = isDark ? "rgba(239,235,226,0.08)" : "#E2E1DC";
  const axisTextColor = isDark ? "rgba(239,235,226,0.45)" : "#6B7280";
  const dotStroke = isDark ? "#2A2F4C" : "#EFEBE2";

  // Selected lever details for the preview modal
  const activePreviewData = previewLever
    ? previewLever === "sip"
      ? alternatives?.increaseSip
      : previewLever === "horizon"
        ? alternatives?.extendHorizon
        : alternatives?.reduceTarget
    : null;

  return (
    <div className="min-h-dvh bg-paper-50 dark:bg-ink-900 transition-colors">
      {/* ── Top bar ── */}
      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-ink-900 transition-colors hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50 dark:hover:bg-ink-700 print:hidden"
          >
            <PiArrowLeft className="text-sm" />
            <span>Back</span>
          </Link>
          <Link to="/" className="flex items-center gap-2.5 text-ink-900 dark:text-paper-50 group print:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-ink-900 dark:bg-ink-800 border border-slate-200/20 dark:border-white/10 text-marigold-500 shadow-sm transition-transform group-hover:rotate-12">
              <PiPulse className="text-xl" />
            </div>
            <span className="text-xl font-bold tracking-tight">Nivesh</span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-ink-800 dark:bg-white dark:text-ink-900 dark:hover:bg-paper-100 print:hidden"
          >
            Export PDF
          </button>
          <ThemeToggle className="border border-slate-200 text-slate-500 hover:text-ink-900 hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50/60 dark:hover:text-paper-50 dark:hover:bg-ink-700 print:hidden" />
        </div>
      </header>

      {/* ── Floating Applied Toast Feedback ── */}
      {appliedFeedback && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-banyan-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xl animate-slide-up">
          <PiCheck className="text-base" />
          <span>{appliedFeedback}</span>
        </div>
      )}

      {/* ── Content ── */}
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink-900 dark:text-paper-50">
              {isReverse ? "Target Goal Plan, calculated" : "Your SIP, honestly assessed"}
            </h1>
            <p className="mt-1.5 text-sm font-normal text-slate-500 dark:text-paper-100/50">
              {isReverse
                ? `Here's what it takes to reach ${formatINR(answers.goalAmount)} in ${answers.years} years.`
                : "Here's what the numbers say about your plan."}
            </p>
          </div>

          <Link
            to="/investor-twin"
            state={answers}
            className="inline-flex items-center gap-2 rounded-full border border-marigold-500/40 bg-marigold-500/10 px-4 py-2 text-xs font-semibold text-marigold-600 dark:text-marigold-400 transition-all hover:bg-marigold-500/20 hover:scale-[1.02] shrink-0 self-start sm:self-auto shadow-sm"
          >
            <PiSparkle className="text-sm" />
            <span>Meet your Investor Twin</span>
            <PiArrowRight className="text-xs" />
          </Link>
        </div>

        {/* ── Stat Chips ── */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          {/* Best case / Good Market Chip */}
          <div
            className="animate-slide-up flex items-start gap-3.5 rounded-2xl bg-paper-100 p-4.5 sm:p-5 shadow-card dark:bg-ink-700 dark:shadow-card-dark min-w-0"
            style={{ animationDelay: "100ms" }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-banyan-600/10 text-banyan-600">
              <PiTrendUp className="text-xl shrink-0" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 truncate dark:text-paper-100/50">
                {isReverse ? "In a good market" : "Best case"}
              </p>
              <p
                className="mt-1 text-xl sm:text-[clamp(1.15rem,1.8vw,1.5rem)] font-semibold text-ink-900 dark:text-paper-50 tabular-nums tracking-tight truncate leading-tight"
                title={isReverse ? `${formatINR(requiredSipBest)}/mo` : formatINR(bestFinal)}
              >
                {isReverse ? `${formatINR(requiredSipBest)}/mo` : formatINR(bestFinal)}
              </p>
              <p className="mt-1 text-xs font-normal text-slate-500 truncate dark:text-paper-100/50">
                {isReverse ? `at ${Math.round(answers.bestRate * 100)}% return` : `by ${targetYear}`}
              </p>
            </div>
          </div>

          {/* Downside / Bad Market Chip */}
          <div
            className="animate-slide-up flex items-start gap-3.5 rounded-2xl bg-paper-100 p-4.5 sm:p-5 shadow-card dark:bg-ink-700 dark:shadow-card-dark min-w-0"
            style={{ animationDelay: "200ms" }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-kumkum-500/10 text-kumkum-500">
              <PiShieldCheck className="text-xl shrink-0" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 truncate dark:text-paper-100/50">
                {isReverse ? "Even in bad years" : "Even in bad years"}
              </p>
              <p
                className="mt-1 text-xl sm:text-[clamp(1.15rem,1.8vw,1.5rem)] font-semibold text-ink-900 dark:text-paper-50 tabular-nums tracking-tight truncate leading-tight"
                title={isReverse ? `${formatINR(requiredSipDownside)}/mo` : formatINR(downsideFinal)}
              >
                {isReverse ? `${formatINR(requiredSipDownside)}/mo` : formatINR(downsideFinal)}
              </p>
              <p className="mt-1 text-xs font-normal text-slate-500 truncate dark:text-paper-100/50">
                {isReverse ? `at ${Math.round(answers.downsideRate * 100)}% return` : "plan still holds up"}
              </p>
            </div>
          </div>

          {/* Target Goal Chip */}
          <div
            className="animate-slide-up flex items-start gap-3.5 rounded-2xl bg-paper-100 p-4.5 sm:p-5 shadow-card dark:bg-ink-700 dark:shadow-card-dark min-w-0"
            style={{ animationDelay: "300ms" }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-marigold-500/10 text-marigold-600">
              <PiTarget className="text-xl shrink-0" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 truncate dark:text-paper-100/50">
                {isReverse ? "Target Goal" : "Your target"}
              </p>
              <p
                className="mt-1 text-xl sm:text-[clamp(1.15rem,1.8vw,1.5rem)] font-semibold text-ink-900 dark:text-paper-50 tabular-nums tracking-tight truncate leading-tight"
                title={formatINR(answers.goalAmount)}
              >
                {formatINR(answers.goalAmount)}
              </p>
              <p
                className="mt-1 text-xs font-normal text-slate-500 truncate dark:text-paper-100/50"
                title={isReverse ? `${answers.years} yrs • ${answers.goalLabel}` : answers.goalLabel}
              >
                {isReverse ? `in ${answers.years} yrs (${answers.goalLabel})` : answers.goalLabel}
              </p>
            </div>
          </div>
        </div>

        {/* ── Probability of Success Callout ── */}
        {monteCarloData.probabilityOfSuccess !== null && (
          <div
            className="animate-slide-up mt-6 rounded-2xl bg-paper-100 p-5 shadow-card dark:bg-ink-700 dark:shadow-card-dark sm:p-6 border border-banyan-600/20"
            style={{ animationDelay: "350ms" }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-banyan-600/10 text-banyan-600">
                  <PiDiceFive className="text-2xl shrink-0" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-paper-100/50">
                      Estimated Goal Probability
                    </h3>

                    {/* Information tooltip */}
                    <div className="relative inline-flex items-center group">
                      <button
                        type="button"
                        aria-label="Simulation methodology information"
                        className="inline-flex items-center gap-1 rounded-full bg-paper-50 dark:bg-ink-800 px-2 py-0.5 text-[10px] font-medium text-slate-500 hover:text-ink-900 dark:text-paper-100/60 dark:hover:text-paper-50 border border-slate-200 dark:border-ink-600 transition-colors focus:outline-none focus:ring-1 focus:ring-marigold-500"
                      >
                        <PiInfo className="text-xs" />
                        <span>Simulation-based</span>
                      </button>

                      <div className="pointer-events-none absolute left-0 top-full mt-1.5 z-20 w-64 rounded-xl border border-slate-200 bg-paper-50 p-3 text-xs font-normal leading-relaxed text-ink-700 opacity-0 shadow-lg transition-all group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto dark:border-ink-600 dark:bg-ink-800 dark:text-paper-100/80">
                        This estimate is based on simulated annual returns using the selected return and volatility assumptions. Actual market outcomes can differ.
                      </div>
                    </div>
                  </div>

                  <p className="mt-1 text-xs font-normal text-slate-500 dark:text-paper-100/50">
                    Based on 1,000 simulated market scenarios
                  </p>
                </div>
              </div>

              <div className="flex items-baseline gap-2 sm:text-right self-end sm:self-center shrink-0">
                <span className="text-3xl sm:text-4xl font-semibold text-banyan-600 dark:text-banyan-400 tabular-nums">
                  {probPercent}%
                </span>
                <span className="text-xs font-normal text-slate-500 dark:text-paper-100/50">
                  estimated probability
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════
            Chart Card with View Toggle (Simple vs Fan)
            ════════════════════════════════════════════════ */}
        <div
          className="animate-slide-up mt-8 overflow-hidden rounded-2xl bg-paper-100 p-5 shadow-card sm:p-6 dark:bg-ink-700 dark:shadow-card-dark"
          style={{ animationDelay: "400ms" }}
        >
          {/* Header with View Toggle */}
          <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-ink-900 dark:text-paper-50">
                {chartView === "fan"
                  ? "Monte Carlo Probability Range"
                  : isReverse
                    ? "Goal Projection"
                    : "Growth Projection"}
              </h2>
              <p className="text-xs font-normal text-slate-500 dark:text-paper-100/50">
                {chartView === "fan"
                  ? "Distribution of outcomes across 1,000 market paths"
                  : isReverse
                    ? `Projection to reach ${formatINR(answers.goalAmount)} in ${answers.years} yrs`
                    : `Monthly SIP of ${formatINR(effectiveMonthly)} over ${answers.years} years`}
              </p>
            </div>

            {/* Toggle Pills */}
            <div className="inline-flex rounded-full border border-slate-200 p-0.5 bg-paper-50 dark:border-ink-600 dark:bg-ink-800 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setChartView("simple")}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold transition-all",
                  chartView === "simple"
                    ? "bg-marigold-500 text-ink-900 shadow-sm"
                    : "text-slate-500 hover:text-ink-900 dark:text-paper-100/60 dark:hover:text-paper-50"
                )}
              >
                Simple projection
              </button>
              <button
                type="button"
                onClick={() => setChartView("fan")}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold transition-all",
                  chartView === "fan"
                    ? "bg-marigold-500 text-ink-900 shadow-sm"
                    : "text-slate-500 hover:text-ink-900 dark:text-paper-100/60 dark:hover:text-paper-50"
                )}
              >
                Probability range
              </button>
            </div>
          </div>

          {/* Step-Up Toggle & Compounding Premium */}
          <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-paper-50/50 dark:bg-ink-800/50 rounded-xl p-3 border border-slate-200/50 dark:border-ink-600/30">
            <div className="flex items-center gap-3">
              <input
                id="stepup-toggle"
                type="checkbox"
                checked={stepUpEnabled}
                onChange={(e) => setStepUpEnabled(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-marigold-500 focus:ring-marigold-500 dark:border-ink-600 dark:bg-ink-800 cursor-pointer"
              />
              <label htmlFor="stepup-toggle" className="text-xs font-semibold text-ink-900 dark:text-paper-50 cursor-pointer select-none">
                Step-up SIP by 10% every year
              </label>
            </div>
            {stepUpEnabled && stepUpPremium > 0 && (
              <span className="text-[11px] font-semibold text-banyan-600 dark:text-banyan-400 bg-banyan-600/10 px-2.5 py-0.5 rounded-full animate-fade-in">
                Compounding Premium: +{formatINR(stepUpPremium)} corpus
              </span>
            )}
          </div>

          {/* Legend */}
          {chartView === "simple" ? (
            <div className="mb-3 flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2F6F5E]" />
                <span className="text-slate-600 dark:text-paper-100/70 font-medium">
                  {isReverse
                    ? `Best case (${formatINR(requiredSipBest)}/mo)`
                    : `Best case (${Math.round(answers.bestRate * 100)}%)`}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-0.5 w-3 border-t-2 border-dashed border-[#C1503F]" />
                <span className="text-slate-600 dark:text-paper-100/70 font-medium">
                  {isReverse
                    ? `Downside (${formatINR(requiredSipDownside)}/mo)`
                    : `Downside (${Math.round(answers.downsideRate * 100)}%)`}
                </span>
              </div>
            </div>
          ) : (
            <div className="mb-3 flex flex-wrap items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2F6F5E]" />
                <span className="text-slate-600 dark:text-paper-100/70 font-medium">
                  Median (50th percentile)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-3 rounded-sm bg-[#2F6F5E]/30" />
                <span className="text-slate-600 dark:text-paper-100/70 font-medium">
                  Likely (25th–75th %)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-3 rounded-sm bg-[#2F6F5E]/15" />
                <span className="text-slate-600 dark:text-paper-100/70">
                  Wider Range (10th–90th %)
                </span>
              </div>
            </div>
          )}

          {/* Chart Rendering Area */}
          <div className="h-72 w-full pt-2 md:h-80">
            <ResponsiveContainer width="100%" height="100%">
              {chartView === "simple" ? (
                <ComposedChart
                  data={simplePoints}
                  margin={{ top: 16, right: 16, left: -8, bottom: 4 }}
                >
                  <defs>
                    <linearGradient id="bestGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="#2F6F5E"
                        stopOpacity={isDark ? 0.25 : 0.18}
                      />
                      <stop offset="100%" stopColor="#2F6F5E" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="downGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="#C1503F"
                        stopOpacity={isDark ? 0.2 : 0.12}
                      />
                      <stop offset="100%" stopColor="#C1503F" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="2 6"
                    vertical={false}
                    stroke={gridColor}
                  />
                  <XAxis
                    dataKey="year"
                    tick={{
                      fontSize: 10,
                      fontFamily: "'Inter', -apple-system, sans-serif",
                      fill: axisTextColor,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(v) => formatINR(v, { compact: true })}
                    tick={{
                      fontSize: 10,
                      fontFamily: "'Inter', -apple-system, sans-serif",
                      fill: axisTextColor,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Area
                    key="simple-area-best"
                    type="monotone"
                    dataKey="best"
                    stroke="none"
                    fill="url(#bestGrad)"
                  />
                  <Area
                    key="simple-area-downside"
                    type="monotone"
                    dataKey="downside"
                    stroke="none"
                    fill="url(#downGrad)"
                  />

                  <Line
                    key="simple-line-best"
                    type="monotone"
                    dataKey="best"
                    name="Best case"
                    stroke="#2F6F5E"
                    strokeWidth={2.5}
                    dot={{
                      r: 3.5,
                      fill: "#2F6F5E",
                      stroke: dotStroke,
                      strokeWidth: 2,
                    }}
                    activeDot={{ r: 5, fill: "#2F6F5E" }}
                  />
                  <Line
                    key="simple-line-downside"
                    type="monotone"
                    dataKey="downside"
                    name="Downside"
                    stroke="#C1503F"
                    strokeWidth={2}
                    strokeDasharray="6 4"
                    dot={{
                      r: 3,
                      fill: "#C1503F",
                      stroke: dotStroke,
                      strokeWidth: 2,
                    }}
                    activeDot={{ r: 5, fill: "#C1503F" }}
                  />

                  <Tooltip
                    cursor={{
                      stroke: axisTextColor,
                      strokeWidth: 1,
                      strokeDasharray: "3 3",
                    }}
                    content={<SimpleTooltip />}
                  />
                </ComposedChart>
              ) : (
                <ComposedChart
                  data={fanChartData}
                  margin={{ top: 16, right: 16, left: -8, bottom: 4 }}
                >
                  <CartesianGrid
                    strokeDasharray="2 6"
                    vertical={false}
                    stroke={gridColor}
                  />
                  <XAxis
                    dataKey="year"
                    tick={{
                      fontSize: 10,
                      fontFamily: "'Inter', -apple-system, sans-serif",
                      fill: axisTextColor,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(v) => formatINR(v, { compact: true })}
                    tick={{
                      fontSize: 10,
                      fontFamily: "'Inter', -apple-system, sans-serif",
                      fill: axisTextColor,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  {/* Invisible base for outer band (p10..p90) */}
                  <Area
                    key="fan-area-p10"
                    type="monotone"
                    dataKey="p10"
                    stackId="outer"
                    stroke="none"
                    fill="transparent"
                    isAnimationActive={false}
                  />
                  {/* Outer band */}
                  <Area
                    key="fan-area-band10-90"
                    type="monotone"
                    dataKey="band10_90"
                    stackId="outer"
                    stroke="none"
                    fill="#2F6F5E"
                    fillOpacity={isDark ? 0.18 : 0.12}
                    name="10th–90th percentile"
                  />

                  {/* Invisible base for inner band (p25..p75) */}
                  <Area
                    key="fan-area-p25"
                    type="monotone"
                    dataKey="p25"
                    stackId="inner"
                    stroke="none"
                    fill="transparent"
                    isAnimationActive={false}
                  />
                  {/* Inner band */}
                  <Area
                    key="fan-area-band25-75"
                    type="monotone"
                    dataKey="band25_75"
                    stackId="inner"
                    stroke="none"
                    fill="#2F6F5E"
                    fillOpacity={isDark ? 0.35 : 0.24}
                    name="25th–75th percentile"
                  />

                  {/* Median line */}
                  <Line
                    key="fan-line-p50"
                    type="monotone"
                    dataKey="p50"
                    name="Median (50th percentile)"
                    stroke="#2F6F5E"
                    strokeWidth={2.5}
                    dot={{
                      r: 3,
                      fill: "#2F6F5E",
                      stroke: dotStroke,
                      strokeWidth: 2,
                    }}
                    activeDot={{ r: 5, fill: "#2F6F5E" }}
                  />

                  <Tooltip
                    cursor={{
                      stroke: axisTextColor,
                      strokeWidth: 1,
                      strokeDasharray: "3 3",
                    }}
                    content={<MonteCarloTooltip />}
                  />
                </ComposedChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Fan Chart Explanatory Note */}
          {chartView === "fan" && (
            <p className="mt-3 text-xs text-slate-500 dark:text-paper-100/50 leading-relaxed">
              * The shaded fan chart shows the range of simulated portfolio values over time (P10–P90). The goal probability is calculated separately as the percentage of simulations that reached your target corpus.
            </p>
          )}
        </div>

        {/* ── SIP Milestone Timeline ── */}
        <MilestoneTimeline
          answers={answers}
          points={simplePoints}
          bestFinal={bestFinal}
          totalPrincipal={totalPrincipal}
        />

        {/* ── Grid Container for Risk Profile and Donut Chart ── */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* ── Risk Profile & Investor Assessment Card ── */}
          <div
            className="animate-slide-up rounded-2xl bg-paper-100 p-5 shadow-card sm:p-6 dark:bg-ink-700 dark:shadow-card-dark border border-slate-200/80 dark:border-ink-600/80 flex flex-col justify-between"
            style={{ animationDelay: "420ms" }}
          >
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <PiShieldCheck className="text-xl text-marigold-500" />
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-paper-100/50">
                      Investor Risk Profile
                    </h3>
                  </div>
                  <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-ink-900 dark:text-paper-50 capitalize">
                    {riskAssessment.category} Investor
                  </h2>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-center">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider shadow-sm",
                      riskAssessment.category === "conservative"
                        ? "bg-blue-500/15 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 border border-blue-500/30"
                        : riskAssessment.category === "aggressive"
                          ? "bg-kumkum-500/15 text-kumkum-600 dark:bg-kumkum-500/20 dark:text-kumkum-400 border border-kumkum-500/30"
                          : "bg-marigold-500/15 text-marigold-700 dark:bg-marigold-500/20 dark:text-marigold-400 border border-marigold-500/30"
                    )}
                  >
                    Score: {riskAssessment.score}/100
                  </span>
                </div>
              </div>

              {/* Visual Risk Score Meter */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-paper-100/60 mb-2">
                  <span>Conservative (0–39)</span>
                  <span>Moderate (40–69)</span>
                  <span>Aggressive (70–100)</span>
                </div>
                <div className="relative h-3 w-full rounded-full bg-slate-200 dark:bg-ink-800 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-700 ease-out",
                      riskAssessment.category === "conservative"
                        ? "bg-blue-500"
                        : riskAssessment.category === "aggressive"
                          ? "bg-kumkum-500"
                          : "bg-marigold-500"
                    )}
                    style={{ width: `${Math.max(5, Math.min(100, riskAssessment.score))}%` }}
                  />
                </div>
              </div>

              {/* Plain Language Narrative Explanation */}
              <p className="mt-4 text-sm font-normal leading-relaxed text-slate-600 dark:text-paper-100/80">
                {riskAssessment.explanation}
              </p>

              {/* Weighted Factor Breakdown Grid */}
              <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-white/10">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-paper-100/50 mb-3">
                  Assessment Factor Breakdown
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {riskAssessment.breakdown?.map((item) => (
                    <div
                      key={item.factor}
                      className="flex flex-col justify-between rounded-xl bg-paper-50 dark:bg-ink-800/80 p-3 border border-slate-200/60 dark:border-white/5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-ink-900 dark:text-paper-50 truncate">
                          {item.factor}
                        </span>
                        <span className="text-xs font-semibold text-marigold-600 dark:text-marigold-400 tabular-nums shrink-0">
                          {item.points}/{item.maxPoints} pts
                        </span>
                      </div>
                      {item.description && (
                        <p className="mt-1 text-[11px] text-slate-500 dark:text-paper-100/50 truncate">
                          {item.description}
                        </p>
                      )}
                      <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 dark:bg-ink-700 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-marigold-500/80"
                          style={{ width: `${Math.round((item.points / item.maxPoints) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Investment Breakdown Donut Card ── */}
          <div
            className="animate-slide-up rounded-2xl bg-paper-100 p-5 shadow-card sm:p-6 dark:bg-ink-700 dark:shadow-card-dark border border-slate-200/80 dark:border-ink-600/80 flex flex-col justify-between"
            style={{ animationDelay: "430ms" }}
          >
            <div>
              <div className="flex items-center gap-2">
                <PiCoins className="text-xl text-marigold-500" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-paper-100/50">
                  Investment Breakdown
                </h3>
              </div>
              <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-ink-900 dark:text-paper-50">
                Wealth Composition
              </h2>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-paper-100/60 leading-normal">
                See how much of your final projected corpus comes from your contributions vs. compound interest.
              </p>
            </div>

            {/* Recharts Donut/Pie Chart */}
            <div className="h-44 w-full flex items-center justify-center my-4 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => formatINR(val)}
                    contentStyle={{
                      borderRadius: "12px",
                      backgroundColor: isDark ? "#1E293B" : "#F8FAFC",
                      borderColor: isDark ? "#334155" : "#E2E8F0",
                      fontSize: "11px",
                      color: isDark ? "#F8FAFC" : "#0F172A",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Central Text displaying returns percentage */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl font-bold text-ink-900 dark:text-paper-50 tabular-nums">
                  {bestFinal > 0 ? Math.round((bestReturns / bestFinal) * 100) : 0}%
                </span>
                <span className="text-[10px] text-slate-500 dark:text-paper-100/50 font-medium">
                  gains share
                </span>
              </div>
            </div>

            {/* Custom Legend */}
            <div className="flex flex-col gap-2.5 pt-4 border-t border-slate-200/60 dark:border-white/10 text-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: pieData[0].color }} />
                  <span className="text-slate-600 dark:text-paper-100/80">Total Invested (Principal)</span>
                </div>
                <span className="font-semibold text-ink-900 dark:text-paper-50 tabular-nums">
                  {formatINR(totalPrincipal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: pieData[1].color }} />
                  <span className="text-slate-600 dark:text-paper-100/80">Estimated Gains</span>
                </div>
                <span className="font-semibold text-banyan-600 dark:text-banyan-400 tabular-nums">
                  {formatINR(bestReturns)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── "Nivesh says" card ── */}
        <div
          className="animate-slide-up mt-8 rounded-2xl border-l-4 border-marigold-500 bg-paper-100 p-6 shadow-card dark:bg-ink-700 dark:shadow-card-dark"
          style={{ animationDelay: "450ms" }}
        >
          <div className="flex items-center gap-2 text-marigold-600 mb-3">
            <PiSparkle className="text-lg" />
            <span className="text-xs font-semibold uppercase tracking-wider">Nivesh says</span>
          </div>

          <div className="animate-fade-in mt-3 text-base leading-relaxed font-normal text-ink-800 md:text-lg dark:text-paper-100/90">
            <p>&ldquo;{narrative}&rdquo;</p>
          </div>
        </div>

        {/* ════════════════════════════════════════════════
            FEATURE: "FIX MY PLAN" — ACTIONABLE OPTIMIZATION
            ════════════════════════════════════════════════ */}
        {alternatives && (
          <section
            className="animate-slide-up mt-12 rounded-3xl bg-paper-100/70 p-6 shadow-card dark:bg-ink-800/80 dark:shadow-card-dark sm:p-8 border border-slate-200/80 dark:border-ink-600/80 print:hidden"
            style={{ animationDelay: "500ms" }}
          >
            {/* Section Header */}
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-marigold-500/10 text-marigold-600 dark:bg-marigold-500/20">
                <PiSliders className="text-xl" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink-900 dark:text-paper-50">
                  Fix My Plan
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-paper-100/60 sm:text-sm font-normal">
                  {alternatives.current.status === "resilient"
                    ? "Your plan already looks resilient. Here are a few ways to strengthen it further."
                    : alternatives.current.status === "needs_boost"
                      ? "Your current plan may struggle to reach the target under simulated assumptions. Here are three ways to improve it."
                      : "Your plan can be strengthened. Here is what happens if you change one lever."}
                </p>
              </div>
            </div>

            {/* Current Plan Mini-Summary */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-paper-50 p-4 dark:bg-ink-700 border border-slate-200 dark:border-ink-600">
              <div className="text-xs text-slate-600 dark:text-paper-100/80">
                <span className="font-semibold text-ink-900 dark:text-paper-50">Current plan:</span>{" "}
                <span className="tabular-nums font-medium">{formatINR(effectiveMonthly)}/mo</span> ·{" "}
                <span className="tabular-nums font-medium">{answers.years} years</span> ·{" "}
                <span className="tabular-nums font-medium">{formatINR(answers.goalAmount)} goal</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-500 dark:text-paper-100/50">Estimated probability:</span>
                <span className="font-semibold text-ink-900 dark:text-paper-50 tabular-nums">{probPercent}%</span>
              </div>
            </div>

            {/* Three Actionable Fix Cards */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {/* Card 1: Increase SIP */}
              <div
                className={cn(
                  "relative flex flex-col justify-between rounded-2xl bg-paper-50 p-5 dark:bg-ink-700 border transition-all duration-200 min-w-0 shadow-sm",
                  alternatives.recommendedId === "sip"
                    ? "border-marigold-500 shadow-marigold-500/10 dark:border-marigold-500"
                    : "border-slate-200 dark:border-ink-600 hover:border-slate-300 dark:hover:border-ink-500"
                )}
              >
                {alternatives.recommendedId === "sip" && (
                  <div className="absolute -top-2.5 right-4 rounded-full bg-marigold-500 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-900 shadow-sm">
                    Recommended
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2 text-ink-900 dark:text-paper-50 font-semibold text-sm">
                    <PiCoins className="text-base text-banyan-600 dark:text-banyan-400" />
                    <span>Increase your SIP</span>
                  </div>

                  {/* Value change */}
                  <div className="mt-3 flex items-baseline gap-1.5 text-sm font-semibold text-ink-900 dark:text-paper-50 tabular-nums">
                    <span className="text-slate-400 line-through text-xs font-normal">
                      {formatINR(alternatives.increaseSip.originalValue)}
                    </span>
                    <span>→</span>
                    <span className="text-banyan-600 dark:text-banyan-400 text-base font-semibold">
                      {formatINR(alternatives.increaseSip.newValue)}/mo
                    </span>
                  </div>

                  {/* Probability change */}
                  <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-ink-600/60">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-paper-100/50 uppercase tracking-wide">
                      Estimated probability
                    </p>
                    <div className="mt-0.5 flex items-baseline gap-2 tabular-nums">
                      <span className="text-sm font-semibold text-ink-900 dark:text-paper-50">
                        {probPercent}% → {Math.round(alternatives.increaseSip.probability * 100)}%
                      </span>
                    </div>
                    <div className="mt-1 inline-flex items-center gap-1 rounded-md bg-banyan-600/10 px-2 py-0.5 text-[11px] font-semibold text-banyan-600 dark:text-banyan-400 tabular-nums">
                      <span>+{alternatives.increaseSip.diffPoints} percentage points</span>
                    </div>
                  </div>

                  {/* Why explanation */}
                  <p className="mt-3 text-xs text-slate-500 dark:text-paper-100/60 leading-relaxed font-normal">
                    {alternatives.increaseSip.explanation}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setPreviewLever("sip")}
                    className="w-full rounded-xl border border-slate-200 bg-paper-100 py-2 text-xs font-semibold text-ink-900 transition-colors hover:bg-slate-200 dark:border-ink-600 dark:bg-ink-800 dark:text-paper-50 dark:hover:bg-ink-600"
                  >
                    Try this
                  </button>
                </div>
              </div>

              {/* Card 2: Extend Horizon */}
              <div
                className={cn(
                  "relative flex flex-col justify-between rounded-2xl bg-paper-50 p-5 dark:bg-ink-700 border transition-all duration-200 min-w-0 shadow-sm",
                  alternatives.recommendedId === "horizon"
                    ? "border-marigold-500 shadow-marigold-500/10 dark:border-marigold-500"
                    : "border-slate-200 dark:border-ink-600 hover:border-slate-300 dark:hover:border-ink-500"
                )}
              >
                {alternatives.recommendedId === "horizon" && (
                  <div className="absolute -top-2.5 right-4 rounded-full bg-marigold-500 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-900 shadow-sm">
                    Recommended
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2 text-ink-900 dark:text-paper-50 font-semibold text-sm">
                    <PiHourglass className="text-base text-marigold-600" />
                    <span>Extend your horizon</span>
                  </div>

                  {/* Value change */}
                  <div className="mt-3 flex items-baseline gap-1.5 text-sm font-semibold text-ink-900 dark:text-paper-50 tabular-nums">
                    <span className="text-slate-400 line-through text-xs font-normal">
                      {alternatives.extendHorizon.originalValue} yrs
                    </span>
                    <span>→</span>
                    <span className="text-marigold-600 text-base font-semibold">
                      {alternatives.extendHorizon.newValue} years
                    </span>
                  </div>

                  {/* Probability change */}
                  <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-ink-600/60">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-paper-100/50 uppercase tracking-wide">
                      Estimated probability
                    </p>
                    <div className="mt-0.5 flex items-baseline gap-2 tabular-nums">
                      <span className="text-sm font-semibold text-ink-900 dark:text-paper-50">
                        {probPercent}% → {Math.round(alternatives.extendHorizon.probability * 100)}%
                      </span>
                    </div>
                    <div className="mt-1 inline-flex items-center gap-1 rounded-md bg-banyan-600/10 px-2 py-0.5 text-[11px] font-semibold text-banyan-600 dark:text-banyan-400 tabular-nums">
                      <span>+{alternatives.extendHorizon.diffPoints} percentage points</span>
                    </div>
                  </div>

                  {/* Why explanation */}
                  <p className="mt-3 text-xs text-slate-500 dark:text-paper-100/60 leading-relaxed font-normal">
                    {alternatives.extendHorizon.explanation}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setPreviewLever("horizon")}
                    className="w-full rounded-xl border border-slate-200 bg-paper-100 py-2 text-xs font-semibold text-ink-900 transition-colors hover:bg-slate-200 dark:border-ink-600 dark:bg-ink-800 dark:text-paper-50 dark:hover:bg-ink-600"
                  >
                    Try this
                  </button>
                </div>
              </div>

              {/* Card 3: Reduce Target */}
              <div
                className={cn(
                  "relative flex flex-col justify-between rounded-2xl bg-paper-50 p-5 dark:bg-ink-700 border transition-all duration-200 min-w-0 shadow-sm",
                  alternatives.recommendedId === "target"
                    ? "border-marigold-500 shadow-marigold-500/10 dark:border-marigold-500"
                    : "border-slate-200 dark:border-ink-600 hover:border-slate-300 dark:hover:border-ink-500"
                )}
              >
                {alternatives.recommendedId === "target" && (
                  <div className="absolute -top-2.5 right-4 rounded-full bg-marigold-500 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-900 shadow-sm">
                    Recommended
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2 text-ink-900 dark:text-paper-50 font-semibold text-sm">
                    <PiTarget className="text-base text-ink-700 dark:text-paper-200" />
                    <span>Reduce your target</span>
                  </div>

                  {/* Value change */}
                  <div className="mt-3 flex items-baseline gap-1.5 text-sm font-semibold text-ink-900 dark:text-paper-50 tabular-nums">
                    <span className="text-slate-400 line-through text-xs font-normal">
                      {formatINR(alternatives.reduceTarget.originalValue, { compact: true })}
                    </span>
                    <span>→</span>
                    <span className="text-ink-900 dark:text-paper-50 text-base font-semibold">
                      {formatINR(alternatives.reduceTarget.newValue, { compact: true })}
                    </span>
                  </div>

                  {/* Probability change */}
                  <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-ink-600/60">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-paper-100/50 uppercase tracking-wide">
                      Estimated probability
                    </p>
                    <div className="mt-0.5 flex items-baseline gap-2 tabular-nums">
                      <span className="text-sm font-semibold text-ink-900 dark:text-paper-50">
                        {probPercent}% → {Math.round(alternatives.reduceTarget.probability * 100)}%
                      </span>
                    </div>
                    <div className="mt-1 inline-flex items-center gap-1 rounded-md bg-banyan-600/10 px-2 py-0.5 text-[11px] font-semibold text-banyan-600 dark:text-banyan-400 tabular-nums">
                      <span>+{alternatives.reduceTarget.diffPoints} percentage points</span>
                    </div>
                  </div>

                  {/* Why explanation */}
                  <p className="mt-3 text-xs text-slate-500 dark:text-paper-100/60 leading-relaxed font-normal">
                    {alternatives.reduceTarget.explanation}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setPreviewLever("target")}
                    className="w-full rounded-xl border border-slate-200 bg-paper-100 py-2 text-xs font-semibold text-ink-900 transition-colors hover:bg-slate-200 dark:border-ink-600 dark:bg-ink-800 dark:text-paper-50 dark:hover:bg-ink-600"
                  >
                    Try this
                  </button>
                </div>
              </div>
            </div>

            {/* Recommendation Footnote Reason */}
            {alternatives.recommendedReason && (
              <p className="mt-4 text-xs text-slate-500 dark:text-paper-100/50 italic">
                * {alternatives.recommendedReason}
              </p>
            )}

            {/* ── Interactive Plan Preview Modal / Card ── */}
            {previewLever && activePreviewData && (
              <div className="mt-6 rounded-2xl bg-paper-50 p-5 dark:bg-ink-700 border-2 border-marigold-500 shadow-lg animate-slide-in">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-ink-600">
                  <div className="flex items-center gap-2">
                    <PiLightning className="text-lg text-marigold-600" />
                    <h3 className="text-sm font-semibold text-ink-900 dark:text-paper-50">
                      Plan Preview: {activePreviewData.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewLever(null)}
                    className="rounded-full p-1 text-slate-400 hover:text-ink-900 dark:hover:text-paper-50"
                  >
                    <PiX className="text-base" />
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-paper-100 p-3.5 dark:bg-ink-800">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-paper-100/50">
                      Proposed Adjustment
                    </p>
                    <p className="mt-1 text-base font-semibold text-ink-900 dark:text-paper-50 tabular-nums">
                      {previewLever === "sip" &&
                        `${formatINR(activePreviewData.originalValue)} → ${formatINR(activePreviewData.newValue)} / month`}
                      {previewLever === "horizon" &&
                        `${activePreviewData.originalValue} years → ${activePreviewData.newValue} years`}
                      {previewLever === "target" &&
                        `${formatINR(activePreviewData.originalValue)} → ${formatINR(activePreviewData.newValue)}`}
                    </p>
                  </div>

                  <div className="rounded-xl bg-paper-100 p-3.5 dark:bg-ink-800">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-paper-100/50">
                      Projected Outcome
                    </p>
                    <p className="mt-1 text-base font-semibold text-banyan-600 dark:text-banyan-400 tabular-nums">
                      {probPercent}% → {Math.round(activePreviewData.probability * 100)}%{" "}
                      <span className="text-xs font-normal">
                        (+{activePreviewData.diffPoints} percentage points)
                      </span>
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs text-slate-500 dark:text-paper-100/60 leading-relaxed font-normal">
                  {activePreviewData.explanation}
                </p>

                <div className="mt-5 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviewLever(null)}
                    className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:text-ink-900 hover:bg-paper-100 dark:border-ink-600 dark:text-paper-100/70 dark:hover:text-paper-50 dark:hover:bg-ink-600 transition-colors"
                  >
                    Keep current plan
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyChange(previewLever)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-marigold-500 px-5 py-2 text-xs font-semibold text-ink-900 shadow-sm hover:bg-marigold-600 transition-colors"
                  >
                    <PiCheck className="text-sm font-bold" />
                    <span>Apply this change</span>
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ── Try another scenario button ── */}
        <div
          className="animate-slide-up mt-10 text-center"
          style={{ animationDelay: "600ms" }}
        >
          <Link
            to="/questionnaire"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50 dark:hover:bg-ink-700"
          >
            <PiArrowCounterClockwise className="text-base" />
            Try another scenario
          </Link>
        </div>
      </main>
    </div>
  );
}
