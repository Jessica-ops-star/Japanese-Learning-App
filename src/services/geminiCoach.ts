import { JLPTLevel } from '../types';
import { CoachMessage, CoachScenario, COACH_SCENARIOS, SentenceEvaluation } from '../types/coach';
import { GEMINI_CONFIG, getGeminiEndpoint } from '../config/gemini';

export interface CoachTurnResult {
  evaluation?: SentenceEvaluation;
  reply: {
    japanese: string;
    reading: string;
    english: string;
  };
}

function buildSystemPrompt(level: JLPTLevel, scenario: CoachScenario, earlierSummary?: string): string {
  const scenarioLabel = COACH_SCENARIOS.find((s) => s.id === scenario)?.label || scenario;
  const levelRules =
    level === 'N5'
      ? 'Use simple N5 grammar and vocabulary. Prefer hiragana over kanji where possible, and always provide full kana reading.'
      : level === 'N4'
        ? 'Use N4-appropriate grammar and vocabulary. Include full kana reading.'
        : 'Use N3-appropriate natural Japanese. Include full kana reading.';

  const summaryBlock = earlierSummary
    ? `\nEarlier conversation summary: ${earlierSummary}\n`
    : '';

  return `You are a patient, encouraging Japanese language teacher and conversation partner.
JLPT Level: ${level}. ${levelRules}
Scenario: ${scenarioLabel}.${summaryBlock}

Your job:
1. Maintain a realistic, natural Japanese conversation in the chosen scenario. Ask relevant follow-up questions and keep context. Never turn every reply into a grammar lecture.
2. If the learner sent a message, evaluate it fairly into one of three statuses:
   - "correct": Grammatically correct AND natural in context. Acknowledge it is correct, do NOT invent mistakes or unnecessarily rewrite it.
   - "unnatural": Grammatically acceptable, but sounds unnatural in context. Provide:
     * whatYouWrote
     * isGrammaticallyCorrect: true
     * naturalAlternative
     * whyNatural (in simple English)
     * meaningChanges (boolean)
     * explanation (in simple English)
   - "incorrect": Has a grammar, particle, conjugation, or word-order error. Provide:
     * whatYouWrote
     * isGrammaticallyCorrect: false
     * correctedSentence
     * englishMeaning
     * whyCorrect (simple English)
     * whatWasWrong (exact particle, conjugation, word order, or structure)
     * anotherExample: { japanese, reading, english }
   Recognize multiple valid ways to express the same idea.

Respond ONLY with valid JSON matching this exact schema:
{
  "evaluation": null | {
    "status": "correct" | "unnatural" | "incorrect",
    "whatYouWrote": "string",
    "isGrammaticallyCorrect": boolean,
    "naturalAlternative": "string (if unnatural)",
    "whyNatural": "string (if unnatural)",
    "meaningChanges": boolean (if unnatural),
    "explanation": "string (if unnatural)",
    "correctedSentence": "string (if incorrect)",
    "englishMeaning": "string (if incorrect)",
    "whyCorrect": "string (if incorrect)",
    "whatWasWrong": "string (if incorrect)",
    "anotherExample": { "japanese": "string", "reading": "string", "english": "string" } (if incorrect)
  },
  "reply": {
    "japanese": "string",
    "reading": "string (full hiragana/katakana reading)",
    "english": "string"
  }
}`;
}

function summarizeOlderMessages(older: CoachMessage[]): string {
  if (older.length === 0) return '';
  const snippets = older
    .slice(-6)
    .map((m) => `${m.role === 'ai' ? 'Sensei' : 'Learner'}: ${m.english || m.japanese}`)
    .join(' | ');
  return snippets.slice(0, 400);
}

function isDailyQuotaExhausted(status: number, message: string): boolean {
  if (status !== 429) return false;
  const lower = message.toLowerCase();
  return lower.includes('daily') || lower.includes('per day') || lower.includes('limit: 0');
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateCoachTurn(params: {
  apiKey: string;
  level: JLPTLevel;
  scenario: CoachScenario;
  history: CoachMessage[];
  userMessage?: string;
}): Promise<CoachTurnResult> {
  const { apiKey, level, scenario, history, userMessage } = params;

  if (!apiKey.trim()) {
    throw new Error('Missing Gemini API key. Please add your API key in Conversation Coach Settings.');
  }

  const cutoff = Math.max(0, history.length - GEMINI_CONFIG.maxHistoryMessages);
  const olderMessages = history.slice(0, cutoff);
  const recentMessages = history.slice(cutoff);
  const earlierSummary = summarizeOlderMessages(olderMessages);

  const contents = recentMessages.map((m) => ({
    role: m.role === 'ai' ? 'model' : 'user',
    parts: [{ text: m.japanese }],
  }));

  if (userMessage) {
    contents.push({
      role: 'user',
      parts: [{ text: `Evaluate my Japanese sentence and continue the conversation:\n${userMessage}` }],
    });
  } else {
    contents.push({
      role: 'user',
      parts: [{ text: 'Start the conversation naturally in Japanese for this scenario. Set evaluation to null.' }],
    });
  }

  const endpoint = `${getGeminiEndpoint()}?key=${encodeURIComponent(apiKey.trim())}`;
  const requestBody = JSON.stringify({
    systemInstruction: {
      parts: [{ text: buildSystemPrompt(level, scenario, earlierSummary) }],
    },
    contents,
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: GEMINI_CONFIG.temperature,
      maxOutputTokens: GEMINI_CONFIG.maxOutputTokens,
    },
  });

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= GEMINI_CONFIG.maxRetries; attempt++) {
    let response: Response;
    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: requestBody,
      });
    } catch {
      lastError = new Error('Network error: Unable to reach the Gemini API. Please check your internet connection.');
      if (attempt < GEMINI_CONFIG.maxRetries) {
        await sleep(GEMINI_CONFIG.baseRetryDelayMs * Math.pow(2, attempt));
        continue;
      }
      throw lastError;
    }

    if (response.ok) {
      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        throw new Error('The AI returned an empty response. Please try again.');
      }
      try {
        const parsed = JSON.parse(rawText) as CoachTurnResult;
        if (!parsed.reply?.japanese) {
          throw new Error('Invalid response format from AI.');
        }
        return parsed;
      } catch {
        throw new Error('Could not parse AI response. Please try again.');
      }
    }

    const errData = await response.json().catch(() => null);
    const rawMsg = errData?.error?.message || `API error (${response.status})`;

    if (response.status === 401 || response.status === 403) {
      throw new Error('Invalid or unauthorized Gemini API key. Please check your key in Settings.');
    }

    if (isDailyQuotaExhausted(response.status, rawMsg)) {
      throw new Error(
        'Daily Gemini free-tier quota exhausted. Your conversation is saved locally — please try again tomorrow.'
      );
    }

    if (response.status === 429) {
      lastError = new Error(
        'Rate limit reached (too many requests per minute). Please wait a moment and try again.'
      );
      if (attempt < GEMINI_CONFIG.maxRetries) {
        await sleep(GEMINI_CONFIG.baseRetryDelayMs * Math.pow(2, attempt));
        continue;
      }
      throw lastError;
    }

    if (response.status >= 500) {
      lastError = new Error('Gemini server is temporarily unavailable. Please try again shortly.');
      if (attempt < GEMINI_CONFIG.maxRetries) {
        await sleep(GEMINI_CONFIG.baseRetryDelayMs * Math.pow(2, attempt));
        continue;
      }
      throw lastError;
    }

    throw new Error(rawMsg);
  }

  throw lastError || new Error('Failed to reach Gemini API.');
}
