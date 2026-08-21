import { Link } from "react-router-dom";
import { PiArrowRight, PiShieldCheck, PiLockKey, PiClock } from "react-icons/pi";
import MagneticButton from "../MagneticButton";

export default function FinalCTA() {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-paper-100 to-paper-50 dark:from-ink-900 dark:to-ink-950 p-8 sm:p-14 lg:p-20 text-center shadow-2xl overflow-hidden">
          {/* Subtle Ambient Radial Glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-marigold-500/15 blur-3xl pointer-events-none -z-0"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-marigold-500/30 bg-marigold-500/10 px-3.5 py-1.5 text-xs font-medium text-marigold-600 dark:text-marigold-400 mb-6">
              <span>Free 2-Minute Reality Check</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-ink-900 dark:text-paper-50 leading-[1.15]">
              Stop guessing.
              <br />
              <span className="text-marigold-500 dark:text-marigold-400 font-semibold">
                Start knowing.
              </span>
            </h2>

            {/* Supporting Text */}
            <p className="mt-5 text-base sm:text-lg font-normal leading-relaxed text-slate-600 dark:text-slate-300">
              Understand whether your investment strategy actually fits your real-life
              goals and emotional risk tolerance before market volatility tests it for you.
            </p>

            {/* Magnetic CTA Button */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <MagneticButton strength={0.35} maxDistance={10}>
                <Link
                  to="/questionnaire"
                  className="inline-flex items-center gap-2 rounded-full bg-marigold-500 px-7 py-3.5 text-sm sm:text-base font-semibold text-ink-950 shadow-lg shadow-marigold-500/20 transition-all hover:bg-marigold-600 hover:shadow-xl active:scale-95"
                >
                  <span>Start your check-in</span>
                  <PiArrowRight className="text-base" />
                </Link>
              </MagneticButton>
            </div>

            {/* Feature checklist under CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <PiClock className="text-sm text-marigold-500" />
                Takes 2 minutes
              </span>
              <span className="flex items-center gap-1.5">
                <PiLockKey className="text-sm text-marigold-500" />
                No registration required
              </span>
              <span className="flex items-center gap-1.5">
                <PiShieldCheck className="text-sm text-marigold-500" />
                100% confidential
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
