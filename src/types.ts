export type JLPTLevel = 'N5' | 'N4' | 'N3';
export type SectionType = 'vocab' | 'kanji';
export type ModeType = 'study' | 'practice';

export interface VocabEntry {
  id: string;
  level: JLPTLevel;
  section: SectionType;
  lesson: number;
  lessonTitle?: string;
  kanji: string; // empty string if no kanji
  mainKanji?: string; // primary kanji character for kanji section
  reading: string; // hiragana/katakana
  meaning: string;
  example?: string;
  meaningAdded?: boolean;
  flagged?: boolean;
}

export type WordStatus = 'unseen' | 'known' | 'revise';

export interface LessonProgress {
  bestScore: number;
  attempts: number;
  totalQuestions: number;
  totalCorrect: number;
}

export interface WeakWordRecord {
  id: string;
  misses: number;
  lastMissedAt: string;
}

export interface UserProgress {
  wordStatus: Record<string, WordStatus>;
  lessons: Record<string, LessonProgress>; // key: `${level}-${section}-${lesson}`
  weakWords: Record<string, WeakWordRecord>;
  streakDays: number;
  lastStudyDate: string | null; // YYYY-MM-DD
}

export type QuestionType = 'jp-to-en' | 'en-to-jp' | 'kanji-to-reading';
