
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function explainAlgorithm(algorithmName) {
  const prompt = `Explain ${algorithmName} algorithm in simple English.
  Include:
  1. What it is
  2. How it works
  3. A small example
  4. Time and space complexity

  Keep the answer under 200 words.`;

  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Request timed out")), 20000)
  );

  const request = ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      maxOutputTokens: 300,
      temperature: 0.3,
    },
  });

  const response = await Promise.race([request, timeout]);

  return response.text;
}
