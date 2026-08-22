import { formatINR } from "./sipCalculator";

/**
 * Turns a computed SIP projection into a first-person, year-by-year story.
 * Pure function — no external API calls, deterministic, lightweight.
 *
 * @param {Object} plan - the stored plan object (mode, goalAmount, riskProfile, etc.)
 * @param {Array<{year: number, best: number, downside: number}>} points - from calculateSipProjection
 * @returns {Array<{
 *   year: number,
 *   yearNumber: number,
 *   corpus: number,
 *   bestCorpus: number,
 *   downsideCorpus: number,
 *   beat: string,
 *   progressPct: number
 * }>}
 */
export function buildInvestorTwinStory(plan = {}, points = []) {
  if (!points || points.length === 0) return [];

  const goalLabel = plan.goalLabel || "my financial goal";
  const monthly =
    plan.mode === "reverse"
      ? (plan.requiredSipBest && plan.requiredSipDownside
          ? `between ${formatINR(plan.requiredSipBest)} and ${formatINR(plan.requiredSipDownside)}`
          : `around ${formatINR(plan.monthlyAmount || 5000)}`)
      : formatINR(plan.monthlyAmount || 5000);

  const goalAmount = Number(plan.goalAmount) || 1000000;
  const startYear = points[0]?.year || new Date().getFullYear();
  const totalYears = points[points.length - 1].year - startYear || plan.years || 5;

  const beats = [];

  points.forEach((p, i) => {
    const isFirst = i === 0;
    const isLast = i === points.length - 1;
    const yearNumber = p.year - startYear;
    const bestVal = p.best ?? 0;
    const downsideVal = p.downside ?? 0;
    const representativeCorpus = bestVal || downsideVal || 0;
    const progressPct = Math.round((representativeCorpus / goalAmount) * 100);

    let beat = "";
    if (isFirst) {
      beat = `I began my investment journey by committing ${monthly} every month toward ${goalLabel}.`;
    } else if (isLast) {
      beat =
        progressPct >= 100
          ? `By year ${yearNumber}, disciplined compounding paid off: my portfolio reached ${formatINR(representativeCorpus)} — goal accomplished!`
          : `By year ${yearNumber}, I had accumulated ${formatINR(representativeCorpus)} (${progressPct}% of target), building substantial financial resilience.`;
    } else if (yearNumber <= 2) {
      beat = `In year ${yearNumber}, the initial momentum was slow as early deposits did the foundational work, but sticking to the monthly routine kept me on track.`;
    } else if (yearNumber === Math.floor(totalYears / 2) || (progressPct >= 30 && progressPct < 60)) {
      beat = `Around year ${yearNumber}, a market downturn tested my conviction. Staying disciplined and avoiding panic-selling protected my compounding engine.`;
    } else {
      beat = `By year ${yearNumber}, exponential compounding took over — accumulated returns began generating more annual wealth than my fresh contributions.`;
    }

    beats.push({
      year: p.year,
      yearNumber,
      corpus: representativeCorpus,
      bestCorpus: bestVal,
      downsideCorpus: downsideVal,
      beat,
      progressPct: Math.min(100, progressPct),
    });
  });

  return beats;
}
