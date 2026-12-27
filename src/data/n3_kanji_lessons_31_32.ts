import { VocabEntry } from '../types';
import { KanjiCharMeta } from './n5_kanji_lessons_1_2';

export const N3_KANJI_CHARS_31_32: KanjiCharMeta[] = [
  // Lesson 31 (#481–496)
  { kanji: '押', lesson: 31, number: 481, onYomi: 'オウ', kunYomi: 'お-す / お-さえる', meaning: 'push, press' },
  { kanji: '引', lesson: 31, number: 482, onYomi: 'イン', kunYomi: 'ひ-く / ひ-ける', meaning: 'pull, draw' },
  { kanji: '割', lesson: 31, number: 483, onYomi: 'カツ', kunYomi: 'わ-る / わ-れる / さ-く', meaning: 'divide, break' },
  { kanji: '折', lesson: 31, number: 484, onYomi: 'セツ', kunYomi: 'お-る / お-れる', meaning: 'fold, break' },
  { kanji: '破', lesson: 31, number: 485, onYomi: 'ハ', kunYomi: 'やぶ-る / やぶ-れる', meaning: 'tear, break' },
  { kanji: '汚', lesson: 31, number: 486, onYomi: 'オ', kunYomi: 'けが-す / よご-す / きたな-い', meaning: 'dirty, pollute' },
  { kanji: '落', lesson: 31, number: 487, onYomi: 'ラク', kunYomi: 'お-ちる / お-とす', meaning: 'fall, drop' },
  { kanji: '払', lesson: 31, number: 488, onYomi: '—', kunYomi: 'はら-う', meaning: 'pay, sweep' },
  { kanji: '渡', lesson: 31, number: 489, onYomi: 'ト', kunYomi: 'わた-る / わた-す', meaning: 'cross, hand over' },
  { kanji: '届', lesson: 31, number: 490, onYomi: '—', kunYomi: 'とど-く / とど-ける', meaning: 'reach, deliver' },
  { kanji: '曲', lesson: 31, number: 491, onYomi: 'キョク', kunYomi: 'ま-がる / ま-げる', meaning: 'bend, tune, music' },
  { kanji: '直', lesson: 31, number: 492, onYomi: 'チョク / ジキ', kunYomi: 'なお-す / なお-る / ただ-ちに', meaning: 'fix, straight' },
  { kanji: '消', lesson: 31, number: 493, onYomi: 'ショウ', kunYomi: 'き-える / け-す', meaning: 'extinguish, erase' },
  { kanji: '閉', lesson: 31, number: 494, onYomi: 'ヘイ', kunYomi: 'と-じる / し-める / し-まる', meaning: 'close' },
  { kanji: '開', lesson: 31, number: 495, onYomi: 'カイ', kunYomi: 'ひら-く / あ-く / あ-ける', meaning: 'open' },
  { kanji: '空', lesson: 31, number: 496, onYomi: 'クウ', kunYomi: 'そら / あ-く / あ-ける / から', meaning: 'sky, empty' },

  // Lesson 32 (#497–512)
  { kanji: '危', lesson: 32, number: 497, onYomi: 'キ', kunYomi: 'あぶ-ない / あや-うい', meaning: 'dangerous' },
  { kanji: '険', lesson: 32, number: 498, onYomi: 'ケン', kunYomi: 'けわ-しい', meaning: 'steep, dangerous' },
  { kanji: '拾', lesson: 32, number: 499, onYomi: 'シュウ / ジュウ', kunYomi: 'ひろ-う', meaning: 'to pick up' },
  { kanji: '捨', lesson: 32, number: 500, onYomi: 'シャ', kunYomi: 'す-てる', meaning: 'to throw away' },
  { kanji: '戻', lesson: 32, number: 501, onYomi: 'レイ', kunYomi: 'もど-る / もど-す', meaning: 'to return' },
  { kanji: '吸', lesson: 32, number: 502, onYomi: 'キュウ', kunYomi: 'す-う', meaning: 'to inhale' },
  { kanji: '放', lesson: 32, number: 503, onYomi: 'ホウ', kunYomi: 'はな-す / はな-つ', meaning: 'to release' },
  { kanji: '変', lesson: 32, number: 504, onYomi: 'ヘン', kunYomi: 'か-わる / か-える', meaning: 'to change / weird' },
  { kanji: '歯', lesson: 32, number: 505, onYomi: 'シ', kunYomi: 'は', meaning: 'tooth' },
  { kanji: '髪', lesson: 32, number: 506, onYomi: 'ハツ', kunYomi: 'かみ', meaning: 'hair' },
  { kanji: '絵', lesson: 32, number: 507, onYomi: 'カイ / エ', kunYomi: '—', meaning: 'picture, painting' },
  { kanji: '横', lesson: 32, number: 508, onYomi: 'オウ', kunYomi: 'よこ', meaning: 'side, horizontal' },
  { kanji: '当', lesson: 32, number: 509, onYomi: 'トウ', kunYomi: 'あ-たる / あ-てる', meaning: 'hit, right, appropriate' },
  { kanji: '伝', lesson: 32, number: 510, onYomi: 'デン', kunYomi: 'つた-える / つた-わる', meaning: 'convey, transmit' },
  { kanji: '細', lesson: 32, number: 511, onYomi: 'サイ', kunYomi: 'ほそ-い / こま-かい', meaning: 'thin, detailed' },
  { kanji: '無', lesson: 32, number: 512, onYomi: 'ム / ブ', kunYomi: 'な-い', meaning: 'nothing, without' },
];

export const N3_KANJI_LESSON_31: VocabEntry[] = [
  // #481 押
  { id: 'n3_k_l31_1', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '押', kanji: '押す', reading: 'おす', meaning: 'to push, press' },
  { id: 'n3_k_l31_2', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '押', kanji: '押さえる', reading: 'おさえる', meaning: 'to hold down' },
  { id: 'n3_k_l31_3', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '押', kanji: '押し入れ', reading: 'おしいれ', meaning: 'closet' },
  // #482 引
  { id: 'n3_k_l31_4', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '引', kanji: '引く', reading: 'ひく', meaning: 'to pull, draw' },
  { id: 'n3_k_l31_5', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '引', kanji: '引っ越す', reading: 'ひっこす', meaning: 'to move (house)' },
  { id: 'n3_k_l31_6', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '引', kanji: '引き出し', reading: 'ひきだし', meaning: 'drawer' },
  { id: 'n3_k_l31_7', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '引', kanji: '割引', reading: 'わりびき', meaning: 'discount' },
  // #483 割
  { id: 'n3_k_l31_8', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '割', kanji: '割る', reading: 'わる', meaning: 'to divide, break' },
  { id: 'n3_k_l31_9', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '割', kanji: '割れる', reading: 'われる', meaning: 'to break, split (intransitive)' },
  { id: 'n3_k_l31_10', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '割', kanji: '割合', reading: 'わりあい', meaning: 'ratio, rate' },
  { id: 'n3_k_l31_11', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '割', kanji: '割引', reading: 'わりびき', meaning: 'discount' },
  // #484 折
  { id: 'n3_k_l31_12', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '折', kanji: '折る', reading: 'おる', meaning: 'to fold, break' },
  { id: 'n3_k_l31_13', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '折', kanji: '折れる', reading: 'おれる', meaning: 'to break, snap (intransitive)' },
  { id: 'n3_k_l31_14', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '折', kanji: '折り紙', reading: 'おりがみ', meaning: 'origami' },
  { id: 'n3_k_l31_15', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '折', kanji: '右折する', reading: 'うせつする', meaning: 'to turn right' },
  // #485 破
  { id: 'n3_k_l31_16', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '破', kanji: '破る', reading: 'やぶる', meaning: 'to tear, break (a promise)' },
  { id: 'n3_k_l31_17', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '破', kanji: '破れる', reading: 'やぶれる', meaning: 'to get torn' },
  { id: 'n3_k_l31_18', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '破', kanji: '破壊する', reading: 'はかいする', meaning: 'to destroy' },
  // #486 汚
  { id: 'n3_k_l31_19', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '汚', kanji: '汚い', reading: 'きたない', meaning: 'dirty' },
  { id: 'n3_k_l31_20', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '汚', kanji: '汚す', reading: 'よごす', meaning: 'to make dirty' },
  { id: 'n3_k_l31_21', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '汚', kanji: '汚れる', reading: 'よごれる', meaning: 'to get dirty' },
  { id: 'n3_k_l31_22', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '汚', kanji: '汚染', reading: 'おせん', meaning: 'pollution' },
  // #487 落
  { id: 'n3_k_l31_23', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '落', kanji: '落ちる', reading: 'おちる', meaning: 'to fall, drop' },
  { id: 'n3_k_l31_24', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '落', kanji: '落とす', reading: 'おとす', meaning: 'to drop (something)' },
  { id: 'n3_k_l31_25', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '落', kanji: '落ち着く', reading: 'おちつく', meaning: 'to calm down' },
  // #488 払
  { id: 'n3_k_l31_26', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '払', kanji: '払う', reading: 'はらう', meaning: 'to pay' },
  { id: 'n3_k_l31_27', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '払', kanji: '支払い', reading: 'しはらい', meaning: 'payment' },
  { id: 'n3_k_l31_28', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '払', kanji: '払い戻す', reading: 'はらいもどす', meaning: 'to refund' },
  // #489 渡
  { id: 'n3_k_l31_29', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '渡', kanji: '渡る', reading: 'わたる', meaning: 'to cross' },
  { id: 'n3_k_l31_30', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '渡', kanji: '渡す', reading: 'わたす', meaning: 'to hand over' },
  { id: 'n3_k_l31_31', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '渡', kanji: '横断歩道', reading: 'おうだんほどう', meaning: 'crosswalk' },
  // #490 届
  { id: 'n3_k_l31_32', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '届', kanji: '届く', reading: 'とどく', meaning: 'to reach, arrive' },
  { id: 'n3_k_l31_33', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '届', kanji: '届ける', reading: 'とどける', meaning: 'to deliver, report' },
  // #491 曲
  { id: 'n3_k_l31_34', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '曲', kanji: '曲がる', reading: 'まがる', meaning: 'to turn, bend' },
  { id: 'n3_k_l31_35', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '曲', kanji: '曲', reading: 'きょく', meaning: 'song, piece of music' },
  { id: 'n3_k_l31_36', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '曲', kanji: '作曲', reading: 'さっきょく', meaning: 'musical composition' },
  // #492 直
  { id: 'n3_k_l31_37', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '直', kanji: '直す', reading: 'なおす', meaning: 'to fix, correct' },
  { id: 'n3_k_l31_38', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '直', kanji: '直る', reading: 'なおる', meaning: 'to be fixed' },
  { id: 'n3_k_l31_39', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '直', kanji: '直接', reading: 'ちょくせつ', meaning: 'directly' },
  { id: 'n3_k_l31_40', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '直', kanji: '正直', reading: 'しょうじき', meaning: 'honest' },
  // #493 消
  { id: 'n3_k_l31_41', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '消', kanji: '消す', reading: 'けす', meaning: 'to turn off, erase' },
  { id: 'n3_k_l31_42', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '消', kanji: '消える', reading: 'きえる', meaning: 'to disappear, go out' },
  { id: 'n3_k_l31_43', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '消', kanji: '消しゴム', reading: 'けしごむ', meaning: 'eraser' },
  // #494 閉
  { id: 'n3_k_l31_44', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '閉', kanji: '閉める', reading: 'しめる', meaning: 'to close (transitive)' },
  { id: 'n3_k_l31_45', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '閉', kanji: '閉まる', reading: 'しまる', meaning: 'to close (intransitive)' },
  { id: 'n3_k_l31_46', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '閉', kanji: '閉じる', reading: 'とじる', meaning: 'to close (books/eyes)' },
  // #495 開
  { id: 'n3_k_l31_47', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '開', kanji: '開ける', reading: 'あける', meaning: 'to open (transitive)' },
  { id: 'n3_k_l31_48', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '開', kanji: '開く', reading: 'あく / ひらく', meaning: 'to open (intransitive)' },
  { id: 'n3_k_l31_49', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '開', kanji: '開始する', reading: 'かいしする', meaning: 'to start, begin' },
  // #496 空
  { id: 'n3_k_l31_50', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '空', kanji: '空', reading: 'そら', meaning: 'sky' },
  { id: 'n3_k_l31_51', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '空', kanji: '空気', reading: 'くうき', meaning: 'air, atmosphere' },
  { id: 'n3_k_l31_52', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '空', kanji: '空港', reading: 'くうこう', meaning: 'airport' },
  { id: 'n3_k_l31_53', level: 'N3', section: 'kanji', lesson: 31, mainKanji: '空', kanji: '空く', reading: 'あく / すく', meaning: 'to become empty' },
];

export const N3_KANJI_LESSON_32: VocabEntry[] = [
  // #497 危
  { id: 'n3_k_l32_1', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '危', kanji: '危ない', reading: 'あぶない', meaning: 'dangerous' },
  { id: 'n3_k_l32_2', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '危', kanji: '危険', reading: 'きけん', meaning: 'danger' },
  { id: 'n3_k_l32_3', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '危', kanji: '危うい', reading: 'あやうい', meaning: 'dangerous' },
  { id: 'n3_k_l32_4', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '危', kanji: '危害', reading: 'きがい', meaning: 'harm, injury' },
  { id: 'n3_k_l32_5', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '危', kanji: '危機', reading: 'きき', meaning: 'crisis' },
  { id: 'n3_k_l32_6', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '危', kanji: '危篤', reading: 'きとく', meaning: 'critical condition' },
  // #498 険
  { id: 'n3_k_l32_7', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '険', kanji: '危険', reading: 'きけん', meaning: 'danger' },
  { id: 'n3_k_l32_8', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '険', kanji: '険しい山', reading: 'けわしいやま', meaning: 'steep mountain' },
  { id: 'n3_k_l32_9', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '険', kanji: '冒険', reading: 'ぼうけん', meaning: 'adventure' },
  { id: 'n3_k_l32_10', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '険', kanji: '保険', reading: 'ほけん', meaning: 'insurance' },
  { id: 'n3_k_l32_11', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '険', kanji: '険悪な', reading: 'けんあくな', meaning: 'hostile' },
  // #499 拾
  { id: 'n3_k_l32_12', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '拾', kanji: '拾う', reading: 'ひろう', meaning: 'to pick up' },
  { id: 'n3_k_l32_13', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '拾', kanji: '拾得物', reading: 'しゅうとくぶつ', meaning: 'something found' },
  // #500 捨
  { id: 'n3_k_l32_14', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '捨', kanji: '捨てる', reading: 'すてる', meaning: 'to throw away' },
  { id: 'n3_k_l32_15', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '捨', kanji: '見捨てる', reading: 'みすてる', meaning: 'to abandon' },
  { id: 'n3_k_l32_16', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '捨', kanji: '四捨五入', reading: 'ししゃごにゅう', meaning: 'rounding off (to the nearest number)' },
  { id: 'n3_k_l32_17', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '捨', kanji: '取捨選択', reading: 'しゅしゃせんたく', meaning: 'sorting out' },
  // #501 戻
  { id: 'n3_k_l32_18', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '戻', kanji: '戻る', reading: 'もどる', meaning: 'to return to (a place)' },
  { id: 'n3_k_l32_19', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '戻', kanji: '戻す', reading: 'もどす', meaning: 'to return (something)' },
  { id: 'n3_k_l32_20', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '戻', kanji: '払い戻す', reading: 'はらいもどす', meaning: 'to refund' },
  { id: 'n3_k_l32_21', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '戻', kanji: '取り戻す', reading: 'とりもどす', meaning: 'to take back' },
  { id: 'n3_k_l32_22', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '戻', kanji: '返戻金', reading: 'へんれいきん', meaning: 'refund' },
  // #502 吸
  { id: 'n3_k_l32_23', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '吸', kanji: 'たばこを吸う', reading: 'たばこをすう', meaning: 'to smoke' },
  { id: 'n3_k_l32_24', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '吸', kanji: '吸う', reading: 'すう', meaning: 'to breathe in' },
  { id: 'n3_k_l32_25', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '吸', kanji: '呼吸する', reading: 'こきゅうする', meaning: 'to breathe' },
  { id: 'n3_k_l32_26', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '吸', kanji: '吸収', reading: 'きゅうしゅう', meaning: 'absorption' },
  { id: 'n3_k_l32_27', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '吸', kanji: '吸い殻', reading: 'すいがら', meaning: 'cigarette butt' },
  // #503 放
  { id: 'n3_k_l32_28', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '放', kanji: '放す', reading: 'はなす', meaning: 'to release' },
  { id: 'n3_k_l32_29', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '放', kanji: '放送', reading: 'ほうそう', meaning: 'broadcast' },
  { id: 'n3_k_l32_30', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '放', kanji: '開放する', reading: 'かいほうする', meaning: 'to open' },
  { id: 'n3_k_l32_31', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '放', kanji: '解放する', reading: 'かいほうする', meaning: 'to release' },
  { id: 'n3_k_l32_32', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '放', kanji: '追放', reading: 'ついほう', meaning: 'exile' },
  { id: 'n3_k_l32_33', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '放', kanji: '手放す', reading: 'てばなす', meaning: 'to give up ownership' },
  { id: 'n3_k_l32_34', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '放', kanji: '放射能', reading: 'ほうしゃのう', meaning: 'radioactivity' },
  { id: 'n3_k_l32_35', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '放', kanji: '放火', reading: 'ほうか', meaning: 'arson' },
  // #504 変
  { id: 'n3_k_l32_36', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '変', kanji: '変な', reading: 'へんな', meaning: 'weird' },
  { id: 'n3_k_l32_37', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '変', kanji: '変わる', reading: 'かわる', meaning: '(something) changes' },
  { id: 'n3_k_l32_38', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '変', kanji: '変える', reading: 'かえる', meaning: 'to change (something)' },
  { id: 'n3_k_l32_39', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '変', kanji: '大変', reading: 'たいへん', meaning: 'very; hard' },
  { id: 'n3_k_l32_40', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '変', kanji: '変化', reading: 'へんか', meaning: 'change' },
  { id: 'n3_k_l32_41', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '変', kanji: '変更', reading: 'へんこう', meaning: 'alteration' },
  { id: 'n3_k_l32_42', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '変', kanji: '相変わらず', reading: 'あいかわらず', meaning: 'as before' },
  // #505 歯
  { id: 'n3_k_l32_43', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '歯', kanji: '歯', reading: 'は', meaning: 'tooth' },
  { id: 'n3_k_l32_44', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '歯', kanji: '歯医者', reading: 'はいしゃ', meaning: 'dentist' },
  { id: 'n3_k_l32_45', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '歯', kanji: '歯ブラシ', reading: 'はぶらし', meaning: 'toothbrush' },
  { id: 'n3_k_l32_46', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '歯', kanji: '歯科', reading: 'しか', meaning: 'dentistry' },
  { id: 'n3_k_l32_47', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '歯', kanji: '虫歯', reading: 'むしば', meaning: 'decayed tooth' },
  // #506 髪
  { id: 'n3_k_l32_48', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '髪', kanji: '髪', reading: 'かみ', meaning: 'hair' },
  { id: 'n3_k_l32_49', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '髪', kanji: '白髪', reading: 'しらが', meaning: 'gray hair' },
  { id: 'n3_k_l32_50', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '髪', kanji: '金髪', reading: 'きんぱつ', meaning: 'blond hair' },
  { id: 'n3_k_l32_51', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '髪', kanji: '黒髪', reading: 'くろかみ', meaning: 'black hair' },
  // #507 絵
  { id: 'n3_k_l32_52', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '絵', kanji: '絵', reading: 'え', meaning: 'picture, painting' },
  { id: 'n3_k_l32_53', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '絵', kanji: '絵本', reading: 'えほん', meaning: 'picture book' },
  { id: 'n3_k_l32_54', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '絵', kanji: '絵はがき', reading: 'えはがき', meaning: 'picture postcard' },
  { id: 'n3_k_l32_55', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '絵', kanji: '絵画', reading: 'かいが', meaning: 'painting' },
  // #508 横
  { id: 'n3_k_l32_56', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '横', kanji: '横', reading: 'よこ', meaning: 'side' },
  { id: 'n3_k_l32_57', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '横', kanji: '横断歩道', reading: 'おうだんほどう', meaning: 'crosswalk' },
  { id: 'n3_k_l32_58', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '横', kanji: '横浜', reading: 'よこはま', meaning: 'Yokohama' },
  // #509 当
  { id: 'n3_k_l32_59', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '当', kanji: '本当に', reading: 'ほんとうに', meaning: 'really' },
  { id: 'n3_k_l32_60', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '当', kanji: '弁当', reading: 'べんとう', meaning: 'box lunch' },
  { id: 'n3_k_l32_61', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '当', kanji: '当たる', reading: 'あたる', meaning: 'to hit, win' },
  { id: 'n3_k_l32_62', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '当', kanji: '適当', reading: 'てきとう', meaning: 'appropriate' },
  // #510 伝
  { id: 'n3_k_l32_63', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '伝', kanji: '伝える', reading: 'つたえる', meaning: 'to convey, tell' },
  { id: 'n3_k_l32_64', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '伝', kanji: '伝わる', reading: 'つたわる', meaning: 'to be transmitted' },
  { id: 'n3_k_l32_65', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '伝', kanji: '手伝う', reading: 'てつだう', meaning: 'to help' },
  { id: 'n3_k_l32_66', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '伝', kanji: '伝統', reading: 'でんとう', meaning: 'tradition' },
  // #511 細
  { id: 'n3_k_l32_67', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '細', kanji: '細い', reading: 'ほそい', meaning: 'thin, slender' },
  { id: 'n3_k_l32_68', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '細', kanji: '細かい', reading: 'こまかい', meaning: 'small, detailed' },
  { id: 'n3_k_l32_69', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '細', kanji: '詳細', reading: 'しょうさい', meaning: 'details' },
  // #512 無
  { id: 'n3_k_l32_70', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '無', kanji: '無料', reading: 'むりょう', meaning: 'free of charge' },
  { id: 'n3_k_l32_71', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '無', kanji: '無理', reading: 'むり', meaning: 'impossible, unreasonable' },
  { id: 'n3_k_l32_72', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '無', kanji: '無い', reading: 'ない', meaning: 'not exist' },
  { id: 'n3_k_l32_73', level: 'N3', section: 'kanji', lesson: 32, mainKanji: '無', kanji: '無言', reading: 'むごん', meaning: 'silence' },
];
