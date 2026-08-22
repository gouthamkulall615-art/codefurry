import { runMonteCarloSimulation } from "./monteCarloSimulator.js";

/**
 * Calculates a sensible increased SIP amount (approximately +20%),
 * rounded to clean Indian rupee values.
 *
 * @param {number} currentSip
 * @returns {number}
 */
export function calculateSuggestedSipIncrease(currentSip) {
  const p = Number(currentSip) || 5000;
  const raw = p * 1.2;

  let rounded;
  if (raw < 2500) {
    rounded = Math.ceil(raw / 250) * 250;
  } else if (raw < 15000) {
    rounded = Math.ceil(raw / 500) * 500;
  } else if (raw < 50000) {
    rounded = Math.ceil(raw / 1000) * 1000;
  } else {
    rounded = Math.ceil(raw / 5000) * 5000;
  }

  if (rounded <= p) {
    rounded = p + 500;
  }
  return rounded;
}

/**
 * Calculates a sensible extended investment horizon (+1 to +2 years).
 *
 * @param {number} currentYears
 * @returns {number}
 */
export function calculateSuggestedHorizonExtension(currentYears) {
  const y = Number(currentYears) || 5;
  const extension = y <= 3 ? 1 : 2;
  return Math.min(35, y + extension);
}

/**
 * Calculates a sensible reduced target amount (approximately -10%),
 * rounded to clean Indian rupee values.
 *
 * @param {number} currentGoal
 * @returns {number}
 */
export function calculateSuggestedGoalReduction(currentGoal) {
  const g = Number(currentGoal) || 1000000;
  const raw = g * 0.9;

  let rounded;
  if (raw >= 10000000) {
    rounded = Math.floor(raw / 500000) * 500000;
  } else if (raw >= 1000000) {
    rounded = Math.floor(raw / 50000) * 50000;
  } else if (raw >= 100000) {
    rounded = Math.floor(raw / 10000) * 10000;
  } else {
    rounded = Math.floor(raw / 5000) * 5000;
  }

  if (rounded >= g || rounded <= 0) {
    rounded = Math.max(10000, Math.round(g * 0.9));
  }
  return rounded;
}

/**
 * Evaluates 3 actionable levers (Increase SIP, Extend Horizon, Reduce Target)
 * by simulating each modified scenario with the exact same Monte Carlo parameters.
 *
 * @param {Object} params
 * @param {number} params.monthlyAmount      - current SIP contribution per month (₹)
 * @param {number} params.years              - current horizon in years
 * @param {number} params.goalAmount         - target corpus (₹)
 * @param {number} params.meanReturn         - expected annual return rate
 * @param {number} params.volatility         - annual return standard deviation
 * @param {number} [params.simulations=1000] - number of Monte Carlo paths
 * @param {number} [params.currentProbability] - existing baseline success rate
 * @param {number} [params.startYear]        - calendar start year
 * @returns {{
 *   current: {
 *     monthlyAmount: number,
 *     years: number,
 *     goalAmount: number,
 *     probability: number,
 *     status: 'resilient' | 'moderate' | 'needs_boost'
 *   },
 *   increaseSip: {
 *     type: 'sip',
 *     title: 'Increase your SIP',
 *     originalValue: number,
 *     newValue: number,
 *     probability: number,
 *     diffPoints: number,
 *     explanation: string
 *   },
 *   extendHorizon: {
 *     type: 'horizon',
 *     title: 'Extend your horizon',
 *     originalValue: number,
 *     newValue: number,
 *     probability: number,
 *     diffPoints: number,
 *     explanation: string
 *   },
 *   reduceTarget: {
 *     type: 'target',
 *     title: 'Reduce your target',
 *     originalValue: number,
 *     newValue: number,
 *     probability: number,
 *     diffPoints: number,
 *     explanation: string
 *   },
 *   recommendedId: 'horizon' | 'sip' | 'target' | null,
 *   recommendedReason: string
 * }}
 */
export function calculatePlanAlternatives({
  monthlyAmount,
  years,
  goalAmount,
  meanReturn = 0.12,
  volatility = 0.15,
  simulations = 1000,
  currentProbability,
  startYear = new Date().getFullYear(),
  stepUpPct = 0,
}) {
  const p = Number(monthlyAmount) || 0;
  const y = Number(years) || 0;
  const g = Number(goalAmount) || 0;

  // Derive current baseline probability if not passed in
  let baseProb = currentProbability;
  if (baseProb === undefined || baseProb === null) {
    const baseSim = runMonteCarloSimulation({
      monthlyAmount: p,
      years: y,
      meanReturn,
      volatility,
      simulations,
      goalAmount: g,
      startYear,
      stepUpPct,
    });
    baseProb = baseSim.probabilityOfSuccess ?? 0;
  }

  const basePercent = Math.round(baseProb * 100);

  // Status classification
  let status = "moderate";
  if (basePercent >= 85) {
    status = "resilient";
  } else if (basePercent < 45) {
    status = "needs_boost";
  }

  // 1. Lever 1: Increase SIP
  const newSip = calculateSuggestedSipIncrease(p);
  const sipSim = runMonteCarloSimulation({
    monthlyAmount: newSip,
    years: y,
    meanReturn,
    volatility,
    simulations,
    goalAmount: g,
    startYear,
    stepUpPct,
  });
  const sipProb = sipSim.probabilityOfSuccess ?? baseProb;
  const sipPercent = Math.round(sipProb * 100);
  const sipDiff = Math.max(0, sipPercent - basePercent);

  // 2. Lever 2: Extend Horizon
  const newYears = calculateSuggestedHorizonExtension(y);
  const horizonSim = runMonteCarloSimulation({
    monthlyAmount: p,
    years: newYears,
    meanReturn,
    volatility,
    simulations,
    goalAmount: g,
    startYear,
    stepUpPct,
  });
  const horizonProb = horizonSim.probabilityOfSuccess ?? baseProb;
  const horizonPercent = Math.round(horizonProb * 100);
  const horizonDiff = Math.max(0, horizonPercent - basePercent);

  // 3. Lever 3: Reduce Target
  const newGoal = calculateSuggestedGoalReduction(g);
  const targetSim = runMonteCarloSimulation({
    monthlyAmount: p,
    years: y,
    meanReturn,
    volatility,
    simulations,
    goalAmount: newGoal,
    startYear,
    stepUpPct,
  });
  const targetProb = targetSim.probabilityOfSuccess ?? baseProb;
  const targetPercent = Math.round(targetProb * 100);
  const targetDiff = Math.max(0, targetPercent - basePercent);

  // 4. Recommendation Selection
  // Recommendation hierarchy: Horizon > SIP > Target
  let recommendedId = null;
  let recommendedReason = "";

  if (status === "resilient") {
    // If plan is already >= 85%, no aggressive changes needed
    recommendedId = null;
    recommendedReason = "Your current plan is already resilient under the simulated assumptions.";
  } else {
    // If horizon gives meaningful improvement (>= 4 percentage points) and horizon is not excessive
    if (horizonDiff >= 4 && y <= 20) {
      recommendedId = "horizon";
      recommendedReason = "Extending time gives compounding more runway without increasing your monthly financial commitment.";
    } else if (sipDiff >= 4) {
      recommendedId = "sip";
      recommendedReason = "Increasing your monthly contribution accelerates wealth accumulation while keeping your target timeline intact.";
    } else if (targetDiff >= 4) {
      recommendedId = "target";
      recommendedReason = "A slightly lower target brings your goal significantly closer within your existing monthly budget.";
    } else {
      // Fallback to highest positive diff
      const maxDiff = Math.max(horizonDiff, sipDiff, targetDiff);
      if (maxDiff > 0) {
        if (maxDiff === horizonDiff) {
          recommendedId = "horizon";
          recommendedReason = "Extending your horizon offers the highest probability increase.";
        } else if (maxDiff === sipDiff) {
          recommendedId = "sip";
          recommendedReason = "Increasing your monthly SIP provides the strongest boost to reaching your target.";
        } else {
          recommendedId = "target";
          recommendedReason = "Refining your target corpus offers the most direct path to higher odds.";
        }
      }
    }
  }

  return {
    current: {
      monthlyAmount: p,
      years: y,
      goalAmount: g,
      probability: baseProb,
      status,
    },
    increaseSip: {
      type: "sip",
      title: "Increase your monthly SIP",
      originalValue: p,
      newValue: newSip,
      probability: sipProb,
      diffPoints: sipDiff,
      explanation:
        "More capital is invested each month, giving your portfolio a larger compounding base.",
    },
    extendHorizon: {
      type: "horizon",
      title: "Extend your horizon",
      originalValue: y,
      newValue: newYears,
      probability: horizonProb,
      diffPoints: horizonDiff,
      explanation:
        "More years allow compounding to work harder, reducing the pressure on each monthly contribution.",
    },
    reduceTarget: {
      type: "target",
      title: "Reduce your target amount",
      originalValue: g,
      newValue: newGoal,
      probability: targetProb,
      diffPoints: targetDiff,
      explanation:
        "A smaller corpus target lowers the bar required to achieve full success by your deadline.",
    },
    recommendedId,
    recommendedReason,
  };
}
