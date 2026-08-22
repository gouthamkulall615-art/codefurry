import { useState, useMemo, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  PiArrowLeft,
  PiArrowRight,
  PiPulse,
  PiSparkle,
  PiTarget,
  PiTrendUp,
} from "react-icons/pi";
import { cn } from "../lib/utils";
import ThemeToggle from "../components/ThemeToggle";
import {
  calculateSipProjection,
  calculateReverseSipProjection,
  formatINR,
} from "../lib/sipCalculator";
import { buildInvestorTwinStory } from "../lib/investorTwinNarrative";

export default function InvestorTwin() {
  const location = useLocation();
  const navigate = useNavigate();

  // Read stored plan from location state or localStorage
  const plan = useMemo(() => {
    if (location.state && location.state.goalAmount) {
      return location.state;
    }
    try {
      const stored = localStorage.getItem("nivesh_sip_answers");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }, [location.state]);

  // Safe redirect if no valid plan is present
  useEffect(() => {
    if (!plan) {
      navigate("/questionnaire", { replace: true });
    }
  }, [plan, navigate]);

  // Calculate year-by-year points using standard calculation logic
  const projection = useMemo(() => {
    if (!plan) return { points: [] };
    const years = Number(plan.years) || 5;
    const calcParams = {
      ...plan,
      years,
      stepYears: 1, // Step year by year for narrative progression
    };
    return plan.mode === "reverse"
      ? calculateReverseSipProjection(calcParams)
      : calculateSipProjection(calcParams);
  }, [plan]);

  const story = useMemo(() => {
    if (!plan || !projection.points?.length) return [];
    return buildInvestorTwinStory(plan, projection.points);
  }, [plan, projection.points]);

  const [beatIndex, setBeatIndex] = useState(0);

  if (!plan || story.length === 0) {
    return null;
  }

  const current = story[beatIndex] || story[0];
  const isFirst = beatIndex === 0;
  const isLast = beatIndex === story.length - 1;

  return (
    <div className="min-h-dvh flex flex-col bg-paper-50 dark:bg-ink-900 text-ink-900 dark:text-paper-50 transition-colors">
      {/* ── Top Header ── */}
      <header className="flex items-center justify-between px-6 py-5 sm:px-10 border-b border-slate-200/80 dark:border-white/10">
        <Link
          to="/results"
          state={plan}
          className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-ink-900 transition-colors hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50 dark:hover:bg-ink-700"
        >
          <PiArrowLeft className="text-sm" />
          <span>Back to results</span>
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle className="border border-slate-200 text-slate-500 hover:text-ink-900 hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50/60 dark:hover:text-paper-50 dark:hover:bg-ink-700" />
          <div className="flex items-center gap-2 text-ink-900 dark:text-paper-50">
            <PiPulse className="text-2xl text-marigold-500" />
            <span className="text-xl font-semibold tracking-tight">
              Nivesh
            </span>
          </div>
        </div>
      </header>

      {/* ── Main Narrative Story Card ── */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10 sm:py-14 sm:px-6">
        <div className="w-full max-w-xl text-center">
          {/* Animated Avatar Badge */}
          <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-marigold-500/20" />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-marigold-500/15 border border-marigold-500/30 text-marigold-600 dark:text-marigold-400 shadow-md">
              <PiPulse className="text-3xl" />
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-marigold-500/10 border border-marigold-500/20 px-3.5 py-1 text-xs font-semibold text-marigold-600 dark:text-marigold-400">
            <PiSparkle className="text-xs" />
            <span>Investor Twin Story</span>
          </div>

          <h1 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-ink-900 dark:text-paper-50">
            Meet your Investor Twin
          </h1>
          <p className="mt-1 text-xs sm:text-sm font-normal text-slate-500 dark:text-paper-100/50">
            Simulating your real plan step-by-step: {plan.goalLabel || "Your Goal"}
          </p>

          {/* Story Box Card */}
          <div className="mt-8 rounded-3xl bg-paper-100 dark:bg-ink-800 p-6 sm:p-8 shadow-card dark:shadow-card-dark border border-slate-200/80 dark:border-ink-600/80 transition-all">
            {/* Year Badge */}
            <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-paper-100/60">
                  Timeline
                </span>
                <span className="rounded-md bg-paper-50 dark:bg-ink-700 px-2.5 py-0.5 text-xs font-bold text-ink-900 dark:text-paper-50 tabular-nums">
                  Year {current.yearNumber} ({current.year})
                </span>
              </div>

              <span className="text-xs font-semibold text-marigold-600 dark:text-marigold-400 tabular-nums">
                {current.progressPct}% of target
              </span>
            </div>

            {/* Narrative Beat Message */}
            <p
              key={beatIndex}
              className="animate-fade-in my-6 text-base sm:text-lg font-normal leading-relaxed text-ink-800 dark:text-paper-100/90 text-left sm:text-center min-h-[90px] flex items-center justify-center"
            >
              &ldquo;{current.beat}&rdquo;
            </p>

            {/* Projected Corpus Callout */}
            <div className="rounded-2xl bg-paper-50 dark:bg-ink-700/70 p-4 border border-slate-200/60 dark:border-white/5 flex items-center justify-between">
              <div className="text-left">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-paper-100/50">
                  Accumulated Corpus
                </p>
                <p className="mt-0.5 text-xl sm:text-2xl font-bold tracking-tight text-ink-900 dark:text-paper-50 tabular-nums">
                  {formatINR(current.corpus)}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-banyan-600 dark:text-banyan-400 font-semibold">
                <PiTrendUp className="text-base" />
                <span>Active Growth</span>
              </div>
            </div>

            {/* Progress Dots */}
            <div className="mt-6 flex items-center justify-center gap-1.5 sm:gap-2">
              {story.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setBeatIndex(i)}
                  aria-label={`Jump to year ${i}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === beatIndex
                      ? "w-6 bg-marigold-500"
                      : i < beatIndex
                        ? "w-2 bg-marigold-500/60"
                        : "w-2 bg-slate-300 dark:bg-ink-600 hover:bg-slate-400"
                  )}
                />
              ))}
            </div>

            {/* Navigation Controls */}
            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setBeatIndex((i) => Math.max(0, i - 1))}
                disabled={isFirst}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-ink-600 px-5 py-2.5 text-xs font-semibold text-ink-900 dark:text-paper-50 transition-colors",
                  isFirst
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:bg-paper-50 dark:hover:bg-ink-700"
                )}
              >
                <PiArrowLeft />
                <span>Previous year</span>
              </button>

              {isLast ? (
                <Link
                  to="/results"
                  state={plan}
                  className="flex items-center gap-1.5 rounded-full bg-marigold-500 px-6 py-2.5 text-xs font-semibold text-ink-900 shadow-md hover:bg-marigold-600 transition-colors"
                >
                  <PiTarget className="text-sm" />
                  <span>Back to my plan</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setBeatIndex((i) => Math.min(story.length - 1, i + 1))}
                  className="flex items-center gap-1.5 rounded-full bg-marigold-500 px-6 py-2.5 text-xs font-semibold text-ink-900 shadow-md hover:bg-marigold-600 transition-colors"
                >
                  <span>Next year</span>
                  <PiArrowRight />
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
