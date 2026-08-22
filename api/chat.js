const GEMINI_MODEL = "gemini-3.6-flash";

function buildSystemPrompt(context) {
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

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Server misconfigured: missing GEMINI_API_KEY" });
  }

  const { messages = [], context = null } = req.body || {};
  const systemInstruction = buildSystemPrompt(context);

  try {
    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: { maxOutputTokens: 800, temperature: 0.7 },
        }),
      }
    );

    const result = await response.json();
    if (result.error) {
      throw new Error(result.error.message || "Gemini API error");
    }

    const text = result.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ?? null;
    return res.status(200).json({ reply: text ?? "Sorry, I couldn't process that." });
  } catch (err) {
    console.error("Gemini chat error:", err);
    return res.status(500).json({ error: "Failed to get response from AI assistant" });
  }
}
