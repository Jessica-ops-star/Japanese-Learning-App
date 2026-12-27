import { VocabEntry } from '../types';
import { LessonMeta } from './n5_vocab';
import { N3_KANJI_LESSON_21, N3_KANJI_LESSON_22 } from './n3_kanji_lessons_21_22';
import { N3_KANJI_LESSON_23, N3_KANJI_LESSON_24 } from './n3_kanji_lessons_23_24';
import { N3_KANJI_LESSON_25, N3_KANJI_LESSON_26 } from './n3_kanji_lessons_25_26';
import { N3_KANJI_LESSON_27, N3_KANJI_LESSON_28 } from './n3_kanji_lessons_27_28';
import { N3_KANJI_LESSON_29, N3_KANJI_LESSON_30 } from './n3_kanji_lessons_29_30';
import { N3_KANJI_LESSON_31, N3_KANJI_LESSON_32 } from './n3_kanji_lessons_31_32';

export const N3_KANJI_LESSONS: LessonMeta[] = [
  { lesson: 21, title: 'Lesson 21', entries: N3_KANJI_LESSON_21 },
  { lesson: 22, title: 'Lesson 22', entries: N3_KANJI_LESSON_22 },
  { lesson: 23, title: 'Lesson 23', entries: N3_KANJI_LESSON_23 },
  { lesson: 24, title: 'Lesson 24', entries: N3_KANJI_LESSON_24 },
  { lesson: 25, title: 'Lesson 25', entries: N3_KANJI_LESSON_25 },
  { lesson: 26, title: 'Lesson 26', entries: N3_KANJI_LESSON_26 },
  { lesson: 27, title: 'Lesson 27', entries: N3_KANJI_LESSON_27 },
  { lesson: 28, title: 'Lesson 28', entries: N3_KANJI_LESSON_28 },
  { lesson: 29, title: 'Lesson 29', entries: N3_KANJI_LESSON_29 },
  { lesson: 30, title: 'Lesson 30', entries: N3_KANJI_LESSON_30 },
  { lesson: 31, title: 'Lesson 31', entries: N3_KANJI_LESSON_31 },
  { lesson: 32, title: 'Lesson 32', entries: N3_KANJI_LESSON_32 },
];

export const ALL_N3_KANJI: VocabEntry[] = N3_KANJI_LESSONS.flatMap((l) => l.entries);
