import { VocabEntry } from '../types';
import { LessonMeta } from './n5_vocab';
import {
  N4_VOCAB_LESSON_26,
  N4_VOCAB_LESSON_27,
  N4_VOCAB_LESSON_28,
  N4_VOCAB_LESSON_29,
  N4_VOCAB_LESSON_30,
} from './n4_vocab_lessons_26_30';
import {
  N4_VOCAB_LESSON_31,
  N4_VOCAB_LESSON_32,
  N4_VOCAB_LESSON_33,
  N4_VOCAB_LESSON_34,
  N4_VOCAB_LESSON_35,
} from './n4_vocab_lessons_31_35';
import {
  N4_VOCAB_LESSON_36,
  N4_VOCAB_LESSON_37,
  N4_VOCAB_LESSON_38,
  N4_VOCAB_LESSON_39,
  N4_VOCAB_LESSON_40,
} from './n4_vocab_lessons_36_40';
import {
  N4_VOCAB_LESSON_41,
  N4_VOCAB_LESSON_42,
  N4_VOCAB_LESSON_43,
  N4_VOCAB_LESSON_44,
  N4_VOCAB_LESSON_45,
} from './n4_vocab_lessons_41_45';
import {
  N4_VOCAB_LESSON_46,
  N4_VOCAB_LESSON_47,
  N4_VOCAB_LESSON_48,
  N4_VOCAB_LESSON_49,
  N4_VOCAB_LESSON_50,
} from './n4_vocab_lessons_46_50';

export const N4_VOCAB_LESSONS: LessonMeta[] = [
  { lesson: 26, title: 'Lesson 26', entries: N4_VOCAB_LESSON_26 },
  { lesson: 27, title: 'Lesson 27', entries: N4_VOCAB_LESSON_27 },
  { lesson: 28, title: 'Lesson 28', entries: N4_VOCAB_LESSON_28 },
  { lesson: 29, title: 'Lesson 29', entries: N4_VOCAB_LESSON_29 },
  { lesson: 30, title: 'Lesson 30', entries: N4_VOCAB_LESSON_30 },
  { lesson: 31, title: 'Lesson 31', entries: N4_VOCAB_LESSON_31 },
  { lesson: 32, title: 'Lesson 32', entries: N4_VOCAB_LESSON_32 },
  { lesson: 33, title: 'Lesson 33', entries: N4_VOCAB_LESSON_33 },
  { lesson: 34, title: 'Lesson 34', entries: N4_VOCAB_LESSON_34 },
  { lesson: 35, title: 'Lesson 35', entries: N4_VOCAB_LESSON_35 },
  { lesson: 36, title: 'Lesson 36', entries: N4_VOCAB_LESSON_36 },
  { lesson: 37, title: 'Lesson 37', entries: N4_VOCAB_LESSON_37 },
  { lesson: 38, title: 'Lesson 38', entries: N4_VOCAB_LESSON_38 },
  { lesson: 39, title: 'Lesson 39', entries: N4_VOCAB_LESSON_39 },
  { lesson: 40, title: 'Lesson 40', entries: N4_VOCAB_LESSON_40 },
  { lesson: 41, title: 'Lesson 41', entries: N4_VOCAB_LESSON_41 },
  { lesson: 42, title: 'Lesson 42', entries: N4_VOCAB_LESSON_42 },
  { lesson: 43, title: 'Lesson 43', entries: N4_VOCAB_LESSON_43 },
  { lesson: 44, title: 'Lesson 44', entries: N4_VOCAB_LESSON_44 },
  { lesson: 45, title: 'Lesson 45', entries: N4_VOCAB_LESSON_45 },
  { lesson: 46, title: 'Lesson 46', entries: N4_VOCAB_LESSON_46 },
  { lesson: 47, title: 'Lesson 47', entries: N4_VOCAB_LESSON_47 },
  { lesson: 48, title: 'Lesson 48', entries: N4_VOCAB_LESSON_48 },
  { lesson: 49, title: 'Lesson 49', entries: N4_VOCAB_LESSON_49 },
  { lesson: 50, title: 'Lesson 50', entries: N4_VOCAB_LESSON_50 },
];

export const ALL_N4_VOCAB: VocabEntry[] = N4_VOCAB_LESSONS.flatMap((l) => l.entries);
