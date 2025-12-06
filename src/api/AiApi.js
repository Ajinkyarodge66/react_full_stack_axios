// src/api/AiApi.js
import OpenAI from "openai";

// ✅ No stray "import.meta.env" line here
const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY, // Vite exposes env vars this way
});

export const summarizeAndAnalyze = async (text) => {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a summarizer and sentiment analyzer." },
        { role: "user", content: `First, summarize this post in 2-3 sentences. Then classify its sentiment as Positive, Negative, or Neutral:\n\n${text}` },
      ],
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("AI summary+sentiment error:", error);
    return "Failed to process.";
  }
};