import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getLemonFact() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Tell me a surprising, fun, or weird fact about lemons in one short sentence. Make it punchy and interesting.",
    });
    return response.text || "Lemons are actually a hybrid between a sour orange and a citron.";
  } catch (error) {
    console.error("Error fetching lemon fact:", error);
    return "Lemons are actually a hybrid between a sour orange and a citron.";
  }
}
