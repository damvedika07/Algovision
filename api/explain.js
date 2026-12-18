
import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const { algorithmName } = req.body;

    if (!algorithmName) {
      return res.status(400).json({ error: "Algorithm name required" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Explain ${algorithmName} algorithm in simple English.
      Include what it is, how it works, a simple example,
      time complexity and space complexity.
      Keep the answer under 200 words.`,
      config: {
        maxOutputTokens: 300,
        temperature: 0.3,
      },
    });

    return res.status(200).json({ explanation: response.text });
  } catch (error) {
    console.error("Gemini API error:", error);
    return res.status(500).json({ error: "Unable to generate explanation" });
  }
}
