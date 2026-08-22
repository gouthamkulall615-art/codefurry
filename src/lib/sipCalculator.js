/**
 * Formats a number in Indian Rupee format (e.g. ₹8,50,000 or ₹8.5L in compact mode).
 * @param {number} value
 * @param {Object} [options]
 * @param {boolean} [options.compact=false]
 * @returns {string}
 */
export function formatINR(value, options = {}) {
  if (value === null || value === undefined || isNaN(value)) {
    return "₹0";
  }

  const num = Math.round(Number(value));

  if (options.compact) {
    const abs = Math.abs(num);
    const sign = num < 0 ? "-" : "";
    if (abs >= 10000000) {
      const cr = (abs / 10000000).toFixed(1).replace(/\.0$/, "");
      return `${sign}₹${cr}Cr`;
    }
    if (abs >= 100000) {
      const l = (abs / 100000).toFixed(1).replace(/\.0$/, "");
      return `${sign}₹${l}L`;
    }
    if (abs >= 1000) {
      const k = (abs / 1000).toFixed(1).replace(/\.0$/, "");
      return `${sign}₹${k}k`;
    }
    return `${sign}₹${abs}`;
  }

  // Standard Indian formatting (e.g. ₹8,50,000)
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Math.abs(num));

  return `${num < 0 ? "-" : ""}₹${formatted}`;
}

export function calculateFutureValue(monthlyAmount, annualRate, months, stepUpPct = 0) {
  if (monthlyAmount <= 0 || months <= 0) return 0;
  if (stepUpPct === 0) {
    const i = annualRate / 12;
    if (i === 0) return monthlyAmount * months;
    return monthlyAmount * (((1 + i) ** months - 1) / i) * (1 + i);
  } else {
    let totalValue = 0;
    let currentMonthlyAmount = monthlyAmount;
    const i = annualRate / 12;
    for (let m = 1; m <= months; m++) {
      totalValue = (totalValue + currentMonthlyAmount) * (1 + i);
      if (m % 12 === 0) {
        currentMonthlyAmount = currentMonthlyAmount * (1 + stepUpPct);
      }
    }
    return totalValue;
  }
}

/**
 * Calculates the total out-of-pocket money invested over a given number of months,
 * taking into account annual step-up percentage increases.
 */
export function calculateTotalInvested(monthlyAmount, months, stepUpPct = 0) {
  if (monthlyAmount <= 0 || months <= 0) return 0;
  if (stepUpPct === 0) {
    return monthlyAmount * months;
  }
  let total = 0;
  let currentMonthlyAmount = monthlyAmount;
  for (let m = 1; m <= months; m++) {
    total += currentMonthlyAmount;
    if (m % 12 === 0) {
      currentMonthlyAmount = currentMonthlyAmount * (1 + stepUpPct);
    }
  }
  return total;
}

/**
 * Solves for the monthly SIP contribution required to reach `goalAmount`
 * within `years`, given an annual return rate.
 *
 * Derived by inverting the SIP future-value formula:
 *   FV = P × [ ((1 + i)^n − 1) / i ] × (1 + i)
 * Solve for P:
 *   P = FV / ( [ ((1 + i)^n − 1) / i ] × (1 + i) )
 * where i = annualRate / 12 (monthly rate), n = years × 12 (total months).
 *
 * @param {Object} params
 * @param {number} params.goalAmount   - target corpus (₹)
 * @param {number} params.years        - investment horizon in years
 * @param {number} params.annualRate   - expected annual return (e.g. 0.12 for 12%)
 * @returns {number} required monthly SIP amount, rounded to the nearest ₹10
 */
export function calculateRequiredSip({ goalAmount = 0, years = 0, annualRate = 0.12, stepUpPct = 0 }) {
  const fv = Number(goalAmount);
  const y = Number(years);
  const rate = Number(annualRate);

  if (y <= 0 || rate <= -1 || fv <= 0 || isNaN(y) || isNaN(rate) || isNaN(fv)) {
    return 0;
  }

  const n = y * 12;
  const factor = calculateFutureValue(1, rate, n, stepUpPct);
  if (factor <= 0) return 0;

  const monthlyRequired = fv / factor;
  return Math.round(monthlyRequired / 10) * 10;
}

/**
 * Forward SIP projection calculation.
 *
 * @param {Object} params
 * @param {number} params.monthlyAmount   - SIP contribution per month (₹)
 * @param {number} params.years           - investment horizon in years
 * @param {number} params.bestRate        - annual expected return, best case (e.g. 0.12 for 12%)
 * @param {number} params.downsideRate    - annual expected return, bad-year case (e.g. 0.07 for 7%)
 * @param {number} [params.stepYears=2]   - interval between chart data points
 * @param {number} [params.startYear]     - starting calendar year (defaults to current year)
 * @returns {{
 *   points: Array<{ year: number, best: number, downside: number }>,
 *   bestFinal: number,
 *   downsideFinal: number
 * }}
 */
export function calculateSipProjection({
  monthlyAmount = 0,
  years = 0,
  bestRate = 0.12,
  downsideRate = 0.07,
  stepYears = 2,
  startYear = new Date().getFullYear(),
  stepUpPct = 0,
}) {
  const p = Number(monthlyAmount);
  const y = Number(years);

  if (p <= 0 || y <= 0 || isNaN(p) || isNaN(y)) {
    return {
      points: [
        { year: startYear, best: 0, downside: 0, invested: 0 },
        { year: startYear + Math.max(1, Math.round(y || 1)), best: 0, downside: 0, invested: 0 },
      ],
      bestFinal: 0,
      downsideFinal: 0,
    };
  }

  // Adjust step interval for small horizons
  const step = y <= 3 ? 1 : stepYears;

  const points = [];
  const checkpoints = new Set();
  for (let t = 0; t <= y; t += step) {
    checkpoints.add(t);
  }
  checkpoints.add(y); // ensure final year is included

  const sortedCheckpoints = Array.from(checkpoints).sort((a, b) => a - b);

  for (const t of sortedCheckpoints) {
    const months = t * 12;
    const best = Math.round(calculateFutureValue(p, bestRate, months, stepUpPct));
    const downside = Math.round(calculateFutureValue(p, downsideRate, months, stepUpPct));
    const invested = Math.round(calculateTotalInvested(p, months, stepUpPct));
    points.push({
      year: startYear + t,
      best,
      downside,
      invested,
    });
  }

  const bestFinal = Math.round(calculateFutureValue(p, bestRate, y * 12, stepUpPct));
  const downsideFinal = Math.round(calculateFutureValue(p, downsideRate, y * 12, stepUpPct));

  return {
    points,
    bestFinal,
    downsideFinal,
  };
}

/**
 * Reverse SIP projection calculation.
 * Solves backward for required monthly contribution under both return rates
 * and generates matching chart projection points.
 *
 * @param {Object} params
 * @param {number} params.goalAmount     - target corpus (₹)
 * @param {number} params.years          - investment horizon in years
 * @param {number} params.bestRate       - annual expected return, best case (e.g. 0.12 for 12%)
 * @param {number} params.downsideRate   - annual expected return, bad-year case (e.g. 0.07 for 7%)
 * @param {number} [params.stepYears=2]  - interval between chart data points
 * @param {number} [params.startYear]    - starting calendar year (defaults to current year)
 * @returns {{
 *   requiredSipBest: number,
 *   requiredSipDownside: number,
 *   bestFinal: number,
 *   downsideFinal: number,
 *   points: Array<{ year: number, best: number, downside: number }>
 * }}
 */
export function calculateReverseSipProjection({
  goalAmount = 0,
  years = 0,
  bestRate = 0.12,
  downsideRate = 0.07,
  stepYears = 2,
  startYear = new Date().getFullYear(),
  stepUpPct = 0,
}) {
  const goal = Number(goalAmount);
  const y = Number(years);

  const requiredSipBest = calculateRequiredSip({
    goalAmount: goal,
    years: y,
    annualRate: bestRate,
    stepUpPct,
  });
  const requiredSipDownside = calculateRequiredSip({
    goalAmount: goal,
    years: y,
    annualRate: downsideRate,
    stepUpPct,
  });

  if (goal <= 0 || y <= 0 || isNaN(goal) || isNaN(y)) {
    return {
      requiredSipBest: 0,
      requiredSipDownside: 0,
      bestFinal: 0,
      downsideFinal: 0,
      points: [
        { year: startYear, best: 0, downside: 0, invested: 0 },
        { year: startYear + Math.max(1, Math.round(y || 1)), best: 0, downside: 0, invested: 0 },
      ],
    };
  }

  const step = y <= 3 ? 1 : stepYears;
  const points = [];
  const checkpoints = new Set();
  for (let t = 0; t <= y; t += step) {
    checkpoints.add(t);
  }
  checkpoints.add(y);

  const sortedCheckpoints = Array.from(checkpoints).sort((a, b) => a - b);

  for (const t of sortedCheckpoints) {
    const months = t * 12;
    const best = Math.round(calculateFutureValue(requiredSipBest, bestRate, months, stepUpPct));
    const downside = Math.round(calculateFutureValue(requiredSipDownside, downsideRate, months, stepUpPct));
    const invested = Math.round(calculateTotalInvested(requiredSipBest, months, stepUpPct));
    points.push({
      year: startYear + t,
      best,
      downside,
      invested,
    });
  }

  const bestFinal = points[points.length - 1]?.best ?? goal;
  const downsideFinal = points[points.length - 1]?.downside ?? goal;

  return {
    requiredSipBest,
    requiredSipDownside,
    bestFinal,
    downsideFinal,
    points,
  };
}
