const axios = require("axios");

async function sendToGemini(fileUrl, userId) {
  try {
    const endpoint =
      process.env.GEMINI_ENDPOINT ||
      "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent";

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("Missing GEMINI_API_KEY");

    const prompt = `
      You are a health assistant AI.
      Analyze the medical report available at this URL: ${fileUrl}.
      Provide a structured response:
      1. English Summary (2–4 sentences)
      2. Roman Urdu Summary
      3. Key Highlights (bullet points)
      4. Suggested Questions for Doctor (3 items)
      End with: "⚠️ This summary is AI-generated and not a medical diagnosis."
    `;

    const resp = await axios.post(
      `${endpoint}?key=${apiKey}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
      },
      {
        headers: { "Content-Type": "application/json" },
        timeout: 60000,
      }
    );

    const text = resp.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    // Simple text splitting for display
    const englishSummary = text.match(/English Summary[:\-]?(.*?)(Roman Urdu|Key|Suggested|⚠️|$)/is)?.[1]?.trim() || text;
    const romanUrduSummary = text.match(/Roman Urdu[:\-]?(.*?)(Key|Suggested|⚠️|$)/is)?.[1]?.trim() || "";
    const highlights = text.match(/Key Highlights[:\-]?(.*?)(Suggested|⚠️|$)/is)?.[1]?.split(/\n|•|-/).map(s => s.trim()).filter(Boolean) || [];
    const suggestedQuestions = text.match(/Suggested Questions.*?:(.*?)(⚠️|$)/is)?.[1]?.split(/\n|•|-/).map(s => s.trim()).filter(Boolean) || [];

    return {
      englishSummary,
      romanUrduSummary,
      highlights,
      suggestedQuestions,
    };
  } catch (err) {
    console.error("Gemini call failed", err.response?.data || err.message);
    return {
      englishSummary: "AI analysis failed. Please try again later.",
      romanUrduSummary: "AI analysis failed.",
      highlights: [],
      suggestedQuestions: [],
    };
  }
}

module.exports = { sendToGemini };
