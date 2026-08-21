export async function generateNarrative(data, language = "English") {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    console.warn("VITE_GEMINI_API_KEY is not set.");
    return `[API Key Missing] Please add VITE_GEMINI_API_KEY to your .env file to view the AI analysis in ${language}.`;
  }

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
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    const result = await response.json();
    
    if (result.error) {
      throw new Error(result.error.message);
    }
    
    if (result.candidates && result.candidates[0].content.parts[0].text) {
      return result.candidates[0].content.parts[0].text.trim();
    }
    
    return "Could not generate analysis at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while generating your analysis.";
  }
}
