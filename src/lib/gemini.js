/**
 * Generates AI narrative by proxying through the serverless backend /api/narrative.
 * Keeps API credentials secure and off the client.
 */
export async function generateNarrative(data, language = "English") {
  const prompt = `You are a calm, honest financial guide speaking to a first-time Indian investor. 
Given: 
- Goal: ${data.goalLabel || 'your goal'}
- Horizon: ${data.years} years
- Risk Profile: ${data.riskProfile} (${data.riskLanguage})
- Projected best case: ₹${data.bestCorpus}
- Projected downside: ₹${data.downCorpus}

Write a 3-4 sentence explanation, in plain language with no financial jargon, that: 
(1) refers to their goal by name, 
(2) is honest about the downside without being alarming, 
(3) connects to how they said they'd react emotionally to a drop. 
Respond in ${language}. Do not use bold formatting or markdown. Just return the pure text.`;

  try {
    const response = await fetch("/api/narrative", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const result = await response.json();
    if (result.error) {
      throw new Error(result.error);
    }

    return result.text || "Could not generate analysis at this time.";
  } catch (error) {
    console.error("Narrative generation error:", error);
    return "An error occurred while generating your analysis.";
  }
}
