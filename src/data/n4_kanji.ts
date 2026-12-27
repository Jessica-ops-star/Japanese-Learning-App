import { VocabEntry } from '../types';
import { LessonMeta } from './n5_vocab';
import { N4_KANJI_LESSON_11, N4_KANJI_LESSON_12 } from './n4_kanji_lessons_11_12';
import { N4_KANJI_LESSON_13, N4_KANJI_LESSON_14 } from './n4_kanji_lessons_13_14';
import { N4_KANJI_LESSON_15, N4_KANJI_LESSON_16 } from './n4_kanji_lessons_15_16';
import { N4_KANJI_LESSON_17, N4_KANJI_LESSON_18 } from './n4_kanji_lessons_17_18';
import { N4_KANJI_LESSON_19, N4_KANJI_LESSON_20 } from './n4_kanji_lessons_19_20';

export const N4_KANJI_LESSONS: LessonMeta[] = [
  { lesson: 11, title: 'Lesson 11', entries: N4_KANJI_LESSON_11 },
  { lesson: 12, title: 'Lesson 12', entries: N4_KANJI_LESSON_12 },
  { lesson: 13, title: 'Lesson 13', entries: N4_KANJI_LESSON_13 },
  { lesson: 14, title: 'Lesson 14', entries: N4_KANJI_LESSON_14 },
  { lesson: 15, title: 'Lesson 15', entries: N4_KANJI_LESSON_15 },
  { lesson: 16, title: 'Lesson 16', entries: N4_KANJI_LESSON_16 },
  { lesson: 17, title: 'Lesson 17', entries: N4_KANJI_LESSON_17 },
  { lesson: 18, title: 'Lesson 18', entries: N4_KANJI_LESSON_18 },
  { lesson: 19, title: 'Lesson 19', entries: N4_KANJI_LESSON_19 },
  { lesson: 20, title: 'Lesson 20', entries: N4_KANJI_LESSON_20 },
];

export const ALL_N4_KANJI: VocabEntry[] = N4_KANJI_LESSONS.flatMap((l) => l.entries);
