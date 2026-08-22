/**
 * Computes a comprehensive risk score (0–100) and category from multiple weighted inputs,
 * balancing emotional risk tolerance and real financial risk capacity.
 *
 * @param {Object} answers
 * @param {string} [answers.horizon]          - e.g. "1–3 years" ... "10+ years"
 * @param {string} [answers.reaction]         - "Sell everything" | "Feel uneasy, but hold" | "Not even check" | "Buy more at the dip"
 * @param {string} [answers.hasEmergencyFund] - "Yes" | "No" | "Not sure"
 * @param {string} [answers.experience]       - "Never" | "Tried once or twice" | "I invest regularly"
 * @param {string} [answers.incomeStability]  - "Fixed salary" | "Variable / irregular" | "Business owner"
 * @param {string} [answers.age]              - "18–25" | "26–35" | "36–45" | "46–55" | "55+"
 * @returns {{
 *   score: number,           // 0–100, higher = more risk tolerant / resilient
 *   category: "conservative" | "moderate" | "aggressive",
 *   breakdown: Array<{ factor: string, points: number, maxPoints: number, description: string }>,
 *   explanation: string,     // Plain-language narrative of the score
 *   bestRate: number,
 *   downsideRate: number,
 *   meanReturn: number,
 *   volatility: number,
 *   riskLanguage: string
 * }}
 */
export function computeRiskProfile(answers = {}) {
  const breakdown = [];

  // 1. Horizon (max 25 pts) — longer horizon provides capacity to ride out market cycles
  let hPoints = 10;
  if (answers.horizon) {
    const rawH = String(answers.horizon).trim();
    if (rawH.includes("1–3") || rawH.includes("1-3")) {
      hPoints = 5;
    } else if (rawH.includes("3–5") || rawH.includes("3-5")) {
      hPoints = 10;
    } else if (rawH.includes("5–10") || rawH.includes("5-10")) {
      hPoints = 18;
    } else if (rawH.includes("10+")) {
      hPoints = 25;
    } else {
      const match = rawH.match(/(\d+(?:\.\d+)?)/);
      if (match) {
        const numYears = parseFloat(match[1]);
        if (numYears <= 3) hPoints = 5;
        else if (numYears <= 5) hPoints = 10;
        else if (numYears <= 10) hPoints = 18;
        else hPoints = 25;
      }
    }
  }

  breakdown.push({
    factor: "Investment horizon",
    points: hPoints,
    maxPoints: 25,
    description: `${answers.horizon || "Moderate horizon"} allows ${hPoints >= 18 ? "ample" : "limited"} time to compound`,
  });

  // 2. Reaction to drops (max 25 pts) — emotional tolerance under market stress
  const reactionPoints = {
    "Sell everything": 0,
    "Feel uneasy, but hold": 12,
    "Not even check": 18,
    "Buy more at the dip": 25,
  };
  const rPoints = reactionPoints[answers.reaction] ?? 12;
  breakdown.push({
    factor: "Market drawdown reaction",
    points: rPoints,
    maxPoints: 25,
    description: answers.reaction || "Balanced psychological reaction",
  });

  // 3. Emergency cushion (max 15 pts) — prevents forced premature liquidation of SIP
  const emergencyPoints = {
    Yes: 15,
    "Not sure": 7,
    No: 0,
  };
  const ePoints = emergencyPoints[answers.hasEmergencyFund] ?? 7;
  breakdown.push({
    factor: "Emergency fund cushion",
    points: ePoints,
    maxPoints: 15,
    description:
      answers.hasEmergencyFund === "Yes"
        ? "Protected by 3+ months emergency reserves"
        : answers.hasEmergencyFund === "No"
          ? "No emergency cushion — vulnerable to unexpected cash needs"
          : "Uncertain liquidity cushion",
  });

  // 4. Experience (max 15 pts) — familiarity with volatility reduces panic
  const experiencePoints = {
    Never: 5,
    "Tried once or twice": 10,
    "I invest regularly": 15,
  };
  const expPoints = experiencePoints[answers.experience] ?? 8;
  breakdown.push({
    factor: "Investing experience",
    points: expPoints,
    maxPoints: 15,
    description: answers.experience || "Some investment familiarity",
  });

  // 5. Income stability (max 12 pts) — steady cash flow supports disciplined monthly SIPs
  const incomePoints = {
    "Fixed salary": 12,
    "Business owner": 8,
    "Variable / irregular": 5,
  };
  const incPoints = incomePoints[answers.incomeStability] ?? 8;
  breakdown.push({
    factor: "Income stability",
    points: incPoints,
    maxPoints: 12,
    description: answers.incomeStability || "Standard income profile",
  });

  // 6. Age & investment runway (max 8 pts) — younger investors have longer working career to recover
  const agePoints = {
    "18–25": 8,
    "26–35": 8,
    "36–45": 6,
    "46–55": 4,
    "55+": 2,
  };
  const aPoints = agePoints[answers.age] ?? 5;
  breakdown.push({
    factor: "Age & recovery runway",
    points: aPoints,
    maxPoints: 8,
    description: `Age bracket ${answers.age || "30s"}`,
  });

  const totalPoints = breakdown.reduce((sum, b) => sum + b.points, 0);
  const maxPossible = breakdown.reduce((sum, b) => sum + b.maxPoints, 0);
  const score = Math.round((totalPoints / maxPossible) * 100);

  let category = "moderate";
  if (score < 40) {
    category = "conservative";
  } else if (score >= 70) {
    category = "aggressive";
  }

  const explanation = buildExplanation(category, answers, score);
  const rates = getRiskRates(category);

  return {
    score,
    category,
    breakdown,
    explanation,
    ...rates,
  };
}

/**
 * Returns return rates, volatility and language based on the risk category.
 */
export function getRiskRates(category) {
  switch (category) {
    case "conservative":
      return {
        bestRate: 0.09,
        downsideRate: 0.06,
        meanReturn: 0.08,
        volatility: 0.08,
        riskLanguage: "you prefer capital preservation and steady stability",
      };
    case "aggressive":
      return {
        bestRate: 0.15,
        downsideRate: 0.05,
        meanReturn: 0.14,
        volatility: 0.2,
        riskLanguage: "you embrace market swings for maximum compounding potential",
      };
    case "moderate":
    default:
      return {
        bestRate: 0.12,
        downsideRate: 0.07,
        meanReturn: 0.12,
        volatility: 0.15,
        riskLanguage: "you balance growth with controlled volatility",
      };
  }
}

function buildExplanation(category, answers, score) {
  const horizon = answers.horizon || "5 years";
  if (category === "conservative") {
    return `With a score of ${score}/100, your profile leans conservative. Given your ${horizon} timeline and risk capacity, your plan prioritizes capital preservation and lower volatility over aggressive growth.`;
  }
  if (category === "aggressive") {
    return `With a score of ${score}/100, your profile is aggressive. Your ${horizon} horizon, stable foundation, and comfort with market swings allow you to weather drawdowns in pursuit of higher long-term compounding.`;
  }
  return `With a score of ${score}/100, you are a balanced, moderate investor. You can comfortably handle normal market pullbacks over your ${horizon} timeframe without compromising your ultimate financial goal.`;
}
