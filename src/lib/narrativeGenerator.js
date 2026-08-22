import { formatINR } from "./sipCalculator";

/**
 * Generates a plain-language explanation of the user's plan deterministically —
 * with no external API calls, zero latency, and natural phrasing that adapts
 * to real numbers, goal progress, and risk preferences.
 *
 * @param {Object} data
 * @param {string} [data.mode]           - "forward" | "reverse"
 * @param {string} [data.goalLabel]      - e.g. "House Downpayment"
 * @param {number} [data.years]          - e.g. 5
 * @param {string} [data.riskLanguage]   - collected user risk preference
 * @param {number} [data.bestFinal]      - projected best corpus
 * @param {number} [data.downsideFinal]  - projected downside corpus
 * @param {number} [data.goalAmount]     - target goal amount
 * @param {number} [data.monthlyAmount]  - monthly SIP amount
 * @param {number} [data.requiredSipBest]
 * @param {number} [data.requiredSipDownside]
 * @returns {string}
 */
export function generateNarrative(data = {}) {
  const {
    mode = "forward",
    goalLabel = "your financial goal",
    years = 5,
    riskLanguage = "you balance growth with controlled volatility",
    bestFinal = 0,
    downsideFinal = 0,
    goalAmount = 0,
    monthlyAmount = 0,
    requiredSipBest = 0,
    requiredSipDownside = 0,
  } = data;

  const isReverse = mode === "reverse";
  const pctOfTarget = goalAmount ? Math.round((downsideFinal / goalAmount) * 100) : null;

  // Opening sentence acknowledging risk preference
  const opening = `Since ${riskLanguage}, this plan is specifically calibrated to protect your compounding journey.`;

  if (isReverse) {
    const sipRange =
      requiredSipBest && requiredSipDownside
        ? `investing between ${formatINR(requiredSipBest)} and ${formatINR(requiredSipDownside)} per month`
        : `a monthly contribution of ${formatINR(monthlyAmount || requiredSipBest || 5000)}`;

    return `${opening} To comfortably reach your ${formatINR(goalAmount)} target for ${goalLabel} in ${years} years, ${sipRange} keeps you on track across varying market cycles.`;
  }

  // Forward mode outcome framing based on downside vs goal target
  let outcomeLine;
  if (pctOfTarget === null || !goalAmount) {
    outcomeLine = `Over ${years} years, your plan could build to ${formatINR(bestFinal)} in an optimistic market, and ${formatINR(downsideFinal)} even in a conservative market.`;
  } else if (pctOfTarget >= 100) {
    outcomeLine = `Even in a weaker market cycle, your plan is projected to fully reach ${formatINR(downsideFinal)}, surpassing your ${formatINR(goalAmount)} target for ${goalLabel} — putting you in a strong, resilient position.`;
  } else if (pctOfTarget >= 80) {
    outcomeLine = `Your downside projection of ${formatINR(downsideFinal)} still reaches ${pctOfTarget}% of your ${formatINR(goalAmount)} target for ${goalLabel}, leaving you within striking distance even during tougher years.`;
  } else if (pctOfTarget >= 50) {
    outcomeLine = `In a more cautious market, you would reach approximately ${pctOfTarget}% of your ${formatINR(goalAmount)} target for ${goalLabel} (${formatINR(downsideFinal)}). This is steady progress, though a small top-up can help bridge the gap.`;
  } else {
    outcomeLine = `A prolonged conservative market could leave you at ${pctOfTarget}% of your ${formatINR(goalAmount)} target for ${goalLabel} (${formatINR(downsideFinal)}). You may want to consider increasing your monthly contribution to strengthen your margin of safety.`;
  }

  return `${opening} ${outcomeLine}`;
}
