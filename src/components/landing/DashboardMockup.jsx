import {
  PiTrendUp,
  PiShieldCheck,
  PiSparkle,
  PiPulse,
  PiCheckCircleFill,
  PiWarningCircle,
} from "react-icons/pi";

export default function DashboardMockup() {
  return (
    <div className="relative w-full max-w-lg mx-auto select-none">
      {/* Background ambient glow behind mockup */}
      <div
        className="absolute -inset-4 sm:-inset-8 rounded-full bg-gradient-to-tr from-marigold-500/20 via-primary-light/15 to-banyan-500/20 blur-3xl opacity-60 dark:opacity-40 -z-10 pointer-events-none"
        aria-hidden="true"
      />

      {/* ── Main Phone / Card Container ── */}
      <div className="relative rounded-3xl border border-slate-200/80 dark:border-white/15 bg-paper-50/90 dark:bg-ink-900/90 p-5 sm:p-6 shadow-float dark:shadow-float-dark backdrop-blur-xl transition-all duration-300">
        {/* Top device bar */}
        <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-ink-900 dark:bg-ink-800 text-marigold-500 flex items-center justify-center text-sm shadow-sm">
              <PiPulse />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-tight text-ink-900 dark:text-paper-50">
                Nivesh Reality Engine
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                Live Assessment
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-banyan-500/10 px-2.5 py-1 text-[11px] font-medium text-banyan-600 dark:text-banyan-500">
            <span className="h-1.5 w-1.5 rounded-full bg-banyan-500 animate-ping" />
            <span>Optimal</span>
          </div>
        </div>

        {/* SIP Health Score Card */}
        <div className="mt-4 rounded-2xl bg-gradient-to-br from-paper-100 to-paper-50 dark:from-ink-800 dark:to-ink-850 p-5 border border-slate-200/60 dark:border-white/10 shadow-sm relative overflow-hidden">
          {/* Subtle watermarked pulse */}
          <div className="absolute right-2 -bottom-2 opacity-5 dark:opacity-10 text-8xl pointer-events-none text-marigold-500">
            <PiPulse />
          </div>

          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                SIP Health Score
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-ink-900 dark:text-paper-50 tabular-nums">
                  82
                </span>
                <span className="text-sm font-normal text-slate-400">/100</span>
              </div>
            </div>
            <div className="rounded-full bg-marigold-500/15 border border-marigold-500/30 px-2.5 py-0.5 text-xs font-semibold text-marigold-600 dark:text-marigold-400 flex items-center gap-1">
              <PiShieldCheck className="text-sm" />
              <span>Strong</span>
            </div>
          </div>

          {/* Mini progress breakdown */}
          <div className="mt-4 pt-4 border-t border-slate-200/50 dark:border-white/5 grid grid-cols-2 gap-3">
            <div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Goal Alignment
              </p>
              <div className="mt-1 flex items-center gap-2">
                <div className="h-1.5 flex-1 rounded-full bg-slate-200 dark:bg-ink-700 overflow-hidden">
                  <div className="h-full w-[92%] rounded-full bg-marigold-500" />
                </div>
                <span className="text-xs font-semibold text-ink-900 dark:text-paper-50 tabular-nums">
                  92%
                </span>
              </div>
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Consistency
              </p>
              <div className="mt-1 flex items-center gap-2">
                <div className="h-1.5 flex-1 rounded-full bg-slate-200 dark:bg-ink-700 overflow-hidden">
                  <div className="h-full w-[96%] rounded-full bg-banyan-500" />
                </div>
                <span className="text-xs font-semibold text-banyan-600 dark:text-banyan-500 tabular-nums">
                  96%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Investment Details Grid */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200/60 dark:border-white/10 bg-paper-100/50 dark:bg-ink-800/40 p-3">
            <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Monthly SIP
            </p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-ink-900 dark:text-paper-50 tabular-nums">
              ₹15,000<span className="text-xs font-normal text-slate-400">/mo</span>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/60 dark:border-white/10 bg-paper-100/50 dark:bg-ink-800/40 p-3">
            <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Target Corpus
            </p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-banyan-600 dark:text-banyan-500 tabular-nums">
              ₹1.42 Cr
            </p>
          </div>
        </div>

        {/* Mini Chart Curve in card */}
        <div className="mt-4 rounded-xl border border-slate-200/60 dark:border-white/10 bg-paper-100/30 dark:bg-ink-800/30 p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <PiTrendUp className="text-banyan-600 dark:text-banyan-500 text-xs" />
              <span className="text-[11px] font-semibold text-ink-900 dark:text-paper-50">
                10-Year Trajectory
              </span>
            </div>
            <span className="text-[10px] font-medium text-slate-400 tabular-nums">2026 → 2036</span>
          </div>
          <svg viewBox="0 0 280 50" fill="none" className="w-full h-12" aria-hidden="true">
            <path
              d="M0 45 C50 42, 100 35, 150 25 C200 15, 240 8, 280 4"
              stroke="#2F6F5E"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M0 45 C50 43, 100 39, 150 34 C200 28, 240 22, 280 18"
              stroke="#C1503F"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              strokeLinecap="round"
            />
            <circle cx="280" cy="4" r="3" fill="#2F6F5E" />
          </svg>
        </div>
      </div>

      {/* ── 4 Floating Satellite Data Cards ── */}

      {/* Floating Card 1: Top Left - Market Volatility */}
      <div
        className="hidden sm:flex absolute -top-12 -left-12 lg:-left-20 animate-float-slow items-center gap-3 rounded-2xl border border-slate-200/80 dark:border-white/15 bg-paper-50/95 dark:bg-ink-800/95 px-3.5 py-2.5 shadow-float dark:shadow-float-dark backdrop-blur-md"
        style={{ zIndex: 20 }}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-marigold-500/15 text-marigold-600 dark:text-marigold-400">
          <PiWarningCircle className="text-base" />
        </div>
        <div>
          <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
            Market Volatility
          </p>
          <p className="text-xs font-semibold text-ink-900 dark:text-paper-50">
            Medium · Stress-Tested
          </p>
        </div>
      </div>

      {/* Floating Card 2: Top Right - Goal Alignment */}
      <div
        className="hidden sm:flex absolute -top-12 -right-12 lg:-right-20 animate-float-delayed items-center gap-2.5 rounded-2xl border border-slate-200/80 dark:border-white/15 bg-paper-50/95 dark:bg-ink-800/95 px-3.5 py-2.5 shadow-float dark:shadow-float-dark backdrop-blur-md"
        style={{ zIndex: 20 }}
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-banyan-500/15 text-banyan-600 dark:text-banyan-500 text-xs font-semibold tabular-nums">
          92%
        </div>
        <div>
          <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">
            Goal Alignment
          </p>
          <p className="text-xs font-semibold text-ink-900 dark:text-paper-50">
            House Downpayment
          </p>
        </div>
      </div>

      {/* Floating Card 3: Bottom Left - SIP Consistency */}
      <div
        className="hidden sm:flex absolute -bottom-12 -left-12 lg:-left-20 animate-float-reverse items-center gap-2.5 rounded-2xl border border-slate-200/80 dark:border-white/15 bg-paper-50/95 dark:bg-ink-800/95 px-3.5 py-2.5 shadow-float dark:shadow-float-dark backdrop-blur-md"
        style={{ zIndex: 20 }}
      >
        <PiCheckCircleFill className="text-xl text-banyan-500" />
        <div>
          <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">
            Discipline Metric
          </p>
          <p className="text-xs font-semibold text-ink-900 dark:text-paper-50">
            SIP Consistency: Excellent
          </p>
        </div>
      </div>

      {/* Floating Card 4: Bottom Right - Potential Corpus */}
      <div
        className="hidden sm:flex absolute -bottom-12 -right-12 lg:-right-20 animate-float-slow items-center gap-3 rounded-2xl border border-slate-200/80 dark:border-white/15 bg-paper-50/95 dark:bg-ink-800/95 px-3.5 py-2.5 shadow-float dark:shadow-float-dark backdrop-blur-md"
        style={{ zIndex: 20 }}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-ink-900 dark:bg-ink-800 text-marigold-500 shadow-inner">
          <PiSparkle className="text-base" />
        </div>
        <div>
          <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">
            Potential Corpus
          </p>
          <p className="text-xs font-semibold text-banyan-600 dark:text-banyan-400 tabular-nums">
            ₹1.42 Cr <span className="font-normal text-[10px] text-slate-400">(Conservative)</span>
          </p>
        </div>
      </div>
    </div>
  );
}
