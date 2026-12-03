import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

export const AI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

export function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GEMNI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  return new OpenAI({
    apiKey,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
  });
}
