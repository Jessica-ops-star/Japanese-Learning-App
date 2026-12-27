import { VocabEntry } from '../types';
import { LessonMeta } from './n5_vocab';
import { N5_KANJI_LESSON_1, N5_KANJI_LESSON_2 } from './n5_kanji_lessons_1_2';
import { N5_KANJI_LESSON_3, N5_KANJI_LESSON_4 } from './n5_kanji_lessons_3_4';
import { N5_KANJI_LESSON_5, N5_KANJI_LESSON_6 } from './n5_kanji_lessons_5_6';
import { N5_KANJI_LESSON_7, N5_KANJI_LESSON_8 } from './n5_kanji_lessons_7_8';
import { N5_KANJI_LESSON_9, N5_KANJI_LESSON_10 } from './n5_kanji_lessons_9_10';

export const N5_KANJI_LESSONS: LessonMeta[] = [
  { lesson: 1, title: 'Lesson 1', entries: N5_KANJI_LESSON_1 },
  { lesson: 2, title: 'Lesson 2', entries: N5_KANJI_LESSON_2 },
  { lesson: 3, title: 'Lesson 3', entries: N5_KANJI_LESSON_3 },
  { lesson: 4, title: 'Lesson 4', entries: N5_KANJI_LESSON_4 },
  { lesson: 5, title: 'Lesson 5', entries: N5_KANJI_LESSON_5 },
  { lesson: 6, title: 'Lesson 6', entries: N5_KANJI_LESSON_6 },
  { lesson: 7, title: 'Lesson 7', entries: N5_KANJI_LESSON_7 },
  { lesson: 8, title: 'Lesson 8', entries: N5_KANJI_LESSON_8 },
  { lesson: 9, title: 'Lesson 9', entries: N5_KANJI_LESSON_9 },
  { lesson: 10, title: 'Lesson 10', entries: N5_KANJI_LESSON_10 },
];

export const ALL_N5_KANJI: VocabEntry[] = N5_KANJI_LESSONS.flatMap((l) => l.entries);
