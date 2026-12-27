import { UserProgress, WordStatus } from '../types';

const STORAGE_KEY = 'nihongo_study_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  wordStatus: {},
  lessons: {},
  weakWords: {},
  streakDays: 0,
  lastStudyDate: null,
};

export function getTodayDateStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      wordStatus: parsed.wordStatus ?? {},
      lessons: parsed.lessons ?? {},
      weakWords: parsed.weakWords ?? {},
      streakDays: parsed.streakDays ?? 0,
      lastStudyDate: parsed.lastStudyDate ?? null,
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: UserProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function touchDailyStreak(progress: UserProgress): UserProgress {
  const today = getTodayDateStr();
  if (progress.lastStudyDate === today) return progress;

  let nextStreak = 1;
  if (progress.lastStudyDate) {
    const prev = new Date(progress.lastStudyDate + 'T00:00:00');
    const curr = new Date(today + 'T00:00:00');
    const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      nextStreak = progress.streakDays + 1;
    }
  }

  return {
    ...progress,
    streakDays: nextStreak,
    lastStudyDate: today,
  };
}

export function setWordStatus(
  progress: UserProgress,
  wordId: string,
  status: WordStatus
): UserProgress {
  const updated = touchDailyStreak({
    ...progress,
    wordStatus: { ...progress.wordStatus, [wordId]: status },
  });
  saveProgress(updated);
  return updated;
}

export function recordQuizResult(
  progress: UserProgress,
  lessonKey: string,
  score: number,
  total: number,
  correctCount: number,
  missedIds: string[]
): UserProgress {
  const prevLesson = progress.lessons[lessonKey] ?? {
    bestScore: 0,
    attempts: 0,
    totalQuestions: 0,
    totalCorrect: 0,
  };

  const nextWeak = { ...progress.weakWords };
  const nowIso = new Date().toISOString();
  for (const id of missedIds) {
    const existing = nextWeak[id];
    nextWeak[id] = {
      id,
      misses: (existing?.misses ?? 0) + 1,
      lastMissedAt: nowIso,
    };
  }

  const updated = touchDailyStreak({
    ...progress,
    lessons: {
      ...progress.lessons,
      [lessonKey]: {
        bestScore: Math.max(prevLesson.bestScore, score),
        attempts: prevLesson.attempts + 1,
        totalQuestions: prevLesson.totalQuestions + total,
        totalCorrect: prevLesson.totalCorrect + correctCount,
      },
    },
    weakWords: nextWeak,
  });

  saveProgress(updated);
  return updated;
}

export function exportProgressJson(progress: UserProgress): string {
  return JSON.stringify(progress, null, 2);
}

export function importProgressJson(jsonStr: string): UserProgress | null {
  try {
    const parsed = JSON.parse(jsonStr) as Partial<UserProgress>;
    if (typeof parsed !== 'object' || parsed === null) return null;
    const next: UserProgress = {
      wordStatus: parsed.wordStatus ?? {},
      lessons: parsed.lessons ?? {},
      weakWords: parsed.weakWords ?? {},
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
      lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
    };
    saveProgress(next);
    return next;
  } catch {
    return null;
  }
}
