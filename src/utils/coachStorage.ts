import { CoachSession } from '../types/coach';

const API_KEY_STORAGE = 'nihongo_gemini_api_key';
const HISTORY_STORAGE = 'nihongo_coach_history';
const PREFS_STORAGE = 'nihongo_coach_prefs';

export interface CoachPrefs {
  level: 'N5' | 'N4' | 'N3';
  scenario: string;
}

export function loadCoachPrefs(): CoachPrefs {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE);
    if (!raw) return { level: 'N5', scenario: 'self-introduction' };
    const parsed = JSON.parse(raw);
    return {
      level: parsed.level === 'N4' || parsed.level === 'N3' ? parsed.level : 'N5',
      scenario: typeof parsed.scenario === 'string' ? parsed.scenario : 'self-introduction',
    };
  } catch {
    return { level: 'N5', scenario: 'self-introduction' };
  }
}

export function saveCoachPrefs(prefs: CoachPrefs): void {
  try {
    localStorage.setItem(PREFS_STORAGE, JSON.stringify(prefs));
  } catch {
    // ignore storage errors
  }
}

export function loadGeminiApiKey(): string {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

export function saveGeminiApiKey(key: string): void {
  try {
    if (key.trim()) {
      localStorage.setItem(API_KEY_STORAGE, key.trim());
    } else {
      localStorage.removeItem(API_KEY_STORAGE);
    }
  } catch {
    // ignore storage errors
  }
}

export function loadCoachHistory(): CoachSession[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCoachHistory(sessions: CoachSession[]): void {
  try {
    localStorage.setItem(HISTORY_STORAGE, JSON.stringify(sessions.slice(0, 30)));
  } catch {
    // ignore storage errors
  }
}
