export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Server misconfigured: missing GEMINI_API_KEY" });
  }

  const { prompt } = req.body || {};
  if (!prompt) {
    return res.status(400).json({ error: "Missing prompt" });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 400, temperature: 0.7 },
        }),
      }
    );

    const result = await response.json();
    if (result.error) {
      throw new Error(result.error.message || "Gemini API error");
    }

    const text = result.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ?? null;
    return res.status(200).json({ text: text ?? "Could not generate analysis at this time." });
  } catch (err) {
    console.error("Gemini narrative error:", err);
    return res.status(500).json({ error: "Failed to generate narrative" });
  }
}
