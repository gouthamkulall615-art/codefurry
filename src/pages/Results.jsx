import { useState, useMemo, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  PiTrendUp,
  PiShieldCheck,
  PiSparkle,
  PiArrowCounterClockwise,
  PiPulse,
  PiTarget,
  PiDiceFive,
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
} from "recharts";
import { cn } from "../lib/utils";
import { useTheme } from "../lib/ThemeContext";
import ThemeToggle from "../components/ThemeToggle";
import {
  calculateSipProjection,
  calculateReverseSipProjection,
  formatINR,
} from "../lib/sipCalculator";
import { runMonteCarloSimulation } from "../lib/monteCarloSimulator";

/**
 * Themed custom tooltip for deterministic 2-line chart
 */
function SimpleTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-paper-100/95 px-3.5 py-2.5 shadow-card backdrop-blur-md dark:border-ink-600 dark:bg-ink-700/95 dark:shadow-card-dark text-xs font-mono">
      <p className="mb-1.5 font-bold text-slate-500 dark:text-paper-100/60">
        Year {label}
      </p>
      {payload.map((p) => {
        const isBest = p.dataKey === "best";
        const color = isBest ? "#2F6F5E" : "#C1503F";
        return (
          <div key={p.dataKey} className="flex items-center gap-2 py-0.5">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span className="text-slate-600 dark:text-paper-100/80">
              {isBest ? "Best case" : "Downside"}:
            </span>
            <span className="font-bold text-ink-900 dark:text-paper-50">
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
    <div className="rounded-xl border border-slate-200 bg-paper-100/95 px-3.5 py-2.5 shadow-card backdrop-blur-md dark:border-ink-600 dark:bg-ink-700/95 dark:shadow-card-dark text-xs font-mono min-w-[200px]">
      <p className="mb-1.5 font-bold text-slate-500 dark:text-paper-100/60">
        Year {label}
      </p>
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-4 text-slate-600 dark:text-paper-100/80">
          <span>90th percentile:</span>
          <span className="font-bold text-ink-900 dark:text-paper-50">
            {formatINR(point.p90)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 text-slate-600 dark:text-paper-100/80">
          <span>75th percentile:</span>
          <span className="font-bold text-ink-900 dark:text-paper-50">
            {formatINR(point.p75)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 text-[#2F6F5E] dark:text-banyan-400 font-semibold py-0.5 border-y border-slate-200/50 dark:border-ink-600/50">
          <span>Median (50th):</span>
          <span className="font-bold">{formatINR(point.p50)}</span>
        </div>
        <div className="flex items-center justify-between gap-4 text-slate-600 dark:text-paper-100/80">
          <span>25th percentile:</span>
          <span className="font-bold text-ink-900 dark:text-paper-50">
            {formatINR(point.p25)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 text-slate-600 dark:text-paper-100/80">
          <span>10th percentile:</span>
          <span className="font-bold text-ink-900 dark:text-paper-50">
            {formatINR(point.p10)}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Results — the "aha moment" screen (§3.4).
 * Supports forward SIP projections, reverse goal planning, and Monte Carlo probability fan chart.
 */
export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Chart view mode: "simple" | "fan"
  const [chartView, setChartView] = useState("simple");

  // 1. Read answers from location.state with localStorage fallback
  const answers = useMemo(() => {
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
  }, [location.state]);

  // 2. Redirect to questionnaire if no answers exist
  useEffect(() => {
    if (!answers) {
      navigate("/questionnaire", { replace: true });
    }
  }, [answers, navigate]);

  const isReverse = answers?.mode === "reverse";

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
        requiredSipDownside: 0,
      };
    }
    return isReverse
      ? calculateReverseSipProjection(answers)
      : calculateSipProjection(answers);
  }, [answers, isReverse]);

  // 4. Monte Carlo Simulation (memoized on questionnaire inputs)
  const monteCarloData = useMemo(() => {
    if (!answers) {
      return { points: [], finalValues: [], probabilityOfSuccess: null };
    }

    const effectiveMonthly = isReverse
      ? (requiredSipBest || answers.monthlyAmount || 5000)
      : (answers.monthlyAmount || 5000);

    let meanReturn = 0.12;
    let volatility = 0.15;
    if (answers.riskProfile === "conservative") {
      meanReturn = 0.08;
      volatility = 0.08;
    } else if (answers.riskProfile === "aggressive") {
      meanReturn = 0.14;
      volatility = 0.20;
    }

    return runMonteCarloSimulation({
      monthlyAmount: effectiveMonthly,
      years: answers.years || 5,
      meanReturn,
      volatility,
      simulations: 1000,
      goalAmount: answers.goalAmount,
    });
  }, [
    answers?.monthlyAmount,
    answers?.years,
    answers?.riskProfile,
    answers?.goalAmount,
    isReverse,
    requiredSipBest,
  ]);

  // Transform Monte Carlo points into stacked band widths for Recharts
  const fanChartData = useMemo(() => {
    return monteCarloData.points.map((p) => ({
      ...p,
      band10_90: Math.max(0, p.p90 - p.p10),
      band25_75: Math.max(0, p.p75 - p.p25),
    }));
  }, [monteCarloData.points]);

  if (!answers) {
    return null;
  }

  const targetYear = new Date().getFullYear() + (answers.years || 5);
  const goalAmount = answers.goalAmount || 1;
  const pctOfTarget = Math.round((downsideFinal / goalAmount) * 100);
  const riskLanguage = answers.riskLanguage || "you'd feel uneasy but hold steady";
  const goalLabel = answers.goalLabel || "financial goal";

  const simpleNarrative = isReverse
    ? `To reach your ${formatINR(answers.goalAmount)} goal in ${answers.years} years, you'll need to invest between ${formatINR(requiredSipBest)} and ${formatINR(requiredSipDownside)} per month, depending on how the market performs.`
    : `Since you said ${riskLanguage}, this SIP fits your "${goalLabel}" goal well. Your downside scenario still leaves you within ${pctOfTarget}% of your target — ${
        pctOfTarget >= 80
          ? "that's a strong position."
          : "you may want to increase your monthly SIP to close the gap."
      }`;

  const fanFinalMedian = monteCarloData.points[monteCarloData.points.length - 1]?.p50 ?? 0;
  const probPercent = Math.round((monteCarloData.probabilityOfSuccess ?? 0.8) * 100);

  const fanNarrative = `Across 1,000 simulated market cycles, the median outcome yields ${formatINR(
    fanFinalMedian
  )} by ${targetYear}. There is an estimated ${probPercent}% statistical probability of reaching your ${formatINR(
    answers.goalAmount
  )} target.`;

  /* Dynamic theme-aware colors */
  const gridColor = isDark ? "rgba(239,235,226,0.08)" : "#E2E1DC";
  const axisTextColor = isDark ? "rgba(239,235,226,0.45)" : "#6B7280";
  const dotStroke = isDark ? "#2A2F4C" : "#EFEBE2";

  return (
    <div className="min-h-dvh bg-paper-50 dark:bg-ink-900 transition-colors">
      {/* ── Top bar ── */}
      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
        <Link to="/" className="flex items-center gap-2.5 text-ink-900 dark:text-paper-50">
          <PiPulse className="text-2xl text-marigold-500" />
          <span className="font-display text-xl font-semibold tracking-tight">
            Nivesh
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle className="border border-slate-200 text-slate-500 hover:text-ink-900 hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50/60 dark:hover:text-paper-50 dark:hover:bg-ink-700" />
        </div>
      </header>

      {/* ── Content ── */}
      <main className="mx-auto max-w-3xl px-6 pb-16 pt-4 sm:px-10">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl dark:text-paper-50">
          {isReverse ? "Target Goal Plan, calculated" : "Your SIP, honestly assessed"}
        </h1>
        <p className="mt-2 font-body text-sm text-slate-500 dark:text-paper-100/50">
          {isReverse
            ? `Here's what it takes to reach ${formatINR(answers.goalAmount)} in ${answers.years} years.`
            : "Here's what the numbers say about your plan."}
        </p>

        {/* ── Stat Chips ── */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Best case / Good Market Chip */}
          <div
            className="animate-slide-up flex items-start gap-4 rounded-2xl bg-paper-100 p-5 shadow-card dark:bg-ink-700 dark:shadow-card-dark sm:p-6"
            style={{ animationDelay: "100ms" }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-banyan-600/10 text-banyan-600">
              <PiTrendUp className="text-xl" />
            </div>
            <div>
              <p className="font-body text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-paper-100/50">
                {isReverse ? "In a good market" : "Best case"}
              </p>
              <p className="mt-1 font-mono text-2xl font-medium text-ink-900 sm:text-3xl dark:text-paper-50">
                {isReverse ? `${formatINR(requiredSipBest)}/mo` : formatINR(bestFinal)}
              </p>
              <p className="mt-0.5 font-body text-xs text-slate-500 dark:text-paper-100/50">
                {isReverse ? `at ${Math.round(answers.bestRate * 100)}% return` : `by ${targetYear}`}
              </p>
            </div>
          </div>

          {/* Downside / Bad Market Chip */}
          <div
            className="animate-slide-up flex items-start gap-4 rounded-2xl bg-paper-100 p-5 shadow-card dark:bg-ink-700 dark:shadow-card-dark sm:p-6"
            style={{ animationDelay: "200ms" }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-kumkum-500/10 text-kumkum-500">
              <PiShieldCheck className="text-xl" />
            </div>
            <div>
              <p className="font-body text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-paper-100/50">
                {isReverse ? "Even in bad years" : "Even in bad years"}
              </p>
              <p className="mt-1 font-mono text-2xl font-medium text-ink-900 sm:text-3xl dark:text-paper-50">
                {isReverse ? `${formatINR(requiredSipDownside)}/mo` : formatINR(downsideFinal)}
              </p>
              <p className="mt-0.5 font-body text-xs text-slate-500 dark:text-paper-100/50">
                {isReverse ? `at ${Math.round(answers.downsideRate * 100)}% return` : "plan still holds up"}
              </p>
            </div>
          </div>

          {/* Target Goal Chip */}
          <div
            className="animate-slide-up flex items-start gap-4 rounded-2xl bg-paper-100 p-5 shadow-card dark:bg-ink-700 dark:shadow-card-dark sm:p-6"
            style={{ animationDelay: "300ms" }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-marigold-500/10 text-marigold-600">
              <PiTarget className="text-xl" />
            </div>
            <div>
              <p className="font-body text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-paper-100/50">
                {isReverse ? "Target Goal" : "Your target"}
              </p>
              <p className="mt-1 font-mono text-2xl font-medium text-ink-900 sm:text-3xl dark:text-paper-50">
                {formatINR(answers.goalAmount)}
              </p>
              <p
                className="mt-0.5 font-body text-xs text-slate-500 truncate max-w-[140px] dark:text-paper-100/50"
                title={isReverse ? `${answers.years} years • ${answers.goalLabel}` : answers.goalLabel}
              >
                {isReverse ? `in ${answers.years} yrs (${answers.goalLabel})` : answers.goalLabel}
              </p>
            </div>
          </div>
        </div>

        {/* ── Probability of Success Callout (prominent in Fan mode) ── */}
        {monteCarloData.probabilityOfSuccess !== null && (
          <div
            className="animate-slide-up mt-6 rounded-2xl bg-paper-100 p-5 shadow-card dark:bg-ink-700 dark:shadow-card-dark sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border border-banyan-600/20"
            style={{ animationDelay: "350ms" }}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-banyan-600/10 text-banyan-600">
                <PiDiceFive className="text-2xl" />
              </div>
              <div>
                <p className="font-body text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-paper-100/50">
                  Chance of hitting your goal ({formatINR(answers.goalAmount)})
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-paper-100/50">
                  Based on 1,000 randomized market return simulations
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-3xl font-bold text-banyan-600 dark:text-banyan-400 sm:text-4xl">
                {probPercent}%
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-paper-100/50">
                probability
              </span>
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
              <h2 className="font-display text-base font-semibold text-ink-900 dark:text-paper-50">
                {chartView === "fan"
                  ? "Monte Carlo Probability Range"
                  : isReverse
                    ? "Goal Projection"
                    : "Growth Projection"}
              </h2>
              <p className="text-xs text-slate-500 dark:text-paper-100/50">
                {chartView === "fan"
                  ? "Distribution of outcomes across 1,000 market paths"
                  : isReverse
                    ? `Projection to reach ${formatINR(answers.goalAmount)} in ${answers.years} yrs`
                    : `Monthly SIP of ${formatINR(answers.monthlyAmount)} over ${answers.years} years`}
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

          {/* Legend */}
          {chartView === "simple" ? (
            <div className="mb-3 flex items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2F6F5E]" />
                <span className="text-slate-600 dark:text-paper-100/70">
                  {isReverse
                    ? `Best case (${formatINR(requiredSipBest)}/mo)`
                    : `Best case (${Math.round(answers.bestRate * 100)}%)`}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-0.5 w-3 border-t-2 border-dashed border-[#C1503F]" />
                <span className="text-slate-600 dark:text-paper-100/70">
                  {isReverse
                    ? `Downside (${formatINR(requiredSipDownside)}/mo)`
                    : `Downside (${Math.round(answers.downsideRate * 100)}%)`}
                </span>
              </div>
            </div>
          ) : (
            <div className="mb-3 flex flex-wrap items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2F6F5E]" />
                <span className="text-slate-600 dark:text-paper-100/70">
                  Median (50th percentile)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-3 rounded-sm bg-[#2F6F5E]/30" />
                <span className="text-slate-600 dark:text-paper-100/70">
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
                      fontFamily: "IBM Plex Mono, monospace",
                      fill: axisTextColor,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(v) => formatINR(v, { compact: true })}
                    tick={{
                      fontSize: 10,
                      fontFamily: "IBM Plex Mono, monospace",
                      fill: axisTextColor,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Area
                    type="monotone"
                    dataKey="best"
                    stroke="none"
                    fill="url(#bestGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="downside"
                    stroke="none"
                    fill="url(#downGrad)"
                  />

                  <Line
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
                      fontFamily: "IBM Plex Mono, monospace",
                      fill: axisTextColor,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(v) => formatINR(v, { compact: true })}
                    tick={{
                      fontSize: 10,
                      fontFamily: "IBM Plex Mono, monospace",
                      fill: axisTextColor,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  {/* Invisible base for outer band (p10..p90) */}
                  <Area
                    type="monotone"
                    dataKey="p10"
                    stackId="outer"
                    stroke="none"
                    fill="transparent"
                    isAnimationActive={false}
                  />
                  {/* Outer band */}
                  <Area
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
                    type="monotone"
                    dataKey="p25"
                    stackId="inner"
                    stroke="none"
                    fill="transparent"
                    isAnimationActive={false}
                  />
                  {/* Inner band */}
                  <Area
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
            <p className="mt-3 text-xs text-slate-500 dark:text-paper-100/50">
              * The shaded area shows the range of likely outcomes. The darker band covers 50% of simulations; the lighter band covers 80%.
            </p>
          )}
        </div>

        {/* ── "Nivesh says" card ── */}
        <div
          className="animate-slide-up mt-8 rounded-2xl border-l-4 border-marigold-500 bg-paper-100 p-6 shadow-card dark:bg-ink-700 dark:shadow-card-dark"
          style={{ animationDelay: "600ms" }}
        >
          <div className="flex items-center gap-2 text-marigold-600">
            <PiSparkle className="text-lg" />
            <span className="font-body text-sm font-semibold">Nivesh says</span>
          </div>
          <p className="animate-fade-in mt-3 font-body text-base leading-relaxed text-ink-700 md:text-lg dark:text-paper-100/80">
            &ldquo;{chartView === "fan" ? fanNarrative : simpleNarrative}&rdquo;
          </p>
        </div>

        {/* ── Try another scenario button ── */}
        <div
          className="animate-slide-up mt-10 text-center"
          style={{ animationDelay: "750ms" }}
        >
          <Link
            to="/questionnaire"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 font-body text-sm font-semibold text-ink-900 transition-colors hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50 dark:hover:bg-ink-700"
          >
            <PiArrowCounterClockwise className="text-base" />
            Try another scenario
          </Link>
        </div>
      </main>
    </div>
  );
}
