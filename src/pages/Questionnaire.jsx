import { useState, useCallback, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  PiArrowRight,
  PiArrowLeft,
  PiCheckCircle,
  PiTrendDown,
  PiPulse,
  PiSparkle,
  PiShieldCheck,
  PiChartLineUp,
  PiCpu,
} from "react-icons/pi";
import { cn } from "../lib/utils";
import ThemeToggle from "../components/ThemeToggle";
import { computeRiskProfile } from "../lib/riskProfiler";

/* ─────────────────────────────────────────────────────
   Question definitions for both Forward and Reverse modes
   ───────────────────────────────────────────────────── */
const FORWARD_STEPS = [
  {
    id: "goal",
    type: "text",
    question: "What's the one financial goal\nthis SIP is for?",
    hint: 'Be specific — "buy a house" works better than "savings."',
    placeholder: "e.g. Build a ₹25L house down-payment",
  },
  {
    id: "monthly",
    type: "select-custom",
    question: "How much can you set aside\nevery month?",
    hint: "Pick the amount closest to what feels comfortable.",
    options: ["₹500", "₹1,000", "₹2,500", "₹5,000", "₹10,000+"],
    placeholder: "or type a custom amount (e.g. ₹7,500)",
  },
  {
    id: "horizon",
    type: "select-custom",
    question: "How long can you leave this\nmoney untouched?",
    hint: "The longer you stay, the more compounding works for you.",
    options: ["1–3 years", "3–5 years", "5–10 years", "10+ years"],
    placeholder: "or type custom years (e.g. 7 years)",
  },
  {
    id: "experience",
    type: "select",
    question: "Have you invested in mutual\nfunds before?",
    hint: "There's no wrong answer — this helps us calibrate.",
    options: ["Never", "Tried once or twice", "I invest regularly"],
  },
  {
    id: "incomeStability",
    type: "select",
    question: "How stable is your\nmonthly income?",
    hint: "Predictability of cash flow determines your ongoing SIP capacity.",
    options: ["Fixed salary", "Variable / irregular", "Business owner"],
  },
  {
    id: "hasEmergencyFund",
    type: "select",
    question: "Do you have emergency savings\ncovering 3+ months of expenses?",
    hint: "A liquid buffer prevents you from being forced to break your SIP early.",
    options: ["Yes", "No", "Not sure"],
  },
  {
    id: "reaction",
    type: "select",
    question: "If your SIP dropped 20% in\n3 months, you would…",
    hint: "Imagine this actually happening. Be honest.",
    isGutCheck: true,
    options: [
      "Sell everything",
      "Feel uneasy, but hold",
      "Buy more at the dip",
      "Not even check",
    ],
  },
  {
    id: "age",
    type: "select",
    question: "Which age bracket are you in?",
    hint: "This helps estimate your investment runway.",
    options: ["18–25", "26–35", "36–45", "46–55", "55+"],
  },
];

const REVERSE_STEPS = [
  {
    id: "goal",
    type: "text",
    question: "What financial goal\nare you planning for?",
    hint: 'Name your goal — e.g. "Dream House Down-payment", "Retirement Fund"',
    placeholder: "e.g. Buy a new electric SUV",
  },
  {
    id: "targetAmount",
    type: "select-custom",
    question: "How much money do you need\nto reach this goal?",
    hint: "Pick a standard corpus or type your custom target amount.",
    options: ["₹5,00,000", "₹10,00,000", "₹15,00,000", "₹25,00,000", "₹50,00,000", "₹1 Crore"],
    placeholder: "or type custom (e.g. ₹15,00,000 or 15L)",
  },
  {
    id: "horizon",
    type: "select-custom",
    question: "In how many years do you\nneed this money?",
    hint: "Your time horizon helps calculate the required monthly savings.",
    options: ["1–3 years", "3–5 years", "5–10 years", "10+ years"],
    placeholder: "or type custom years (e.g. 7 years)",
  },
  {
    id: "experience",
    type: "select",
    question: "Have you invested in mutual\nfunds before?",
    hint: "There's no wrong answer — this helps us calibrate.",
    options: ["Never", "Tried once or twice", "I invest regularly"],
  },
  {
    id: "incomeStability",
    type: "select",
    question: "How stable is your\nmonthly income?",
    hint: "Predictability of cash flow determines your ongoing SIP capacity.",
    options: ["Fixed salary", "Variable / irregular", "Business owner"],
  },
  {
    id: "hasEmergencyFund",
    type: "select",
    question: "Do you have emergency savings\ncovering 3+ months of expenses?",
    hint: "A liquid buffer prevents you from being forced to break your SIP early.",
    options: ["Yes", "No", "Not sure"],
  },
  {
    id: "reaction",
    type: "select",
    question: "If your SIP dropped 20% in\n3 months, you would…",
    hint: "Imagine this actually happening. Be honest.",
    isGutCheck: true,
    options: [
      "Sell everything",
      "Feel uneasy, but hold",
      "Buy more at the dip",
      "Not even check",
    ],
  },
  {
    id: "age",
    type: "select",
    question: "Which age bracket are you in?",
    hint: "This helps estimate your investment runway.",
    options: ["18–25", "26–35", "36–45", "46–55", "55+"],
  },
];

const LOADING_MESSAGES = [
  "Running the maths…",
  "Thinking about your goal…",
  "Checking the risk angles…",
  "Almost there…",
];

function parseYears(text) {
  if (!text) return null;
  const str = String(text).trim();
  // Handle preset ranges by taking a representative value
  if (str.includes("1–3") || str.includes("1-3")) return 3;
  if (str.includes("3–5") || str.includes("3-5")) return 5;
  if (str.includes("5–10") || str.includes("5-10")) return 10;
  if (str.includes("10+")) return 15;
  // Handle custom typed input — extract the first number found
  const match = str.match(/(\d+(?:\.\d+)?)/);
  if (match) return Math.max(1, Math.round(parseFloat(match[1])));
  return null;
}

function parseAmount(text) {
  if (!text) return 0;
  const str = String(text).trim().toLowerCase();
  const crMatch = str.match(/(\d+(?:\.\d+)?)\s*(?:cr|crore|crores)/);
  const lakhMatch = str.match(/(\d+(?:\.\d+)?)\s*(?:l|lac|lakh|lakhs)/);
  const kMatch = str.match(/(\d+(?:\.\d+)?)\s*(?:k|thousand)/);
  const directNumMatch = String(text).match(/₹?\s*(\d{1,3}(?:,\d{3})+|\d{4,})/);

  if (crMatch) return Math.round(parseFloat(crMatch[1]) * 10000000);
  if (lakhMatch) return Math.round(parseFloat(lakhMatch[1]) * 100000);
  if (kMatch) return Math.round(parseFloat(kMatch[1]) * 1000);
  if (directNumMatch) return parseInt(directNumMatch[1].replace(/,/g, ""), 10);
  const fallbackNum = Number(String(text).replace(/[^\d]/g, ""));
  return isNaN(fallbackNum) ? 0 : fallbackNum;
}

/* ═══════════════════════════════════════════════════════
   Questionnaire Component
   ═══════════════════════════════════════════════════════ */
export default function Questionnaire() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("forward"); // "forward" | "reverse"
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(0);

  const steps = useMemo(() => (mode === "forward" ? FORWARD_STEPS : REVERSE_STEPS), [mode]);
  const total = steps.length;
  const current = steps[step];
  const currentAnswer = answers[current.id] ?? "";
  const canAdvance =
    current.type === "text" || current.type === "select-custom"
      ? currentAnswer.trim().length > 0
      : !!currentAnswer;

  const handleModeChange = useCallback((newMode) => {
    if (newMode === mode) return;
    setMode(newMode);
    setStep(0);
  }, [mode]);

  const handleSelect = useCallback(
    (value) => setAnswers((a) => ({ ...a, [current.id]: value })),
    [current.id]
  );

  const handleTextChange = useCallback(
    (e) => setAnswers((a) => ({ ...a, [current.id]: e.target.value })),
    [current.id]
  );

  const handleNext = useCallback(() => {
    if (!canAdvance) return;
    if (step < total - 1) {
      setStep((s) => s + 1);
    } else {
      const years = parseYears(answers.horizon) ?? 5;

      // ── Compute Comprehensive Risk Profile ──
      const riskResult = computeRiskProfile(answers);
      const {
        score: riskScore,
        category: riskProfile,
        breakdown: riskBreakdown,
        explanation: riskExplanation,
        bestRate,
        downsideRate,
        riskLanguage,
      } = riskResult;

      const rawGoal = (answers.goal || "").trim();
      let goalLabel = rawGoal;
      if (goalLabel.length > 35) {
        goalLabel = goalLabel.slice(0, 35) + "…";
      }

      let payload;

      if (mode === "reverse") {
        const parsedGoal = parseAmount(answers.targetAmount) || parseAmount(rawGoal) || 1500000;
        payload = {
          mode: "reverse",
          years,
          goalAmount: parsedGoal,
          goalLabel: goalLabel || "Target Goal",
          riskScore,
          riskProfile,
          riskBreakdown,
          riskExplanation,
          riskLanguage,
          bestRate,
          downsideRate,
          experience: answers.experience,
          reaction: answers.reaction,
          incomeStability: answers.incomeStability,
          hasEmergencyFund: answers.hasEmergencyFund,
          age: answers.age,
        };
      } else {
        const monthlyAmount = parseAmount(answers.monthly) || 5000;
        const parsedGoal = parseAmount(rawGoal) || Math.round(monthlyAmount * years * 12 * 1.5);

        payload = {
          mode: "forward",
          monthlyAmount,
          years,
          goalAmount: parsedGoal,
          goalLabel: goalLabel || "financial goal",
          riskScore,
          riskProfile,
          riskBreakdown,
          riskExplanation,
          riskLanguage,
          bestRate,
          downsideRate,
          experience: answers.experience,
          reaction: answers.reaction,
          incomeStability: answers.incomeStability,
          hasEmergencyFund: answers.hasEmergencyFund,
          age: answers.age,
        };
      }

      try {
        localStorage.setItem("nivesh_sip_answers", JSON.stringify(payload));
      } catch (e) {
        console.error("Failed to persist answers to localStorage", e);
      }

      setLoading(true);
      let msgIdx = 0;
      const interval = setInterval(() => {
        msgIdx = (msgIdx + 1) % LOADING_MESSAGES.length;
        setLoadingMsg(msgIdx);
      }, 1200);
      setTimeout(() => {
        clearInterval(interval);
        navigate("/results", { state: payload });
      }, 3600);
    }
  }, [canAdvance, step, total, answers, mode, navigate]);

  const handleBack = useCallback(() => {
    if (step > 0) setStep((s) => s - 1);
  }, [step]);

  // ── Enter key → advance on ALL step types ──
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Enter" && canAdvance && !loading) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [canAdvance, loading, handleNext]);

  /* ── Loading State (High-Tech Engine Animation) ── */
  if (loading) {
    const progressPercent = Math.min(100, Math.round(((loadingMsg + 1) / LOADING_MESSAGES.length) * 100));
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-paper-50 px-6 dark:bg-ink-900 transition-colors">
        <div className="relative flex flex-col items-center max-w-sm text-center">

          {/* Outer glowing pulsing orb */}
          <div className="relative mb-8 flex h-24 w-24 items-center justify-center">
            <div className="absolute inset-0 animate-ping rounded-full bg-marigold-500/20 duration-1000" />
            <div className="absolute -inset-2 animate-spin rounded-full border-2 border-dashed border-marigold-500/40" style={{ animationDuration: "8s" }} />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-ink-900 dark:bg-ink-800 text-marigold-500 shadow-xl border border-marigold-500/30">
              <PiCpu className="text-4xl animate-pulse" />
            </div>
          </div>

          {/* Engine Status Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-marigold-500/30 bg-marigold-500/10 px-3.5 py-1 text-xs font-semibold text-marigold-600 dark:text-marigold-400">
            <PiSparkle className="animate-spin text-sm" style={{ animationDuration: "3s" }} />
            <span>NIVESH REALITY ENGINE v2.0</span>
          </div>

          {/* Dynamic Loading Step Text */}
          <h2 key={loadingMsg} className="animate-fade-in text-lg sm:text-xl font-bold text-ink-900 dark:text-paper-50 tracking-tight min-h-[3.5rem] flex items-center justify-center">
            {LOADING_MESSAGES[loadingMsg]}
          </h2>

          {/* Animated Progress Bar */}
          <div className="mt-4 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-ink-800 h-2 shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-marigold-500 to-banyan-500 transition-all duration-700 ease-out rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="mt-2 flex w-full justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <span>MONTE CARLO (1000 PASSES)</span>
            <span>{progressPercent}%</span>
          </div>

          {/* Live Feature Badges */}
          <div className="mt-8 grid grid-cols-2 gap-2 text-left text-xs">
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-paper-100/60 dark:bg-ink-800/60 px-3 py-2 text-slate-700 dark:text-slate-300">
              <PiChartLineUp className="text-banyan-500 shrink-0" />
              <span className="truncate">Step-Up Projections</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-paper-100/60 dark:bg-ink-800/60 px-3 py-2 text-slate-700 dark:text-slate-300">
              <PiShieldCheck className="text-kumkum-500 shrink-0" />
              <span className="truncate">Drawdown Stress Test</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const gridCols =
    current.options?.length === 3
      ? "grid-cols-1 sm:grid-cols-3"
      : current.options?.length === 6
        ? "grid-cols-2 sm:grid-cols-3"
        : current.options?.length === 5
          ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-5"
          : "grid-cols-2 md:grid-cols-4";

  return (
    <div className="flex min-h-dvh flex-col bg-paper-50 dark:bg-ink-900 transition-colors">
      {/* ── Top bar ── */}
      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
        {step > 0 ? (
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-ink-900 transition-colors hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50 dark:hover:bg-ink-700"
          >
            <PiArrowLeft className="text-sm" />
            Back
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-ink-900 transition-colors hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50 dark:hover:bg-ink-700"
          >
            <PiArrowLeft className="text-sm" />
            Back
          </button>
        )}

        <div className="flex items-center gap-3">
          <ThemeToggle className="border border-slate-200 text-slate-500 hover:text-ink-900 hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50/60 dark:hover:text-paper-50 dark:hover:bg-ink-700" />
          <div className="flex items-center gap-2 text-ink-900 dark:text-paper-50">
            <PiPulse className="text-2xl text-marigold-500" />
            <span className="text-xl font-semibold tracking-tight">Nivesh</span>
          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <section className="flex flex-1 flex-col items-center justify-center px-6 pb-16">
        {/* Mode Switch Pills */}
        <div className="mb-6 flex items-center justify-center">
          <div className="inline-flex rounded-full border border-slate-200 p-1 bg-paper-100 dark:border-ink-600 dark:bg-ink-800 shadow-sm">
            <button
              type="button"
              onClick={() => handleModeChange("forward")}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-semibold transition-all",
                mode === "forward"
                  ? "bg-marigold-500 text-ink-900 shadow-sm"
                  : "text-slate-500 hover:text-ink-900 dark:text-paper-100/60 dark:hover:text-paper-50"
              )}
            >
              Plan by monthly SIP
            </button>
            <button
              type="button"
              onClick={() => handleModeChange("reverse")}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-semibold transition-all",
                mode === "reverse"
                  ? "bg-marigold-500 text-ink-900 shadow-sm"
                  : "text-slate-500 hover:text-ink-900 dark:text-paper-100/60 dark:hover:text-paper-50"
              )}
            >
              Plan by goal amount
            </button>
          </div>
        </div>

        {/* Progress dots */}
        <div className="mb-8 flex items-center gap-2">
          {steps.map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-2.5 w-2.5 rounded-full transition-colors duration-200",
                i <= step ? "bg-marigold-500" : "bg-slate-200 dark:bg-ink-600"
              )}
            />
          ))}
          <span className="ml-3 text-xs font-medium text-slate-500 dark:text-paper-100/50">
            Step {step + 1} of {total}
          </span>
        </div>

        {/* Question — animated */}
        <div key={`${mode}-${step}`} className="animate-slide-in w-full max-w-xl text-center">
          {current.isGutCheck && (
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-kumkum-500/10">
              <PiTrendDown className="text-2xl text-kumkum-500" />
            </div>
          )}

          <h1 className="text-2xl sm:text-3xl font-semibold leading-snug tracking-tight text-ink-900 whitespace-pre-line dark:text-paper-50">
            {current.question}
          </h1>
          <p className="mt-3 text-sm font-normal text-slate-500 dark:text-paper-100/50">
            {current.hint}
          </p>

          {/* Text input */}
          {current.type === "text" && (
            <div className="mt-10">
              <input
                id={`q-${current.id}`}
                type="text"
                value={currentAnswer}
                onChange={handleTextChange}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && canAdvance) {
                    e.preventDefault();
                    handleNext();
                  }
                }}
                placeholder={current.placeholder}
                autoFocus
                className="w-full border-b-2 border-slate-200 bg-transparent pb-3 text-center text-lg font-normal text-ink-900 placeholder:text-slate-500/50 transition-colors focus:border-marigold-500 focus:outline-none dark:border-ink-600 dark:text-paper-50 dark:placeholder:text-paper-100/30 tabular-nums"
              />
            </div>
          )}

          {/* Select-Custom input (used in Reverse mode for Target Amount) */}
          {current.type === "select-custom" && (
            <div className="mx-auto mt-8 max-w-lg">
              <div className={cn("grid gap-3", gridCols)}>
                {current.options.map((opt) => {
                  const isSelected = currentAnswer === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(opt)}
                      className={cn(
                        "flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-medium transition-all duration-150 tabular-nums",
                        isSelected
                          ? "border-2 border-marigold-500 bg-marigold-500/5 text-ink-900 dark:text-paper-50"
                          : "border border-slate-200 bg-paper-50 text-ink-900 hover:bg-paper-100 dark:border-ink-600 dark:bg-ink-700 dark:text-paper-50 dark:hover:bg-ink-600"
                      )}
                    >
                      {isSelected && (
                        <PiCheckCircle className="shrink-0 text-base text-marigold-500" />
                      )}
                      {opt}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <input
                  id={`q-${current.id}-custom`}
                  type="text"
                  value={currentAnswer}
                  onChange={handleTextChange}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && canAdvance) {
                      e.preventDefault();
                      handleNext();
                    }
                  }}
                  placeholder={current.placeholder}
                  className="w-full border-b-2 border-slate-200 bg-transparent pb-2 text-center text-base font-normal text-ink-900 placeholder:text-slate-500/50 transition-colors focus:border-marigold-500 focus:outline-none dark:border-ink-600 dark:text-paper-50 dark:placeholder:text-paper-100/30 tabular-nums"
                />
              </div>
            </div>
          )}

          {/* Standard Selectable option cards */}
          {current.type === "select" && (
            <div className={cn("mx-auto mt-10 grid max-w-lg gap-3", gridCols)}>
              {current.options.map((opt) => {
                const isSelected = currentAnswer === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelect(opt)}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-2xl px-4 py-4 text-sm font-medium transition-all duration-150",
                      isSelected
                        ? "border-2 border-marigold-500 bg-marigold-500/5 text-ink-900 dark:text-paper-50"
                        : "border border-slate-200 bg-paper-50 text-ink-900 hover:bg-paper-100 dark:border-ink-600 dark:bg-ink-700 dark:text-paper-50 dark:hover:bg-ink-600"
                    )}
                  >
                    {isSelected && (
                      <PiCheckCircle className="shrink-0 text-base text-marigold-500" />
                    )}
                    {opt}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Next / Finish & Back Buttons */}
        <div className="mt-12 flex items-center justify-center gap-4">
          {step > 0 && (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-ink-900 transition-all hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50 dark:hover:bg-ink-700 cursor-pointer"
            >
              <PiArrowLeft className="text-base" />
              Back
            </button>
          )}
          <button
            type="button"
            onClick={handleNext}
            disabled={!canAdvance}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold transition-all cursor-pointer",
              canAdvance
                ? "bg-marigold-500 text-ink-900 shadow-lg shadow-marigold-500/20 hover:bg-marigold-600"
                : "cursor-not-allowed bg-slate-200 text-slate-500 dark:bg-ink-600 dark:text-paper-100/40"
            )}
          >
            {step === total - 1 ? "See my results" : "Next"}
            <PiArrowRight className="text-base" />
          </button>
        </div>
      </section>
    </div>
  );
}
