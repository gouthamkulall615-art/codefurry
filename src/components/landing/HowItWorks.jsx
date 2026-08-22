import { PiUserFocus, PiCpu, PiChartLineUp, PiArrowRight } from "react-icons/pi";
import { Link } from "react-router-dom";
import { useInView } from "../../lib/useInView";
import { cn } from "../../lib/utils";

const STEPS = [
  {
    number: "01",
    icon: PiUserFocus,
    title: "Tell us about yourself",
    description:
      "Share your age, investment runway, target goals, and monthly SIP amount in under 2 minutes.",
    badge: "Input Details",
  },
  {
    number: "02",
    icon: PiCpu,
    title: "We analyze your SIP",
    description:
      "Nivesh stress-tests your plan against historical market drawdowns, inflation, and your personal risk profile.",
    badge: "Risk Engine",
  },
  {
    number: "03",
    icon: PiChartLineUp,
    title: "Get your reality check",
    description:
      "Receive a clear SIP Health Score, downside protection metrics, and honest, actionable recommendations.",
    badge: "Actionable Plan",
  },
];

export default function HowItWorks() {
  const [ref, inView] = useInView();

  return (
    <section id="how-it-works" ref={ref} className="py-12 sm:py-16 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-paper-100 dark:bg-ink-900 border border-slate-200 dark:border-white/10 px-3.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
            <span>Simple 3-Step Process</span>
          </div>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-ink-900 dark:text-paper-50 leading-[1.18]">
            How Nivesh works
          </h2>
          <p className="mt-3.5 text-base sm:text-lg font-normal leading-relaxed text-slate-600 dark:text-slate-300">
            Get complete clarity on your investment journey in three simple steps.
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={cn(
                  "group relative rounded-3xl border border-slate-200/80 dark:border-white/10 bg-paper-50 dark:bg-ink-900 p-7 sm:p-8 shadow-card dark:shadow-card-dark transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float dark:hover:shadow-float-dark hover:border-marigold-500/40 flex flex-col justify-between",
                  inView ? "animate-slide-up" : "opacity-0"
                )}
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                {/* Step Number Badge */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl sm:text-3xl font-semibold text-slate-300 dark:text-ink-700 transition-colors group-hover:text-marigold-500 tabular-nums">
                      {step.number}
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-paper-100 dark:bg-ink-800 text-marigold-500 border border-slate-200/60 dark:border-white/10 shadow-sm transition-transform group-hover:scale-110">
                      <Icon className="text-2xl" />
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg sm:text-xl font-semibold tracking-tight text-ink-900 dark:text-paper-50">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-white/10 flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>{step.badge}</span>
                  <span className="text-marigold-600 dark:text-marigold-400 tabular-nums font-semibold">Step {idx + 1}/3</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA prompt */}
        <div className="mt-12 text-center">
          <Link
            to="/questionnaire"
            className="inline-flex items-center gap-2 text-sm font-semibold text-marigold-600 dark:text-marigold-400 hover:text-marigold-500 group"
          >
            <span>Ready to see your reality check? Start now</span>
            <PiArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
