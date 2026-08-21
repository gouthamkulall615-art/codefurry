import { PiDiamondsFourFill } from "react-icons/pi";

const MARQUEE_ITEMS = [
  "GOAL ALIGNMENT",
  "RISK AWARENESS",
  "SIP HEALTH",
  "PERSONALIZED INSIGHTS",
  "LONG-TERM CLARITY",
  "SMART INVESTING",
  "MARKET VOLATILITY CHECK",
  "DISCIPLINED COMPOUNDING",
];

const PILLARS = [
  { label: "Goal Based", desc: "Tied to what actually matters" },
  { label: "Risk Aware", desc: "Stress-tested for drawdowns" },
  { label: "Data Driven", desc: "No guesswork or bias" },
  { label: "Personalized", desc: "Tailored to your timeline" },
];

export default function MarqueeStrip() {
  return (
    <div className="w-full">
      {/* ── Infinite Moving Marquee Strip ── */}
      <div className="relative w-full overflow-hidden border-y border-slate-200/80 dark:border-white/10 bg-paper-100/50 dark:bg-ink-900/60 py-3.5 backdrop-blur-sm marquee-container select-none">
        {/* Gradient edge fades for seamless look */}
        <div
          className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-paper-50 dark:from-ink-950 to-transparent z-10 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-paper-50 dark:from-ink-950 to-transparent z-10 pointer-events-none"
          aria-hidden="true"
        />

        <div className="flex w-max marquee-content animate-marquee">
          {/* First loop */}
          <div className="flex items-center shrink-0">
            {MARQUEE_ITEMS.map((item, idx) => (
              <div key={`m1-${idx}`} className="flex items-center">
                <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-ink-900/80 dark:text-paper-50/80 px-4 sm:px-6">
                  {item}
                </span>
                <PiDiamondsFourFill className="text-marigold-500 text-xs shrink-0" />
              </div>
            ))}
          </div>

          {/* Second duplicated loop for seamless infinite transition */}
          <div className="flex items-center shrink-0" aria-hidden="true">
            {MARQUEE_ITEMS.map((item, idx) => (
              <div key={`m2-${idx}`} className="flex items-center">
                <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-ink-900/80 dark:text-paper-50/80 px-4 sm:px-6">
                  {item}
                </span>
                <PiDiamondsFourFill className="text-marigold-500 text-xs shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Trust & Credibility Strip ── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <p className="text-center font-body text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
          Built around disciplined investing, goal alignment and risk awareness
        </p>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.label}
              className="rounded-2xl border border-slate-200/60 dark:border-white/10 bg-paper-100/40 dark:bg-ink-900/40 p-4 sm:p-5 text-center transition-all duration-200 hover:border-marigold-500/30 hover:bg-paper-100 dark:hover:bg-ink-850"
            >
              <p className="font-display text-base font-bold text-ink-900 dark:text-paper-50">
                {pillar.label}
              </p>
              <p className="mt-1 font-body text-xs text-slate-500 dark:text-slate-400">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
