import { useMemo } from "react";
import {
  PiCheck,
  PiTrendUp,
  PiTarget,
  PiSparkle,
  PiFlag,
} from "react-icons/pi";
import { formatINR } from "../lib/sipCalculator";

// Mapping string icons to react-icons components
const ICON_MAP = {
  PiCheck: PiCheck,
  PiTrendUp: PiTrendUp,
  PiTarget: PiTarget,
  PiSparkle: PiSparkle,
};

export default function MilestoneTimeline({ answers, points, bestFinal, totalPrincipal }) {
  const goalAmount = answers?.goalAmount || 0;
  const startYear = points[0]?.year || new Date().getFullYear();
  const totalYears = answers?.years || 5;
  const finalYear = startYear + totalYears;

  const milestones = useMemo(() => {
    if (!points || points.length === 0) return [];

    const items = [];

    // 1. Early Discipline Milestone
    items.push({
      id: "start",
      year: startYear + 1,
      title: "First-Year Milestone",
      description: "You complete 12 months of disciplined regular savings, forming a solid habit.",
      iconName: "PiCheck",
    });

    // 2. Compounding Crossover (returns > principal invested)
    const crossoverPoint = points.find(
      (p) => p.year > startYear && p.best - p.invested >= p.invested
    );
    if (crossoverPoint) {
      items.push({
        id: "crossover",
        year: crossoverPoint.year,
        title: "Compounding Crossover",
        description: "Your accumulated investment gains now exceed your total principal contributions.",
        iconName: "PiTrendUp",
      });
    }

    // 3. Halfway Mark (portfolio >= 50% of goal)
    if (goalAmount > 0) {
      const halfwayPoint = points.find(
        (p) => p.year > startYear && p.best >= goalAmount * 0.5
      );
      if (halfwayPoint) {
        items.push({
          id: "halfway",
          year: halfwayPoint.year,
          title: "Halfway Mark",
          description: `Your corpus crosses 50% of your target ${formatINR(goalAmount, { compact: true })} goal.`,
          iconName: "PiTarget",
        });
      }
    }

    // 4. Target Unlocked
    items.push({
      id: "unlocked",
      year: finalYear,
      title: "Goal Unlocked",
      description: `Destination reached! Estimated best-case corpus hits your target goal at Year ${totalYears}.`,
      iconName: "PiSparkle",
    });

    // Deduplicate milestones by year, keeping the highest priority one if they clash
    const priority = { unlocked: 4, crossover: 3, halfway: 2, start: 1 };
    const dedupedMap = {};

    items.forEach((m) => {
      // Clamp year to projection limits
      let yr = m.year;
      if (yr > finalYear) yr = finalYear;
      if (yr < startYear) yr = startYear;

      const existing = dedupedMap[yr];
      if (!existing || priority[m.id] > priority[existing.id]) {
        dedupedMap[yr] = { ...m, year: yr };
      }
    });

    return Object.values(dedupedMap).sort((a, b) => a.year - b.year);
  }, [points, startYear, finalYear, totalYears, goalAmount]);

  if (milestones.length === 0) return null;

  return (
    <div className="animate-slide-up mt-8 rounded-2xl bg-paper-100 p-5 shadow-card sm:p-6 dark:bg-ink-700 dark:shadow-card-dark border border-slate-200/80 dark:border-ink-600/80">
      <div className="flex items-center gap-2 mb-6">
        <PiFlag className="text-xl text-marigold-500" />
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-paper-100/50">
            SIP Roadmap
          </h3>
          <h2 className="text-base font-semibold text-ink-900 dark:text-paper-50">
            Your Investment Milestones
          </h2>
        </div>
      </div>

      {/* Timeline view - Horizontal on desktop, Vertical on mobile */}
      <div className="relative flex flex-col md:flex-row items-stretch md:items-start justify-between gap-6 md:gap-4 mt-4 pt-2">
        {/* Connector Line (Desktop only) */}
        <div className="absolute top-[28px] left-[15px] right-[15px] hidden md:block h-0.5 bg-slate-200 dark:bg-ink-600/60 z-0" />

        {milestones.map((m, index) => {
          const Icon = ICON_MAP[m.iconName] || PiCheck;
          return (
            <div
              key={m.id}
              className="relative flex flex-row md:flex-col items-start md:items-center gap-4 md:gap-2 flex-1 z-10 group"
            >
              {/* Year Badge */}
              <div className="flex flex-col items-center justify-center shrink-0">
                <div className="text-[10px] md:text-xs font-semibold font-mono text-slate-500 dark:text-paper-100/50 md:mb-1.5 tabular-nums">
                  Year {m.year - startYear}
                </div>
                
                {/* Node icon circle */}
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-paper-50 dark:bg-ink-800 border-2 border-slate-200 dark:border-ink-600 text-marigold-500 group-hover:border-marigold-500 group-hover:scale-105 transition-all duration-300 shadow-sm">
                  <Icon className="text-lg" />
                </div>
              </div>

              {/* Text context */}
              <div className="flex flex-col md:items-center md:text-center mt-1 md:mt-2">
                <span className="text-xs font-semibold text-ink-900 dark:text-paper-50 group-hover:text-marigold-500 transition-colors">
                  {m.title}
                </span>
                <span className="text-[11px] font-mono text-slate-400 dark:text-paper-100/40 mb-1">
                  {m.year}
                </span>
                <p className="text-[11px] leading-relaxed text-slate-500 dark:text-paper-100/60 max-w-[200px]">
                  {m.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
