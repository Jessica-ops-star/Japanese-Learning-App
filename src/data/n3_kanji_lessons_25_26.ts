import { VocabEntry } from '../types';
import { KanjiCharMeta } from './n5_kanji_lessons_1_2';

export const N3_KANJI_CHARS_25_26: KanjiCharMeta[] = [
  // Lesson 25 (#385–400)
  { kanji: '調', lesson: 25, number: 385, onYomi: 'チョウ', kunYomi: 'しら-べる', meaning: 'investigate, tone' },
  { kanji: '査', lesson: 25, number: 386, onYomi: 'サ', kunYomi: '—', meaning: 'investigate' },
  { kanji: '果', lesson: 25, number: 387, onYomi: 'カ', kunYomi: 'は-たす / は-てる', meaning: 'fruit, result' },
  { kanji: '感', lesson: 25, number: 388, onYomi: 'カン', kunYomi: '—', meaning: 'feeling, sense' },
  { kanji: '情', lesson: 25, number: 389, onYomi: 'ジョウ / セイ', kunYomi: 'なさ-け', meaning: 'emotion, condition' },
  { kanji: '信', lesson: 25, number: 390, onYomi: 'シン', kunYomi: '—', meaning: 'believe, trust, message' },
  { kanji: '念', lesson: 25, number: 391, onYomi: 'ネン', kunYomi: '—', meaning: 'thought, attention' },
  { kanji: '最', lesson: 25, number: 392, onYomi: 'サイ', kunYomi: 'もっと-も', meaning: 'most' },
  { kanji: '初', lesson: 25, number: 393, onYomi: 'ショ', kunYomi: 'はじ-め / はつ', meaning: 'first, beginning' },
  { kanji: '比', lesson: 25, number: 394, onYomi: 'ヒ', kunYomi: 'くら-べる', meaning: 'compare' },
  { kanji: '変', lesson: 25, number: 395, onYomi: 'ヘン', kunYomi: 'か-わる / か-える', meaning: 'change, strange' },
  { kanji: '化', lesson: 25, number: 396, onYomi: 'カ / ケ', kunYomi: 'ば-ける / ば-かす', meaning: 'change, -ize' },
  { kanji: '増', lesson: 25, number: 397, onYomi: 'ゾウ', kunYomi: 'ふ-える / ふ-やす', meaning: 'increase' },
  { kanji: '減', lesson: 25, number: 398, onYomi: 'ゲン', kunYomi: 'へ-る / へ-らす', meaning: 'decrease' },
  { kanji: '対', lesson: 25, number: 399, onYomi: 'タイ / ツイ', kunYomi: '—', meaning: 'opposite, against' },
  { kanji: '違', lesson: 25, number: 400, onYomi: 'イ', kunYomi: 'ちが-う / ちが-える', meaning: 'differ, wrong' },

  // Lesson 26 (#401–416)
  { kanji: '遊', lesson: 26, number: 401, onYomi: 'ユウ / ユ', kunYomi: 'あそ-ぶ', meaning: 'play' },
  { kanji: '泳', lesson: 26, number: 402, onYomi: 'エイ', kunYomi: 'およ-ぐ', meaning: 'swim' },
  { kanji: '疲', lesson: 26, number: 403, onYomi: 'ヒ', kunYomi: 'つか-れる', meaning: 'get tired' },
  { kanji: '暖', lesson: 26, number: 404, onYomi: 'ダン', kunYomi: 'あたた-かい / あたた-まる', meaning: 'warm' },
  { kanji: '涼', lesson: 26, number: 405, onYomi: 'リョウ', kunYomi: 'すず-しい / すず-む', meaning: 'cool' },
  { kanji: '静', lesson: 26, number: 406, onYomi: 'セイ / ジョウ', kunYomi: 'しず-か / しず-まる', meaning: 'quiet' },
  { kanji: '公', lesson: 26, number: 407, onYomi: 'コウ', kunYomi: 'おおやけ', meaning: 'public' },
  { kanji: '園', lesson: 26, number: 408, onYomi: 'エン', kunYomi: 'その', meaning: 'garden, park' },
  { kanji: '込', lesson: 26, number: 409, onYomi: '—', kunYomi: 'こ-む / こ-める', meaning: 'crowded, into' },
  { kanji: '連', lesson: 26, number: 410, onYomi: 'レン', kunYomi: 'つら-なる / つ-れる', meaning: 'take along, link' },
  { kanji: '窓', lesson: 26, number: 411, onYomi: 'ソウ', kunYomi: 'まど', meaning: 'window' },
  { kanji: '側', lesson: 26, number: 412, onYomi: 'ソク', kunYomi: 'がわ', meaning: 'side' },
  { kanji: '葉', lesson: 26, number: 413, onYomi: 'ヨウ', kunYomi: 'は', meaning: 'leaf' },
  { kanji: '景', lesson: 26, number: 414, onYomi: 'ケイ', kunYomi: '—', meaning: 'scenery, view' },
  { kanji: '記', lesson: 26, number: 415, onYomi: 'キ', kunYomi: 'しる-す', meaning: 'record, write down' },
  { kanji: '形', lesson: 26, number: 416, onYomi: 'ケイ / ギョウ', kunYomi: 'かた / かたち', meaning: 'shape, form' },
];

export const N3_KANJI_LESSON_25: VocabEntry[] = [
  // #385 調
  { id: 'n3_k_l25_1', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '調', kanji: '調べる', reading: 'しらべる', meaning: 'to investigate, check' },
  { id: 'n3_k_l25_2', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '調', kanji: '調子', reading: 'ちょうし', meaning: 'condition, tone' },
  { id: 'n3_k_l25_3', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '調', kanji: '調査', reading: 'ちょうさ', meaning: 'survey, investigation' },
  { id: 'n3_k_l25_4', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '調', kanji: '強調する', reading: 'きょうちょうする', meaning: 'to emphasize' },
  // #386 査
  { id: 'n3_k_l25_5', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '査', kanji: '調査', reading: 'ちょうさ', meaning: 'survey, investigation' },
  { id: 'n3_k_l25_6', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '査', kanji: '検査', reading: 'けんさ', meaning: 'inspection, test' },
  { id: 'n3_k_l25_7', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '査', kanji: '審査', reading: 'しんさ', meaning: 'judging, screening' },
  // #387 果
  { id: 'n3_k_l25_8', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '果', kanji: '結果', reading: 'けっか', meaning: 'result' },
  { id: 'n3_k_l25_9', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '果', kanji: '果物', reading: 'くだもの', meaning: 'fruit' },
  { id: 'n3_k_l25_10', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '果', kanji: '効果', reading: 'こうか', meaning: 'effect' },
  { id: 'n3_k_l25_11', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '果', kanji: '果たして', reading: 'はたして', meaning: 'as expected, really' },
  // #388 感
  { id: 'n3_k_l25_12', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '感', kanji: '感じる', reading: 'かんじる', meaning: 'to feel' },
  { id: 'n3_k_l25_13', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '感', kanji: '感想', reading: 'かんそう', meaning: 'impressions, thoughts' },
  { id: 'n3_k_l25_14', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '感', kanji: '感謝する', reading: 'かんしゃする', meaning: 'to thank' },
  { id: 'n3_k_l25_15', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '感', kanji: '感動する', reading: 'かんどうする', meaning: 'to be deeply moved' },
  // #389 情
  { id: 'n3_k_l25_16', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '情', kanji: '情報', reading: 'じょうほう', meaning: 'information' },
  { id: 'n3_k_l25_17', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '情', kanji: '感情', reading: 'かんじょう', meaning: 'emotion, feeling' },
  { id: 'n3_k_l25_18', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '情', kanji: '事情', reading: 'じじょう', meaning: 'circumstances' },
  { id: 'n3_k_l25_19', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '情', kanji: '表情', reading: 'ひょうじょう', meaning: 'facial expression' },
  // #390 信
  { id: 'n3_k_l25_20', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '信', kanji: '信じる', reading: 'しんじる', meaning: 'to believe, trust' },
  { id: 'n3_k_l25_21', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '信', kanji: '信号', reading: 'しんごう', meaning: 'traffic light, signal' },
  { id: 'n3_k_l25_22', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '信', kanji: '自信', reading: 'じしん', meaning: 'self-confidence' },
  { id: 'n3_k_l25_23', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '信', kanji: '信用する', reading: 'しんようする', meaning: 'to trust' },
  // #391 念
  { id: 'n3_k_l25_24', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '念', kanji: '残念', reading: 'ざんねん', meaning: 'regrettable, unfortunate' },
  { id: 'n3_k_l25_25', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '念', kanji: '記念', reading: 'きねん', meaning: 'commemoration' },
  { id: 'n3_k_l25_26', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '念', kanji: '念のため', reading: 'ねんのため', meaning: 'just to be sure' },
  // #392 最
  { id: 'n3_k_l25_27', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '最', kanji: '最近', reading: 'さいきん', meaning: 'recently' },
  { id: 'n3_k_l25_28', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '最', kanji: '最初', reading: 'さいしょ', meaning: 'first, beginning' },
  { id: 'n3_k_l25_29', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '最', kanji: '最後', reading: 'さいご', meaning: 'last, end' },
  { id: 'n3_k_l25_30', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '最', kanji: '最高', reading: 'さいこう', meaning: 'highest, best' },
  { id: 'n3_k_l25_31', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '最', kanji: '最も', reading: 'もっとも', meaning: 'most' },
  // #393 初
  { id: 'n3_k_l25_32', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '初', kanji: '初めて', reading: 'はじめて', meaning: 'for the first time' },
  { id: 'n3_k_l25_33', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '初', kanji: '最初', reading: 'さいしょ', meaning: 'first, beginning' },
  { id: 'n3_k_l25_34', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '初', kanji: '初級', reading: 'しょきゅう', meaning: 'elementary level' },
  { id: 'n3_k_l25_35', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '初', kanji: '初めに', reading: 'はじめに', meaning: 'in the beginning' },
  // #394 比
  { id: 'n3_k_l25_36', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '比', kanji: '比べる', reading: 'くらべる', meaning: 'to compare' },
  { id: 'n3_k_l25_37', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '比', kanji: '比較する', reading: 'ひかくする', meaning: 'to compare' },
  { id: 'n3_k_l25_38', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '比', kanji: '比率', reading: 'ひりつ', meaning: 'ratio, proportion' },
  // #395 変
  { id: 'n3_k_l25_39', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '変', kanji: '変わる', reading: 'かわる', meaning: 'to change (intransitive)' },
  { id: 'n3_k_l25_40', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '変', kanji: '変える', reading: 'かえる', meaning: 'to change (transitive)' },
  { id: 'n3_k_l25_41', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '変', kanji: '変な', reading: 'へんな', meaning: 'strange, weird' },
  { id: 'n3_k_l25_42', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '変', kanji: '大変', reading: 'たいへん', meaning: 'very, hard, serious' },
  // #396 化
  { id: 'n3_k_l25_43', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '化', kanji: '変化する', reading: 'へんかする', meaning: 'to change' },
  { id: 'n3_k_l25_44', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '化', kanji: '文化', reading: 'ぶんか', meaning: 'culture' },
  { id: 'n3_k_l25_45', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '化', kanji: '化学', reading: 'かがく', meaning: 'chemistry' },
  { id: 'n3_k_l25_46', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '化', kanji: 'お化け', reading: 'おばけ', meaning: 'ghost, monster' },
  // #397 増
  { id: 'n3_k_l25_47', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '増', kanji: '増える', reading: 'ふえる', meaning: 'to increase (intransitive)' },
  { id: 'n3_k_l25_48', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '増', kanji: '増やす', reading: 'ふやす', meaning: 'to increase (transitive)' },
  { id: 'n3_k_l25_49', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '増', kanji: '増加する', reading: 'ぞうかする', meaning: 'to increase' },
  // #398 減
  { id: 'n3_k_l25_50', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '減', kanji: '減る', reading: 'へる', meaning: 'to decrease (intransitive)' },
  { id: 'n3_k_l25_51', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '減', kanji: '減らす', reading: 'へらす', meaning: 'to decrease (transitive)' },
  { id: 'n3_k_l25_52', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '減', kanji: '減少する', reading: 'げんしょうする', meaning: 'to decrease' },
  // #399 対
  { id: 'n3_k_l25_53', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '対', kanji: '反対', reading: 'はんたい', meaning: 'opposition, opposite' },
  { id: 'n3_k_l25_54', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '対', kanji: '絶対', reading: 'ぜったい', meaning: 'absolutely' },
  { id: 'n3_k_l25_55', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '対', kanji: '対する', reading: 'たいする', meaning: 'to face, toward' },
  { id: 'n3_k_l25_56', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '対', kanji: '対策', reading: 'たいさく', meaning: 'countermeasure' },
  // #400 違
  { id: 'n3_k_l25_57', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '違', kanji: '違う', reading: 'ちがう', meaning: 'to differ, be wrong' },
  { id: 'n3_k_l25_58', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '違', kanji: '間違える', reading: 'まちがえる', meaning: 'to make a mistake' },
  { id: 'n3_k_l25_59', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '違', kanji: '違い', reading: 'ちがい', meaning: 'difference' },
  { id: 'n3_k_l25_60', level: 'N3', section: 'kanji', lesson: 25, mainKanji: '違', kanji: '違反する', reading: 'いはんする', meaning: 'to violate' },
];

export const N3_KANJI_LESSON_26: VocabEntry[] = [
  // #401 遊
  { id: 'n3_k_l26_1', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '遊', kanji: '遊ぶ', reading: 'あそぶ', meaning: 'to play, hang out' },
  { id: 'n3_k_l26_2', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '遊', kanji: '遊び', reading: 'あそび', meaning: 'play, game' },
  { id: 'n3_k_l26_3', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '遊', kanji: '遊園地', reading: 'ゆうえんち', meaning: 'amusement park' },
  // #402 泳
  { id: 'n3_k_l26_4', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '泳', kanji: '泳ぐ', reading: 'およぐ', meaning: 'to swim' },
  { id: 'n3_k_l26_5', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '泳', kanji: '水泳', reading: 'すいえい', meaning: 'swimming' },
  { id: 'n3_k_l26_6', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '泳', kanji: '泳ぎ方', reading: 'およぎかた', meaning: 'way of swimming' },
  // #403 疲
  { id: 'n3_k_l26_7', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '疲', kanji: '疲れる', reading: 'つかれる', meaning: 'to get tired' },
  { id: 'n3_k_l26_8', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '疲', kanji: '疲れ', reading: 'つかれ', meaning: 'fatigue, tiredness' },
  { id: 'n3_k_l26_9', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '疲', kanji: '疲労', reading: 'ひろう', meaning: 'fatigue, exhaustion' },
  // #404 暖
  { id: 'n3_k_l26_10', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '暖', kanji: '暖かい', reading: 'あたたかい', meaning: 'warm (weather/air)' },
  { id: 'n3_k_l26_11', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '暖', kanji: '暖まる', reading: 'あたたまる', meaning: 'to warm up' },
  { id: 'n3_k_l26_12', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '暖', kanji: '暖房', reading: 'だんぼう', meaning: 'heating' },
  // #405 涼
  { id: 'n3_k_l26_13', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '涼', kanji: '涼しい', reading: 'すずしい', meaning: 'cool, refreshing' },
  { id: 'n3_k_l26_14', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '涼', kanji: '涼む', reading: 'すずむ', meaning: 'to cool oneself' },
  // #406 静
  { id: 'n3_k_l26_15', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '静', kanji: '静か', reading: 'しずか', meaning: 'quiet' },
  { id: 'n3_k_l26_16', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '静', kanji: '静まる', reading: 'しずまる', meaning: 'to quiet down' },
  { id: 'n3_k_l26_17', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '静', kanji: '冷静', reading: 'れいせい', meaning: 'calm, composed' },
  // #407 公
  { id: 'n3_k_l26_18', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '公', kanji: '公園', reading: 'こうえん', meaning: 'park' },
  { id: 'n3_k_l26_19', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '公', kanji: '公共', reading: 'こうきょう', meaning: 'public' },
  { id: 'n3_k_l26_20', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '公', kanji: '公平', reading: 'こうへい', meaning: 'fairness, impartial' },
  { id: 'n3_k_l26_21', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '公', kanji: '公式', reading: 'こうしき', meaning: 'official, formula' },
  // #408 園
  { id: 'n3_k_l26_22', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '園', kanji: '公園', reading: 'こうえん', meaning: 'park' },
  { id: 'n3_k_l26_23', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '園', kanji: '動物園', reading: 'どうぶつえん', meaning: 'zoo' },
  { id: 'n3_k_l26_24', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '園', kanji: '幼稚園', reading: 'ようちえん', meaning: 'kindergarten' },
  { id: 'n3_k_l26_25', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '園', kanji: '遊園地', reading: 'ゆうえんち', meaning: 'amusement park' },
  // #409 込
  { id: 'n3_k_l26_26', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '込', kanji: '込む', reading: 'こむ', meaning: 'to be crowded' },
  { id: 'n3_k_l26_27', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '込', kanji: '申し込む', reading: 'もうしこむ', meaning: 'to apply for' },
  { id: 'n3_k_l26_28', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '込', kanji: '心を込める', reading: 'こころをこめる', meaning: 'to put one\'s heart into' },
  // #410 連
  { id: 'n3_k_l26_29', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '連', kanji: '連れて行く', reading: 'つれていく', meaning: 'to take someone along' },
  { id: 'n3_k_l26_30', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '連', kanji: '連絡する', reading: 'れんらくする', meaning: 'to contact' },
  { id: 'n3_k_l26_31', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '連', kanji: '連続', reading: 'れんぞく', meaning: 'continuation, series' },
  { id: 'n3_k_l26_32', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '連', kanji: '関連', reading: 'かんれん', meaning: 'relation, connection' },
  // #411 窓
  { id: 'n3_k_l26_33', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '窓', kanji: '窓', reading: 'まど', meaning: 'window' },
  { id: 'n3_k_l26_34', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '窓', kanji: '窓口', reading: 'まどぐち', meaning: 'service counter, ticket window' },
  // #412 側
  { id: 'n3_k_l26_35', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '側', kanji: '右側', reading: 'みぎがわ', meaning: 'right side' },
  { id: 'n3_k_l26_36', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '側', kanji: '左側', reading: 'ひだりがわ', meaning: 'left side' },
  { id: 'n3_k_l26_37', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '側', kanji: '両側', reading: 'りょうがわ', meaning: 'both sides' },
  { id: 'n3_k_l26_38', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '側', kanji: 'そば', reading: 'そば', meaning: 'near, beside' },
  // #413 葉
  { id: 'n3_k_l26_39', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '葉', kanji: '葉', reading: 'は', meaning: 'leaf' },
  { id: 'n3_k_l26_40', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '葉', kanji: '言葉', reading: 'ことば', meaning: 'word, language' },
  { id: 'n3_k_l26_41', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '葉', kanji: '紅葉', reading: 'こうよう', meaning: 'autumn leaves' },
  // #414 景
  { id: 'n3_k_l26_42', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '景', kanji: '景色', reading: 'けしき', meaning: 'scenery, view' },
  { id: 'n3_k_l26_43', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '景', kanji: '風景', reading: 'ふうけい', meaning: 'landscape, scenery' },
  { id: 'n3_k_l26_44', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '景', kanji: '景気', reading: 'けいき', meaning: 'economic condition' },
  // #415 記
  { id: 'n3_k_l26_45', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '記', kanji: '日記', reading: 'にっき', meaning: 'diary' },
  { id: 'n3_k_l26_46', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '記', kanji: '記事', reading: 'きじ', meaning: 'article, news story' },
  { id: 'n3_k_l26_47', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '記', kanji: '記憶', reading: 'きおく', meaning: 'memory' },
  { id: 'n3_k_l26_48', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '記', kanji: '記入する', reading: 'きにゅうする', meaning: 'to fill in, enter' },
  // #416 形
  { id: 'n3_k_l26_49', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '形', kanji: '形', reading: 'かたち', meaning: 'shape, form' },
  { id: 'n3_k_l26_50', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '形', kanji: '人形', reading: 'にんぎょう', meaning: 'doll' },
  { id: 'n3_k_l26_51', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '形', kanji: '正方形', reading: 'せいほうけい', meaning: 'square' },
  { id: 'n3_k_l26_52', level: 'N3', section: 'kanji', lesson: 26, mainKanji: '形', kanji: '形式', reading: 'けいしき', meaning: 'form, format' },
];
