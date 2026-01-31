import { google } from "@ai-sdk/google";
import { groq } from "@ai-sdk/groq";

/**
 * AI Provider Configuration
 * 
 * Primary: Google Gemini (generous free tier)
 * Fallback: Groq (ultra-fast inference)
 */

export const AI_MODELS = {
  // Google Gemini models (free tier)
  gemini: {
    flash: google("gemini-2.0-flash"),
    pro: google("gemini-1.5-pro"),
  },
  // Groq models (free tier)
  groq: {
    llama: groq("llama-3.3-70b-versatile"),
    mixtral: groq("mixtral-8x7b-32768"),
  },
} as const;

// Default model for generation
export const DEFAULT_MODEL = AI_MODELS.gemini.flash;

// Fallback model if primary fails
export const FALLBACK_MODEL = AI_MODELS.groq.llama;

export type AIProvider = "gemini" | "groq";
export type AIModelKey = keyof typeof AI_MODELS.gemini | keyof typeof AI_MODELS.groq;
