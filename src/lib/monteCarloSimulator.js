/**
 * Box-Muller transform: returns one random sample drawn from Normal(mean, stdDev).
 * @param {number} [mean=0]
 * @param {number} [stdDev=1]
 * @returns {number}
 */
export function sampleNormal(mean = 0, stdDev = 1) {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random(); // convert [0, 1) to (0, 1)
  while (v === 0) v = Math.random();
  const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  return mean + z * stdDev;
}

/**
 * Runs a Monte Carlo simulation of SIP growth under random annual returns.
 *
 * @param {Object} params
 * @param {number} params.monthlyAmount       - SIP contribution per month (₹)
 * @param {number} params.years               - investment horizon in years
 * @param {number} params.meanReturn          - expected annual return (e.g. 0.12 for 12%)
 * @param {number} params.volatility          - annual standard deviation (e.g. 0.15 for 15%)
 * @param {number} [params.simulations=1000]  - number of random paths to simulate
 * @param {number} [params.goalAmount]        - optional target corpus (₹)
 * @param {number} [params.startYear]         - calendar start year (defaults to current year)
 * @returns {{
 *   points: Array<{
 *     year: number,
 *     p10: number,
 *     p25: number,
 *     p50: number,
 *     p75: number,
 *     p90: number,
 *   }>,
 *   finalValues: number[],
 *   probabilityOfSuccess: number | null
 * }}
 */
export function runMonteCarloSimulation({
  monthlyAmount = 0,
  years = 0,
  meanReturn = 0.12,
  volatility = 0.15,
  simulations = 1000,
  goalAmount,
  startYear = new Date().getFullYear(),
  stepUpPct = 0,
}) {
  const p = Number(monthlyAmount);
  const y = Number(years);
  const mean = Number(meanReturn);
  const vol = Number(volatility);

  if (p <= 0 || y <= 0 || isNaN(p) || isNaN(y)) {
    return {
      points: [
        { year: startYear, p10: 0, p25: 0, p50: 0, p75: 0, p90: 0 },
        {
          year: startYear + Math.max(1, Math.round(y || 1)),
          p10: 0,
          p25: 0,
          p50: 0,
          p75: 0,
          p90: 0,
        },
      ],
      finalValues: [],
      probabilityOfSuccess: goalAmount ? 0 : null,
    };
  }

  // Simulation matrix [sim][year]
  const simPaths = Array.from({ length: simulations }, () => new Float64Array(y + 1));
  const finalValues = new Float64Array(simulations);

  for (let s = 0; s < simulations; s++) {
    let balance = 0;
    simPaths[s][0] = 0;

    for (let t = 1; t <= y; t++) {
      const r = vol === 0 ? mean : sampleNormal(mean, vol);
      // Floor return to avoid runaway negative values
      const clampedR = Math.max(-0.9, r);
      const i = clampedR / 12;
      const currentP = p * ((1 + stepUpPct) ** (t - 1));
      const yearContrib =
        i === 0 ? currentP * 12 : currentP * (((1 + i) ** 12 - 1) / i) * (1 + i);
      const yearCompound = (1 + i) ** 12;

      balance = Math.max(0, balance * yearCompound + yearContrib);
      simPaths[s][t] = balance;
    }
    finalValues[s] = balance;
  }

  const points = [];
  for (let t = 0; t <= y; t++) {
    const vals = new Float64Array(simulations);
    for (let s = 0; s < simulations; s++) {
      vals[s] = simPaths[s][t];
    }
    vals.sort();

    points.push({
      year: startYear + t,
      p10: Math.round(vals[Math.floor(0.10 * (simulations - 1))]),
      p25: Math.round(vals[Math.floor(0.25 * (simulations - 1))]),
      p50: Math.round(vals[Math.floor(0.50 * (simulations - 1))]),
      p75: Math.round(vals[Math.floor(0.75 * (simulations - 1))]),
      p90: Math.round(vals[Math.floor(0.90 * (simulations - 1))]),
    });
  }

  finalValues.sort();
  let probabilityOfSuccess = null;
  if (goalAmount && goalAmount > 0) {
    let successCount = 0;
    for (let s = 0; s < simulations; s++) {
      if (finalValues[s] >= goalAmount) {
        successCount++;
      }
    }
    probabilityOfSuccess = successCount / simulations;
  }

  return {
    points,
    finalValues: Array.from(finalValues),
    probabilityOfSuccess,
  };
}
