import { VocabEntry } from '../types';
import { LessonMeta } from './n5_vocab';
import {
  N3_VOCAB_LESSON_1,
  N3_VOCAB_LESSON_2,
  N3_VOCAB_LESSON_3,
} from './n3_vocab_lessons_1_3';
import {
  N3_VOCAB_LESSON_4,
  N3_VOCAB_LESSON_5,
  N3_VOCAB_LESSON_6,
} from './n3_vocab_lessons_4_6';
import {
  N3_VOCAB_LESSON_7,
  N3_VOCAB_LESSON_8,
  N3_VOCAB_LESSON_9,
  N3_VOCAB_LESSON_10,
} from './n3_vocab_lessons_7_10';
import {
  N3_VOCAB_LESSON_11,
  N3_VOCAB_LESSON_12,
  N3_VOCAB_LESSON_13,
  N3_VOCAB_LESSON_14,
} from './n3_vocab_lessons_11_14';
import {
  N3_VOCAB_LESSON_15,
  N3_VOCAB_LESSON_16,
  N3_VOCAB_LESSON_17,
  N3_VOCAB_LESSON_18,
} from './n3_vocab_lessons_15_18';

export const N3_VOCAB_LESSONS: LessonMeta[] = [
  { lesson: 1, title: '第1課 人・人間関係', entries: N3_VOCAB_LESSON_1 },
  { lesson: 2, title: '第2課 くらし', entries: N3_VOCAB_LESSON_2 },
  { lesson: 3, title: '第3課 町・交通', entries: N3_VOCAB_LESSON_3 },
  { lesson: 4, title: '第4課 学校・勉強', entries: N3_VOCAB_LESSON_4 },
  { lesson: 5, title: '第5課 仕事', entries: N3_VOCAB_LESSON_5 },
  { lesson: 6, title: '第6課 趣味・余暇', entries: N3_VOCAB_LESSON_6 },
  { lesson: 7, title: '第7課 自然', entries: N3_VOCAB_LESSON_7 },
  { lesson: 8, title: '第8課 文化・社会', entries: N3_VOCAB_LESSON_8 },
  { lesson: 9, title: '第9課 政治・経済', entries: N3_VOCAB_LESSON_9 },
  { lesson: 10, title: '第10課 トラブル・問題', entries: N3_VOCAB_LESSON_10 },
  { lesson: 11, title: '第11課 いろいろな意味がある言葉', entries: N3_VOCAB_LESSON_11 },
  { lesson: 12, title: '第12課 使い方に注意が必要な動詞', entries: N3_VOCAB_LESSON_12 },
  { lesson: 13, title: '第13課 い形容詞・な形容詞', entries: N3_VOCAB_LESSON_13 },
  { lesson: 14, title: '第14課 副詞', entries: N3_VOCAB_LESSON_14 },
  { lesson: 15, title: '第15課 擬音語・擬態語', entries: N3_VOCAB_LESSON_15 },
  { lesson: 16, title: '第16課 漢字が同じ言葉', entries: N3_VOCAB_LESSON_16 },
  { lesson: 17, title: '第17課 接辞・複合語', entries: N3_VOCAB_LESSON_17 },
  { lesson: 18, title: '第18課 間違えやすい言葉・表現', entries: N3_VOCAB_LESSON_18 },
];

export const ALL_N3_VOCAB: VocabEntry[] = N3_VOCAB_LESSONS.flatMap((l) => l.entries);
