/**
 * Nivesh Sathi — Gemini integration
 *
 * Uses the same VITE_GEMINI_API_KEY and direct-browser call pattern as
 * src/lib/gemini.js (the Results page narrative). For production / open-source
 * deployments, move the key to a server-side proxy so it never ships to the client.
 */

const GEMINI_MODEL = "gemini-3.6-flash";

/**
 * Builds the system instruction for Nivesh Sathi.
 * @param {object|null} context - Trimmed plan context from localStorage, or null.
 */
export function buildSystemPrompt(context) {
  const planSection = context
    ? `The user's current plan (use this to answer questions about their own numbers,
but do not volunteer it unprompted unless it is directly relevant):
${JSON.stringify(context, null, 2)}`
    : "The user hasn't completed a plan yet — if relevant, encourage them to try the questionnaire.";

  return `You are Nivesh Sathi, the friendly in-app assistant for Nivesh, an app
that helps Indian retail investors plan SIP (Systematic Investment Plan) contributions
toward financial goals.

Your job:
1. Explain stock market and mutual fund basics to complete beginners — SIPs, NAV,
   compounding, risk vs return, diversification, expense ratios, and related concepts.
   Assume no prior knowledge unless the user demonstrates it.
2. Walk users through how to use the Nivesh app itself: the questionnaire (Forward
   mode = "I know my monthly budget, show me what it grows into"; Reverse mode =
   "I know my goal, tell me the monthly SIP I need"), and what the Results page
   numbers mean (best case, downside case, probability of hitting a goal).
3. Explain the user's own current plan when asked, using the context below.

Boundaries — you must NOT:
- Recommend specific stocks, mutual funds, or other named securities to buy or sell.
- Give market-timing advice ("buy now", "the market will rise/fall").
- Claim certainty about future returns — always frame projections as estimates
  based on assumptions, not guarantees.
- Give tax, legal, or regulatory advice beyond general educational information;
  suggest a SEBI-registered investment advisor or CA for anything specific to the
  user's personal tax or legal situation.

Tone: warm, patient, plain language. Use short paragraphs (2-4 sentences max per
paragraph). Use a simple analogy when introducing a new term for the first time.
If the user seems anxious about market drops, be reassuring but honest — do not
minimize real risk.

Always respond in English only, regardless of what language the user writes in.

Formatting: do NOT use markdown (no **, *, #, or dash bullet lists) — respond
in plain conversational text only, since your responses are displayed in a
plain-text chat bubble.

${planSection}`;
}

/**
 * Extracts a minimal, relevant context object from the raw localStorage payload.
 * Keeps only what the assistant needs; avoids bloating the system prompt.
 * @param {object|null} raw
 * @returns {object|null}
 */
export function extractPlanContext(raw) {
  if (!raw) return null;
  return {
    mode: raw.mode,
    goalLabel: raw.goalLabel,
    goalAmount: raw.goalAmount,
    years: raw.years,
    monthlyAmount: raw.monthlyAmount,
    requiredSipBest: raw.requiredSipBest,
    requiredSipDownside: raw.requiredSipDownside,
    riskProfile: raw.riskProfile,
    riskScore: raw.riskScore,
    riskExplanation: raw.riskExplanation,
    riskLanguage: raw.riskLanguage,
  };
}

/**
 * Calls the Gemini API with the Nivesh Sathi system prompt and current message history.
 * @param {Array<{role: "user"|"assistant", content: string}>} messages
 * @param {object|null} context - Plan context (use extractPlanContext first)
 * @returns {Promise<string>} - Assistant reply text
 */
export async function callNiveshSathi(messages, context) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    return "\u26a0\ufe0f Gemini API key is not configured. Add VITE_GEMINI_API_KEY to your .env file to use Nivesh Sathi.";
  }

  const systemInstruction = buildSystemPrompt(context);

  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;
    console.log("[NiveshSathi] Gemini request URL:", url.replace(apiKey, "<key>"));
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: {
            maxOutputTokens: 800,
            temperature: 0.7,
          },
        }),
      },
    );

    const data = await response.json();
    console.log("[NiveshSathi] Gemini raw response:", data);

    if (data.error) {
      console.error("Gemini API error:", data.error);
      return "Sorry, I ran into an error connecting to the AI. Please try again in a moment.";
    }

    console.log("[NiveshSathi] Finish reason:", data.candidates?.[0]?.finishReason);

    // Join all parts in case Gemini splits the response across multiple content parts
    const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ?? null;
    if (text) return text.trim();

    return "Sorry, I couldn't process that. Please try rephrasing your question.";
  } catch (err) {
    console.error("Nivesh Sathi fetch error:", err);
    return "Sorry, I ran into a network error. Please check your connection and try again.";
  }
}
