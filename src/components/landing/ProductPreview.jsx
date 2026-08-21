import {
  PiTrendUp,
  PiShieldCheck,
  PiSparkle,
  PiCheckCircle,
  PiCalendarBlank,
  PiCoins,
  PiWarningCircle,
  PiPulse,
} from "react-icons/pi";
import { useInView } from "../../lib/useInView";
import { cn } from "../../lib/utils";

export default function ProductPreview() {
  const [ref, inView] = useInView();

  return (
    <section id="product-preview" ref={ref} className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-paper-100 dark:bg-ink-900 border border-slate-200 dark:border-white/10 px-3.5 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Product Preview</span>
          </div>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink-900 dark:text-paper-50">
            Engineered for clarity, not complexity.
          </h2>
          <p className="mt-4 font-body text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Experience what your comprehensive SIP assessment looks like before committing your hard-earned savings.
          </p>
        </div>

        {/* ── Large Interactive Product Mockup ── */}
        <div
          className={cn(
            "mt-14 sm:mt-16 rounded-3xl border border-slate-200/80 dark:border-white/15 bg-paper-50 dark:bg-ink-900 shadow-2xl p-5 sm:p-8 lg:p-10 transition-all duration-500",
            inView ? "animate-slide-up" : "opacity-0"
          )}
        >
          {/* Top Mockup Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 pb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-900 dark:bg-ink-800 text-marigold-500 shadow-sm">
                <PiPulse className="text-xl" />
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-ink-900 dark:text-paper-50">
                  Assessment: ₹25,00,000 House Downpayment
                </h3>
                <p className="font-body text-xs text-slate-500 dark:text-slate-400">
                  Target Horizon: 10 Years (2026 – 2036) · Monthly SIP: ₹15,000
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-banyan-500/10 border border-banyan-500/20 px-3 py-1 text-xs font-bold text-banyan-600 dark:text-banyan-400">
                <PiCheckCircle />
                High Feasibility
              </span>
            </div>
          </div>

          {/* Core Analytics Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Left: Score & Key Stats (4 cols) */}
            <div className="md:col-span-4 flex flex-col gap-5">
              {/* Health Score Pill */}
              <div className="rounded-2xl bg-paper-100 dark:bg-ink-800 p-6 border border-slate-200/60 dark:border-white/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  SIP Health Score
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-mono text-5xl font-extrabold text-ink-900 dark:text-paper-50">
                    84
                  </span>
                  <span className="font-mono text-base text-slate-400">/100</span>
                  <span className="ml-auto rounded-full bg-marigold-500/15 px-3 py-1 text-xs font-bold text-marigold-600 dark:text-marigold-400">
                    Strong
                  </span>
                </div>
                <p className="mt-3 font-body text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Your plan has an 88% probability of achieving or exceeding your downpayment target without excessive risk exposure.
                </p>
              </div>

              {/* Goal Progress Breakdown */}
              <div className="rounded-2xl bg-paper-100 dark:bg-ink-800 p-6 border border-slate-200/60 dark:border-white/10 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Corpus Estimates
                  </p>
                  <div className="mt-4 space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-slate-600 dark:text-slate-300">Expected (12% CAGR)</span>
                        <span className="font-mono font-bold text-banyan-600 dark:text-banyan-400">
                          ₹34,80,000
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full rounded-full bg-slate-200 dark:bg-ink-700 overflow-hidden">
                        <div className="h-full w-[95%] rounded-full bg-banyan-500" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-slate-600 dark:text-slate-300">Stress-Tested (8% CAGR)</span>
                        <span className="font-mono font-bold text-kumkum-500">
                          ₹27,40,000
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full rounded-full bg-slate-200 dark:bg-ink-700 overflow-hidden">
                        <div className="h-full w-[78%] rounded-full bg-marigold-500" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-white/5 flex items-center justify-between text-xs text-slate-500">
                  <span>Target: ₹25,00,000</span>
                  <span className="font-bold text-banyan-600 dark:text-banyan-400">Surplus: +₹2.4L min</span>
                </div>
              </div>
            </div>

            {/* Right: Chart & Recommendations (8 cols) */}
            <div className="md:col-span-8 flex flex-col gap-5">
              {/* High-fidelity Growth Projection Chart */}
              <div className="rounded-2xl bg-paper-100 dark:bg-ink-800 p-6 border border-slate-200/60 dark:border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h4 className="font-display text-base font-bold text-ink-900 dark:text-paper-50">
                      Multi-Scenario Wealth Trajectory
                    </h4>
                    <p className="font-body text-xs text-slate-500 dark:text-slate-400">
                      Solid line: Best Case · Dashed line: Downside Bear Market
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono">
                    <span className="flex items-center gap-1.5 text-banyan-600 dark:text-banyan-400 font-semibold">
                      <span className="h-2 w-2 rounded-full bg-banyan-500" />
                      Best Case
                    </span>
                    <span className="flex items-center gap-1.5 text-kumkum-500 font-semibold">
                      <span className="h-2 w-2 rounded-full bg-kumkum-500" />
                      Downside
                    </span>
                  </div>
                </div>

                <svg viewBox="0 0 540 180" fill="none" className="w-full h-48 sm:h-56" aria-hidden="true">
                  <defs>
                    <linearGradient id="prevBestGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2F6F5E" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#2F6F5E" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Grid Lines */}
                  <line x1="40" y1="20" x2="520" y2="20" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="2 6" />
                  <line x1="40" y1="60" x2="520" y2="60" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="2 6" />
                  <line x1="40" y1="100" x2="520" y2="100" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="2 6" />
                  <line x1="40" y1="140" x2="520" y2="140" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="2 6" />

                  {/* Area Fill */}
                  <path
                    d="M40 160 C120 150, 200 120, 280 85 C360 50, 440 30, 520 18 L520 160 L40 160 Z"
                    fill="url(#prevBestGrad)"
                  />

                  {/* Target Threshold Line */}
                  <line x1="40" y1="75" x2="520" y2="75" stroke="#E8A33D" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
                  <text x="520" y="70" fill="#E8A33D" fontSize="9" fontFamily="'IBM Plex Mono', monospace" textAnchor="end">
                    Target: ₹25L
                  </text>

                  {/* Best Case Curve */}
                  <path
                    d="M40 160 C120 150, 200 120, 280 85 C360 50, 440 30, 520 18"
                    stroke="#2F6F5E"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />

                  {/* Downside Curve */}
                  <path
                    d="M40 160 C120 153, 200 135, 280 110 C360 90, 440 75, 520 62"
                    stroke="#C1503F"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    strokeLinecap="round"
                  />

                  {/* X Axis Labels */}
                  <text x="40" y="174" fill="currentColor" fillOpacity="0.5" fontSize="10" fontFamily="'IBM Plex Mono', monospace">2026</text>
                  <text x="160" y="174" fill="currentColor" fillOpacity="0.5" fontSize="10" fontFamily="'IBM Plex Mono', monospace">2028</text>
                  <text x="280" y="174" fill="currentColor" fillOpacity="0.5" fontSize="10" fontFamily="'IBM Plex Mono', monospace">2031</text>
                  <text x="400" y="174" fill="currentColor" fillOpacity="0.5" fontSize="10" fontFamily="'IBM Plex Mono', monospace">2034</text>
                  <text x="520" y="174" fill="currentColor" fillOpacity="0.5" fontSize="10" fontFamily="'IBM Plex Mono', monospace" textAnchor="end">2036</text>
                </svg>
              </div>

              {/* Nivesh Reality Assessment Card */}
              <div className="rounded-2xl border-l-4 border-marigold-500 bg-paper-100 dark:bg-ink-800 p-5 shadow-sm">
                <div className="flex items-center gap-2 text-marigold-600 dark:text-marigold-400">
                  <PiSparkle className="text-base" />
                  <span className="font-body text-xs font-bold uppercase tracking-wider">
                    Nivesh Reality Assessment
                  </span>
                </div>
                <p className="mt-2 font-body text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  &ldquo;Your ₹15k monthly allocation holds comfortably through market corrections. To further buffer against the 2035–2036 exit horizon, consider stepping up your SIP by 8% annually.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
