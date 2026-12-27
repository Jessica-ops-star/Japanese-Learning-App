export const GEMINI_CONFIG = {
  model: 'gemini-2.5-flash',
  apiVersion: 'v1beta',
  maxHistoryMessages: 10, // Keep last 10 messages in full; summarize older ones
  maxOutputTokens: 700,
  temperature: 0.7,
  maxRetries: 2,
  baseRetryDelayMs: 1500,
} as const;

export function getGeminiEndpoint(): string {
  return `https://generativelanguage.googleapis.com/${GEMINI_CONFIG.apiVersion}/models/${GEMINI_CONFIG.model}:generateContent`;
}
