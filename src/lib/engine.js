/**
 * Nivesh SIP Calculation Engine
 * Converts qualitative user inputs into quantitative financial projections.
 */

// Helper to parse monthly strings to numbers
function parseMonthly(monthlyStr) {
  if (!monthlyStr) return 5000;
  const cleanStr = monthlyStr.replace(/[^0-9]/g, "");
  const val = parseInt(cleanStr, 10);
  // Default to 15000 for "10,000+" if they hit the max
  return val === 10000 ? 15000 : val;
}

// Helper to parse horizon strings to average years
function parseHorizon(horizonStr) {
  if (!horizonStr) return 5;
  if (horizonStr.includes("1–3")) return 2;
  if (horizonStr.includes("3–5")) return 4;
  if (horizonStr.includes("5–10")) return 7.5;
  if (horizonStr.includes("10+")) return 15;
  return 5;
}

// Helper to calculate compound interest for a monthly SIP
function calculateSIP(monthly, ratePct, years) {
  const months = years * 12;
  const rate = ratePct / 100 / 12;
  let futureValue = 0;
  
  for (let i = 0; i < months; i++) {
    futureValue = (futureValue + monthly) * (1 + rate);
  }
  
  return futureValue;
}

export function calculateProjections(answers) {
  if (!answers) return null;

  const monthly = parseMonthly(answers.monthly);
  const years = parseHorizon(answers.horizon);
  
  // Base rates
  let bestRate = 12; // 12% CAGR
  let downRate = 6;  // 6% CAGR (typical safe haven)

  // Risk profile adjustments based on reaction
  const reaction = answers.reaction || "";
  if (reaction.includes("Sell")) {
    bestRate -= 2;
    downRate -= 4; // Severe penalty for panic selling
  } else if (reaction.includes("Buy more")) {
    bestRate += 2;
    downRate += 2; // Reward for buying dips
  } else if (reaction.includes("Not even check")) {
    bestRate += 1;
    downRate += 1; // Pure passive holding
  }

  // Calculate final corpus
  const bestCorpus = Math.round(calculateSIP(monthly, bestRate, years));
  const downCorpus = Math.round(calculateSIP(monthly, downRate, years));

  // Generate data points for the SVG chart (6 points)
  const currentYear = new Date().getFullYear();
  const stepYears = years / 5;
  
  const bestData = [];
  const downData = [];
  
  for (let i = 0; i <= 5; i++) {
    const currentIterYears = i * stepYears;
    const yearLabel = Math.round(currentYear + currentIterYears).toString();
    
    // We calculate the value exactly at this time slice
    const bVal = calculateSIP(monthly, bestRate, currentIterYears);
    const dVal = calculateSIP(monthly, downRate, currentIterYears);
    
    bestData.push({ val: bVal, label: yearLabel });
    downData.push({ val: dVal, label: yearLabel });
  }

  // Find max value for Y-axis scaling (add 10% padding)
  const maxVal = bestData[5].val * 1.1 || 1;

  // Map to SVG coordinates (X: 50 to 540, Y: 240 (bottom) to 30 (top))
  const mapX = (index) => 50 + (index * (490 / 5)); // 540 - 50 = 490 span
  const mapY = (val) => 240 - ((val / maxVal) * 210); // 240 - 30 = 210 span

  const bestChart = bestData.map((d, i) => ({
    x: mapX(i),
    y: mapY(d.val),
    label: d.label
  }));

  const downChart = downData.map((d, i) => ({
    x: mapX(i),
    y: mapY(d.val),
    label: d.label
  }));

  // Generate dynamic Y-axis grid labels (4 steps based on maxVal)
  const formatCurrency = (val) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)}Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
    if (val >= 1000) return `₹${Math.round(val / 1000)}k`;
    return `₹${Math.round(val)}`;
  };

  const gridY = [
    { y: 30, label: formatCurrency(maxVal) },
    { y: 82.5, label: formatCurrency(maxVal * 0.75) },
    { y: 135, label: formatCurrency(maxVal * 0.5) },
    { y: 187.5, label: formatCurrency(maxVal * 0.25) },
  ];

  // Generate dynamic narrative
  const goal = answers.goal ? answers.goal.toLowerCase() : "your goal";
  let narrativeEn = "";
  let narrativeHi = "";

  if (reaction.includes("Sell")) {
    narrativeEn = `We noticed you'd consider selling if the market dropped 20%. While ${goal} is important, panic selling will severely hurt your long-term compounding. Consider a safer asset mix.`;
    narrativeHi = `हमने देखा कि यदि बाज़ार 20% गिरता है तो आप बेचने पर विचार करेंगे। घबराहट में बेचने से आपके लंबी अवधि के लाभ को भारी नुकसान होगा। अधिक सुरक्षित निवेश के बारे में सोचें।`;
  } else if (reaction.includes("Buy more")) {
    narrativeEn = `Your aggressive mindset to buy the dip is perfect for long-term compounding towards ${goal}. Even in our downside scenario, your proactive approach keeps your corpus resilient.`;
    narrativeHi = `गिरावट में खरीदारी करने की आपकी आक्रामक मानसिकता ${goal} के लिए बहुत बढ़िया है। यह आपके पैसे को तेज़ी से बढ़ने में मदद करेगा।`;
  } else {
    narrativeEn = `Since you plan to hold steady, this SIP fits you well for ${goal}. Your downside scenario still leaves you within a strong position relative to your target.`;
    narrativeHi = `चूँकि आपने कहा कि आप डटे रहेंगे, यह SIP ${goal} के लिए अच्छा है। ख़राब स्थिति में भी आप एक मज़बूत स्थिति में रहेंगे।`;
  }

  return {
    bestCorpus,
    downCorpus,
    bestChart,
    downChart,
    gridY,
    narratives: {
      en: narrativeEn,
      hi: narrativeHi
    },
    targetYear: Math.round(currentYear + years).toString()
  };
}
