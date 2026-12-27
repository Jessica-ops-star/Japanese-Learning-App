import { VocabEntry } from '../types';
import { N5_VOCAB_LESSON_1 } from './n5_vocab_lesson1';
import {
  N5_VOCAB_LESSON_2,
  N5_VOCAB_LESSON_3,
  N5_VOCAB_LESSON_4,
  N5_VOCAB_LESSON_5,
} from './n5_vocab_lessons_2_5';
import {
  N5_VOCAB_LESSON_6,
  N5_VOCAB_LESSON_7,
  N5_VOCAB_LESSON_8,
  N5_VOCAB_LESSON_9,
  N5_VOCAB_LESSON_10,
} from './n5_vocab_lessons_6_10';
import {
  N5_VOCAB_LESSON_11,
  N5_VOCAB_LESSON_12,
  N5_VOCAB_LESSON_13,
  N5_VOCAB_LESSON_14,
  N5_VOCAB_LESSON_15,
} from './n5_vocab_lessons_11_15';
import {
  N5_VOCAB_LESSON_16,
  N5_VOCAB_LESSON_17,
  N5_VOCAB_LESSON_18,
  N5_VOCAB_LESSON_19,
  N5_VOCAB_LESSON_20,
} from './n5_vocab_lessons_16_20';
import {
  N5_VOCAB_LESSON_21,
  N5_VOCAB_LESSON_22,
  N5_VOCAB_LESSON_23,
  N5_VOCAB_LESSON_24,
  N5_VOCAB_LESSON_25,
} from './n5_vocab_lessons_21_25';

export interface LessonMeta {
  lesson: number;
  title: string;
  entries: VocabEntry[];
}

export const N5_VOCAB_LESSONS: LessonMeta[] = [
  { lesson: 1, title: 'Lesson 1', entries: N5_VOCAB_LESSON_1 },
  { lesson: 2, title: 'Lesson 2', entries: N5_VOCAB_LESSON_2 },
  { lesson: 3, title: 'Lesson 3', entries: N5_VOCAB_LESSON_3 },
  { lesson: 4, title: 'Lesson 4', entries: N5_VOCAB_LESSON_4 },
  { lesson: 5, title: 'Lesson 5', entries: N5_VOCAB_LESSON_5 },
  { lesson: 6, title: 'Lesson 6', entries: N5_VOCAB_LESSON_6 },
  { lesson: 7, title: 'Lesson 7', entries: N5_VOCAB_LESSON_7 },
  { lesson: 8, title: 'Lesson 8', entries: N5_VOCAB_LESSON_8 },
  { lesson: 9, title: 'Lesson 9', entries: N5_VOCAB_LESSON_9 },
  { lesson: 10, title: 'Lesson 10', entries: N5_VOCAB_LESSON_10 },
  { lesson: 11, title: 'Lesson 11', entries: N5_VOCAB_LESSON_11 },
  { lesson: 12, title: 'Lesson 12', entries: N5_VOCAB_LESSON_12 },
  { lesson: 13, title: 'Lesson 13', entries: N5_VOCAB_LESSON_13 },
  { lesson: 14, title: 'Lesson 14', entries: N5_VOCAB_LESSON_14 },
  { lesson: 15, title: 'Lesson 15', entries: N5_VOCAB_LESSON_15 },
  { lesson: 16, title: 'Lesson 16', entries: N5_VOCAB_LESSON_16 },
  { lesson: 17, title: 'Lesson 17', entries: N5_VOCAB_LESSON_17 },
  { lesson: 18, title: 'Lesson 18', entries: N5_VOCAB_LESSON_18 },
  { lesson: 19, title: 'Lesson 19', entries: N5_VOCAB_LESSON_19 },
  { lesson: 20, title: 'Lesson 20', entries: N5_VOCAB_LESSON_20 },
  { lesson: 21, title: 'Lesson 21', entries: N5_VOCAB_LESSON_21 },
  { lesson: 22, title: 'Lesson 22', entries: N5_VOCAB_LESSON_22 },
  { lesson: 23, title: 'Lesson 23', entries: N5_VOCAB_LESSON_23 },
  { lesson: 24, title: 'Lesson 24', entries: N5_VOCAB_LESSON_24 },
  { lesson: 25, title: 'Lesson 25', entries: N5_VOCAB_LESSON_25 },
];

export const ALL_N5_VOCAB: VocabEntry[] = N5_VOCAB_LESSONS.flatMap((l) => l.entries);
