import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  PiArrowRight,
  PiTarget,
  PiShieldCheck,
  PiLightbulb,
  PiLockKey,
} from "react-icons/pi";
import MagneticButton from "../MagneticButton";
import DashboardMockup from "./DashboardMockup";

export default function Hero() {
  const heroRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mouse-x", `${x}px`);
    el.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleScrollToHowItWorks = (e) => {
    e.preventDefault();
    const target = document.querySelector("#how-it-works");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
      style={{
        backgroundImage: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 30%), rgba(232, 163, 61, 0.08), transparent 45%)`,
      }}
    >
      {/* Background subtle grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 dark:opacity-20 pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* ── Left Column: Copy & CTAs (7 cols on lg) ── */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-marigold-500/30 bg-marigold-500/10 px-3.5 py-1.5 text-xs font-medium text-marigold-600 dark:text-marigold-400 shadow-sm backdrop-blur-sm animate-fade-in">
              <span className="h-2 w-2 rounded-full bg-marigold-500 animate-pulse" />
              <span>Your Personal SIP Reality Check</span>
            </div>

            {/* Main Heading */}
            <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-ink-900 dark:text-paper-50 leading-[1.15] text-balance">
              Know if you can actually{" "}
              <span className="relative inline-block text-marigold-500 dark:text-marigold-400 font-semibold">
                handle the ride.
                {/* Subtle highlight bar */}
                <span
                  className="absolute -bottom-1 left-0 right-0 h-1.5 rounded-full bg-marigold-500/20 dark:bg-marigold-400/20"
                  aria-hidden="true"
                />
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="mt-5 max-w-xl text-base sm:text-lg font-normal leading-relaxed text-slate-600 dark:text-slate-300">
              Nivesh checks your SIP against your real goals and risk tolerance
              — before the market does it for you.
            </p>

            {/* 3 Benefit Indicators */}
            <div className="mt-6 flex flex-wrap items-center gap-y-2 gap-x-5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-1.5">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-banyan-500/15 text-banyan-600 dark:text-banyan-400">
                  <PiTarget className="text-xs" />
                </div>
                <span>Goal-based analysis</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-banyan-500/15 text-banyan-600 dark:text-banyan-400">
                  <PiShieldCheck className="text-xs" />
                </div>
                <span>Risk tolerance check</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-banyan-500/15 text-banyan-600 dark:text-banyan-400">
                  <PiLightbulb className="text-xs" />
                </div>
                <span>Personalized insights</span>
              </div>
            </div>

            {/* CTAs Row */}
            <div id="hero-cta" className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton strength={0.3} maxDistance={8}>
                <Link
                  to="/questionnaire"
                  className="inline-flex items-center gap-2 rounded-full bg-marigold-500 px-6 py-3 text-sm sm:text-base font-semibold text-ink-950 shadow-md shadow-marigold-500/20 transition-all hover:bg-marigold-600 hover:shadow-lg active:scale-[0.98]"
                >
                  <span>Start your check-in</span>
                  <PiArrowRight className="text-base" />
                </Link>
              </MagneticButton>

              <a
                href="#how-it-works"
                onClick={handleScrollToHowItWorks}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/15 bg-paper-100/50 dark:bg-ink-900/50 px-5 py-3 text-sm font-medium text-ink-900 dark:text-paper-50 transition-all hover:bg-paper-100 dark:hover:bg-ink-800 hover:border-slate-300 dark:hover:border-white/25"
              >
                <span>See how it works</span>
              </a>
            </div>

            {/* Trust Indicator */}
            <div className="mt-8 flex items-center gap-2.5 text-xs font-normal text-slate-500 dark:text-slate-400">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200/60 dark:bg-ink-800 text-slate-600 dark:text-slate-300">
                <PiLockKey className="text-xs" />
              </div>
              <span>Trusted by investors making smarter investment decisions · 100% private</span>
            </div>
          </div>

          {/* ── Right Column: Dashboard Mockup (5 cols on lg) ── */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
