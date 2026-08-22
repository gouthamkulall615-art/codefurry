import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  PiTarget,
  PiShieldWarning,
  PiHeartbeat,
  PiSparkle,
  PiChartLine,
  PiCheckSquareOffset,
} from "react-icons/pi";
import { useInView } from "../../lib/useInView";
import { cn } from "../../lib/utils";

const FEATURES = [
  {
    icon: PiTarget,
    title: "Goal Alignment",
    description:
      "Understand whether your investment strategy and monthly SIP actually match your target timeframe and required corpus.",
    tag: "Target Fit",
    slug: "goal-alignment",
  },
  {
    icon: PiShieldWarning,
    title: "Risk Reality",
    description:
      "Discover how you'd react when a 20% drawdown strikes, ensuring your portfolio asset mix won't panic you out of compounding.",
    tag: "Drawdown Proof",
    slug: "risk-reality",
  },
  {
    icon: PiHeartbeat,
    title: "SIP Health",
    description:
      "Measure consistency and affordability so your monthly commitment is sustainable without disrupting everyday life.",
    tag: "Sustainability",
    slug: "sip-health",
  },
  {
    icon: PiSparkle,
    title: "Personalized Insights",
    description:
      "Get tailored, bias-free AI assessments that explain the exact trade-offs of increasing SIP vs. extending your investment runway.",
    tag: "Smart Engine",
    slug: "personalized-insights",
  },
  {
    icon: PiChartLine,
    title: "Scenario Analysis",
    description:
      "Stress-test against both historical bull runs and prolonged bear markets to see the realistic band of your final wealth.",
    tag: "Monte Carlo",
    slug: "scenario-analysis",
  },
  {
    icon: PiCheckSquareOffset,
    title: "Clear Decisions",
    description:
      "Turn confusing financial jargon and abstract percentages into actionable, plain-English steps you can execute today.",
    tag: "Zero Jargon",
    slug: "clear-decisions",
  },
];

function FeatureCard({ feature, index, inView }) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const Icon = feature.icon;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "group relative rounded-3xl border border-slate-200/80 dark:border-white/10 bg-paper-50 dark:bg-ink-900 p-5 sm:p-8 shadow-card dark:shadow-card-dark transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float dark:hover:shadow-float-dark hover:border-marigold-500/40 overflow-hidden flex flex-col justify-between",
        inView ? "animate-slide-up" : "opacity-0"
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Interactive cursor highlight inside card */}
      {isHovered && (
        <div
          className="pointer-events-none absolute -inset-px opacity-100 transition-opacity duration-300 -z-0"
          style={{
            background: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, rgba(232, 163, 61, 0.09), transparent 60%)`,
          }}
          aria-hidden="true"
        />
      )}

      <div>
        <div className="flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-paper-100 dark:bg-ink-800 text-marigold-500 border border-slate-200/60 dark:border-white/10 shadow-sm transition-transform duration-200 group-hover:scale-110">
            <Icon className="text-2xl" />
          </div>
          <span className="rounded-full bg-slate-200/50 dark:bg-ink-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300">
            {feature.tag}
          </span>
        </div>

        <h3 className="mt-5 text-lg sm:text-xl font-semibold tracking-tight text-ink-900 dark:text-paper-50">
          {feature.title}
        </h3>
        <p className="mt-2.5 text-sm font-normal leading-relaxed text-slate-600 dark:text-slate-300">
          {feature.description}
        </p>
      </div>

      <Link
        to={`/features#${feature.slug}`}
        className="mt-5 flex items-center gap-1 text-xs font-medium text-marigold-600 dark:text-marigold-400 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 hover:gap-2"
      >
        <span>Explore feature</span>
        <span>→</span>
      </Link>
    </div>
  );
}

export default function Features() {
  const [ref, inView] = useInView();

  return (
    <section id="features" ref={ref} className="py-12 sm:py-16 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-paper-100 dark:bg-ink-900 border border-slate-200 dark:border-white/10 px-3.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
            <span>Intelligent SIP Assessment</span>
          </div>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-ink-900 dark:text-paper-50 leading-[1.18]">
            More than a SIP calculator.
          </h2>
          <p className="mt-3.5 text-base sm:text-lg font-normal leading-relaxed text-slate-600 dark:text-slate-300">
            Traditional calculators only show you compounding graphs in ideal worlds.
            Nivesh prepares you for how markets actually behave.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FEATURES.map((feature, idx) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              index={idx}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
