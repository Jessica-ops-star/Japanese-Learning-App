import { VocabEntry } from '../types';

export interface KanjiCharMeta {
  kanji: string;
  lesson: number;
  number: number;
  onYomi: string;
  kunYomi: string;
  meaning: string;
}

export const N5_KANJI_CHARS_1_2: KanjiCharMeta[] = [
  // Lesson 1 (1–16)
  { kanji: '一', lesson: 1, number: 1, onYomi: 'いち、いっ、いつ', kunYomi: 'ひと', meaning: 'one' },
  { kanji: '二', lesson: 1, number: 2, onYomi: 'に', kunYomi: 'ふた', meaning: 'two' },
  { kanji: '三', lesson: 1, number: 3, onYomi: 'さん', kunYomi: 'みっ', meaning: 'three' },
  { kanji: '四', lesson: 1, number: 4, onYomi: 'し', kunYomi: 'よん、よっ、よ', meaning: 'four' },
  { kanji: '五', lesson: 1, number: 5, onYomi: 'ご', kunYomi: 'いつ', meaning: 'five' },
  { kanji: '六', lesson: 1, number: 6, onYomi: 'ろく、ろっ', kunYomi: 'むっ、むい', meaning: 'six' },
  { kanji: '七', lesson: 1, number: 7, onYomi: 'しち', kunYomi: 'なな、なの', meaning: 'seven' },
  { kanji: '八', lesson: 1, number: 8, onYomi: 'はち、はっ', kunYomi: 'やっ、よう', meaning: 'eight' },
  { kanji: '九', lesson: 1, number: 9, onYomi: 'きゅう、く', kunYomi: 'ここの', meaning: 'nine' },
  { kanji: '十', lesson: 1, number: 10, onYomi: 'じゅう、じゅっ、じっ', kunYomi: 'とお', meaning: 'ten' },
  { kanji: '百', lesson: 1, number: 11, onYomi: 'ひゃく、びゃく、ぴゃく', kunYomi: '', meaning: 'hundred' },
  { kanji: '千', lesson: 1, number: 12, onYomi: 'せん、ぜん', kunYomi: '', meaning: 'thousand' },
  { kanji: '万', lesson: 1, number: 13, onYomi: 'まん', kunYomi: '', meaning: 'ten thousand' },
  { kanji: '円', lesson: 1, number: 14, onYomi: 'えん', kunYomi: '', meaning: 'yen; circle' },
  { kanji: '口', lesson: 1, number: 15, onYomi: 'こう、く', kunYomi: 'くち、ぐち', meaning: 'mouth' },
  { kanji: '目', lesson: 1, number: 16, onYomi: 'もく', kunYomi: 'め', meaning: 'eye' },
  // Lesson 2 (17–32)
  { kanji: '日', lesson: 2, number: 17, onYomi: 'にち、じつ、にっ', kunYomi: 'ひ、び、か', meaning: 'sun; day' },
  { kanji: '月', lesson: 2, number: 18, onYomi: 'げつ、がつ', kunYomi: 'つき', meaning: 'moon; month' },
  { kanji: '火', lesson: 2, number: 19, onYomi: 'か', kunYomi: 'ひ', meaning: 'fire' },
  { kanji: '水', lesson: 2, number: 20, onYomi: 'すい', kunYomi: 'みず', meaning: 'water' },
  { kanji: '木', lesson: 2, number: 21, onYomi: 'もく', kunYomi: 'き', meaning: 'tree' },
  { kanji: '金', lesson: 2, number: 22, onYomi: 'きん', kunYomi: 'かね', meaning: 'gold; money' },
  { kanji: '土', lesson: 2, number: 23, onYomi: 'ど、と', kunYomi: 'つち', meaning: 'soil' },
  { kanji: '曜', lesson: 2, number: 24, onYomi: 'よう', kunYomi: '', meaning: 'weekday' },
  { kanji: '本', lesson: 2, number: 25, onYomi: 'ほん、ぼん、ぽん', kunYomi: 'もと', meaning: 'book; basis' },
  { kanji: '人', lesson: 2, number: 26, onYomi: 'じん、にん', kunYomi: 'ひと、びと', meaning: 'person' },
  { kanji: '今', lesson: 2, number: 27, onYomi: 'こん', kunYomi: 'いま', meaning: 'now' },
  { kanji: '寺', lesson: 2, number: 28, onYomi: 'じ', kunYomi: 'てら', meaning: 'temple' },
  { kanji: '時', lesson: 2, number: 29, onYomi: 'じ', kunYomi: 'とき', meaning: 'time' },
  { kanji: '半', lesson: 2, number: 30, onYomi: 'はん', kunYomi: '', meaning: 'half' },
  { kanji: '刀', lesson: 2, number: 31, onYomi: 'とう', kunYomi: 'かたな', meaning: 'sword' },
  { kanji: '分', lesson: 2, number: 32, onYomi: 'ふん、ぷん、ぶん', kunYomi: 'わ', meaning: 'minute; divide' },
];

export const N5_KANJI_LESSON_1: VocabEntry[] = [
  // 1 一
  { id: 'n5-k-1-1', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '一', kanji: '一', reading: 'いち', meaning: 'one' },
  { id: 'n5-k-1-2', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '一', kanji: '一つ', reading: 'ひとつ', meaning: 'one' },
  { id: 'n5-k-1-3', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '一', kanji: '一時', reading: 'いちじ', meaning: "one o'clock" },
  { id: 'n5-k-1-4', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '一', kanji: '一分', reading: 'いっぷん', meaning: 'one minute' },
  { id: 'n5-k-1-5', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '一', kanji: '一月', reading: 'いちがつ', meaning: 'January' },
  { id: 'n5-k-1-6', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '一', kanji: '一日', reading: 'いちにち', meaning: 'one day' },
  { id: 'n5-k-1-7', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '一', kanji: '一日', reading: 'ついたち', meaning: 'the 1st (of the month)' },
  { id: 'n5-k-1-8', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '一', kanji: '一人', reading: 'ひとり', meaning: 'one person' },
  { id: 'n5-k-1-9', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '一', kanji: '一番', reading: 'いちばん', meaning: 'number one' },
  // 2 二
  { id: 'n5-k-1-10', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '二', kanji: '二', reading: 'に', meaning: 'two' },
  { id: 'n5-k-1-11', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '二', kanji: '二つ', reading: 'ふたつ', meaning: 'two' },
  { id: 'n5-k-1-12', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '二', kanji: '二時', reading: 'にじ', meaning: "two o'clock" },
  { id: 'n5-k-1-13', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '二', kanji: '二月', reading: 'にがつ', meaning: 'February' },
  { id: 'n5-k-1-14', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '二', kanji: '二人', reading: 'ふたり', meaning: 'two people' },
  { id: 'n5-k-1-15', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '二', kanji: '二日', reading: 'ふつか', meaning: 'the 2nd (of the month); two days' },
  { id: 'n5-k-1-16', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '二', kanji: '二十日', reading: 'はつか', meaning: '20 days; the 20th (of the month)' },
  { id: 'n5-k-1-17', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '二', kanji: '二十歳', reading: 'はたち／にじゅっさい', meaning: '20 years old' },
  // 3 三
  { id: 'n5-k-1-18', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '三', kanji: '三', reading: 'さん', meaning: 'three' },
  { id: 'n5-k-1-19', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '三', kanji: '三つ', reading: 'みっつ', meaning: 'three' },
  { id: 'n5-k-1-20', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '三', kanji: '三時', reading: 'さんじ', meaning: "three o'clock" },
  { id: 'n5-k-1-21', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '三', kanji: '三月', reading: 'さんがつ', meaning: 'March' },
  { id: 'n5-k-1-22', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '三', kanji: '三日', reading: 'みっか', meaning: 'the 3rd (of the month); three days' },
  { id: 'n5-k-1-23', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '三', kanji: '三人', reading: 'さんにん', meaning: 'three people' },
  // 4 四
  { id: 'n5-k-1-24', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '四', kanji: '四', reading: 'し／よん', meaning: 'four' },
  { id: 'n5-k-1-25', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '四', kanji: '四つ', reading: 'よっつ', meaning: 'four' },
  { id: 'n5-k-1-26', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '四', kanji: '四時', reading: 'よじ', meaning: "four o'clock" },
  { id: 'n5-k-1-27', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '四', kanji: '四月', reading: 'しがつ', meaning: 'April' },
  { id: 'n5-k-1-28', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '四', kanji: '四日', reading: 'よっか', meaning: 'the 4th (of the month); four days' },
  { id: 'n5-k-1-29', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '四', kanji: '四人', reading: 'よにん', meaning: 'four people' },
  // 5 五
  { id: 'n5-k-1-30', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '五', kanji: '五', reading: 'ご', meaning: 'five' },
  { id: 'n5-k-1-31', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '五', kanji: '五つ', reading: 'いつつ', meaning: 'five' },
  { id: 'n5-k-1-32', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '五', kanji: '五時', reading: 'ごじ', meaning: "five o'clock" },
  { id: 'n5-k-1-33', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '五', kanji: '五月', reading: 'ごがつ', meaning: 'May' },
  { id: 'n5-k-1-34', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '五', kanji: '五日', reading: 'いつか', meaning: 'the 5th (of the month); five days' },
  // 6 六
  { id: 'n5-k-1-35', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '六', kanji: '六', reading: 'ろく', meaning: 'six' },
  { id: 'n5-k-1-36', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '六', kanji: '六つ', reading: 'むっつ', meaning: 'six' },
  { id: 'n5-k-1-37', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '六', kanji: '六時', reading: 'ろくじ', meaning: "six o'clock" },
  { id: 'n5-k-1-38', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '六', kanji: '六分', reading: 'ろっぷん', meaning: 'six minutes' },
  { id: 'n5-k-1-39', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '六', kanji: '六月', reading: 'ろくがつ', meaning: 'June' },
  { id: 'n5-k-1-40', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '六', kanji: '六日', reading: 'むいか', meaning: 'the 6th (of the month); six days' },
  // 7 七
  { id: 'n5-k-1-41', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '七', kanji: '七', reading: 'しち／なな', meaning: 'seven' },
  { id: 'n5-k-1-42', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '七', kanji: '七つ', reading: 'ななつ', meaning: 'seven' },
  { id: 'n5-k-1-43', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '七', kanji: '七時', reading: 'しちじ', meaning: "seven o'clock" },
  { id: 'n5-k-1-44', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '七', kanji: '七月', reading: 'しちがつ', meaning: 'July' },
  { id: 'n5-k-1-45', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '七', kanji: '七日', reading: 'なのか', meaning: 'the 7th (of the month); seven days' },
  // 8 八
  { id: 'n5-k-1-46', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '八', kanji: '八', reading: 'はち', meaning: 'eight' },
  { id: 'n5-k-1-47', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '八', kanji: '八つ', reading: 'やっつ', meaning: 'eight' },
  { id: 'n5-k-1-48', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '八', kanji: '八時', reading: 'はちじ', meaning: "eight o'clock" },
  { id: 'n5-k-1-49', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '八', kanji: '八分', reading: 'はっぷん', meaning: 'eight minutes' },
  { id: 'n5-k-1-50', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '八', kanji: '八月', reading: 'はちがつ', meaning: 'August' },
  { id: 'n5-k-1-51', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '八', kanji: '八日', reading: 'ようか', meaning: 'the 8th (of the month); eight days' },
  // 9 九
  { id: 'n5-k-1-52', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '九', kanji: '九', reading: 'きゅう／く', meaning: 'nine' },
  { id: 'n5-k-1-53', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '九', kanji: '九つ', reading: 'ここのつ', meaning: 'nine' },
  { id: 'n5-k-1-54', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '九', kanji: '九時', reading: 'くじ', meaning: "nine o'clock" },
  { id: 'n5-k-1-55', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '九', kanji: '九月', reading: 'くがつ', meaning: 'September' },
  { id: 'n5-k-1-56', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '九', kanji: '九日', reading: 'ここのか', meaning: 'the 9th (of the month); nine days' },
  // 10 十
  { id: 'n5-k-1-57', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '十', kanji: '十', reading: 'じゅう', meaning: 'ten' },
  { id: 'n5-k-1-58', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '十', kanji: '十', reading: 'とお', meaning: 'ten' },
  { id: 'n5-k-1-59', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '十', kanji: '十時', reading: 'じゅうじ', meaning: "ten o'clock" },
  { id: 'n5-k-1-60', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '十', kanji: '十分', reading: 'じゅっぷん／じっぷん', meaning: 'ten minutes' },
  { id: 'n5-k-1-61', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '十', kanji: '十分', reading: 'じゅうぶん', meaning: 'enough' },
  { id: 'n5-k-1-62', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '十', kanji: '十月', reading: 'じゅうがつ', meaning: 'October' },
  { id: 'n5-k-1-63', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '十', kanji: '十日', reading: 'とおか', meaning: 'the 10th (of the month); ten days' },
  // 11 百
  { id: 'n5-k-1-64', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '百', kanji: '百', reading: 'ひゃく', meaning: 'one hundred' },
  { id: 'n5-k-1-65', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '百', kanji: '三百', reading: 'さんびゃく', meaning: 'three hundred' },
  { id: 'n5-k-1-66', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '百', kanji: '六百', reading: 'ろっぴゃく', meaning: 'six hundred' },
  { id: 'n5-k-1-67', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '百', kanji: '八百', reading: 'はっぴゃく', meaning: 'eight hundred' },
  { id: 'n5-k-1-68', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '百', kanji: '百科事典', reading: 'ひゃっかじてん', meaning: 'encyclopedia' },
  // 12 千
  { id: 'n5-k-1-69', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '千', kanji: '千', reading: 'せん', meaning: 'one thousand' },
  { id: 'n5-k-1-70', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '千', kanji: '三千', reading: 'さんぜん', meaning: 'three thousand' },
  { id: 'n5-k-1-71', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '千', kanji: '八千', reading: 'はっせん', meaning: 'eight thousand' },
  { id: 'n5-k-1-72', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '千', kanji: '千円', reading: 'せんえん', meaning: 'one thousand yen' },
  // 13 万
  { id: 'n5-k-1-73', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '万', kanji: '一万', reading: 'いちまん', meaning: 'ten thousand' },
  { id: 'n5-k-1-74', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '万', kanji: '十万', reading: 'じゅうまん', meaning: 'one hundred thousand' },
  { id: 'n5-k-1-75', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '万', kanji: '百万', reading: 'ひゃくまん', meaning: 'one million' },
  { id: 'n5-k-1-76', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '万', kanji: '万一', reading: 'まんいち', meaning: 'by any chance' },
  { id: 'n5-k-1-77', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '万', kanji: '万年筆', reading: 'まんねんひつ', meaning: 'fountain pen' },
  // 14 円
  { id: 'n5-k-1-78', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '円', kanji: '百円', reading: 'ひゃくえん', meaning: 'one hundred yen' },
  { id: 'n5-k-1-79', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '円', kanji: '五百円', reading: 'ごひゃくえん', meaning: 'five hundred yen' },
  { id: 'n5-k-1-80', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '円', kanji: '一万円', reading: 'いちまんえん', meaning: 'ten thousand yen' },
  { id: 'n5-k-1-81', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '円', kanji: '円高', reading: 'えんだか', meaning: 'strong yen' },
  // 15 口
  { id: 'n5-k-1-82', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '口', kanji: '口', reading: 'くち', meaning: 'mouth' },
  { id: 'n5-k-1-83', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '口', kanji: '入口', reading: 'いりぐち', meaning: 'entrance' },
  { id: 'n5-k-1-84', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '口', kanji: '出口', reading: 'でぐち', meaning: 'exit' },
  { id: 'n5-k-1-85', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '口', kanji: '人口', reading: 'じんこう', meaning: 'population' },
  { id: 'n5-k-1-86', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '口', kanji: '東口', reading: 'ひがしぐち', meaning: 'east exit' },
  // 16 目
  { id: 'n5-k-1-87', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '目', kanji: '目', reading: 'め', meaning: 'eye' },
  { id: 'n5-k-1-88', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '目', kanji: '一つ目', reading: 'ひとつめ', meaning: 'the first' },
  { id: 'n5-k-1-89', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '目', kanji: '二人目', reading: 'ふたりめ', meaning: 'the second person' },
  { id: 'n5-k-1-90', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '目', kanji: '目的', reading: 'もくてき', meaning: 'purpose' },
  { id: 'n5-k-1-91', level: 'N5', section: 'kanji', lesson: 1, mainKanji: '目', kanji: '目次', reading: 'もくじ', meaning: 'table of contents' },
];

export const N5_KANJI_LESSON_2: VocabEntry[] = [
  // 17 日
  { id: 'n5-k-2-1', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '日', kanji: '日曜日', reading: 'にちようび', meaning: 'Sunday' },
  { id: 'n5-k-2-2', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '日', kanji: '日本', reading: 'にほん／にっぽん', meaning: 'Japan' },
  { id: 'n5-k-2-3', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '日', kanji: '今日', reading: 'きょう', meaning: 'today' },
  { id: 'n5-k-2-4', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '日', kanji: '毎日', reading: 'まいにち', meaning: 'every day' },
  { id: 'n5-k-2-5', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '日', kanji: '三日', reading: 'みっか', meaning: 'the 3rd; three days' },
  { id: 'n5-k-2-6', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '日', kanji: '日記', reading: 'にっき', meaning: 'diary' },
  { id: 'n5-k-2-7', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '日', kanji: '休日', reading: 'きゅうじつ', meaning: 'holiday' },
  // 18 月
  { id: 'n5-k-2-8', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '月', kanji: '月', reading: 'つき', meaning: 'moon' },
  { id: 'n5-k-2-9', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '月', kanji: '月曜日', reading: 'げつようび', meaning: 'Monday' },
  { id: 'n5-k-2-10', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '月', kanji: '一月', reading: 'いちがつ', meaning: 'January' },
  { id: 'n5-k-2-11', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '月', kanji: '今月', reading: 'こんげつ', meaning: 'this month' },
  { id: 'n5-k-2-12', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '月', kanji: '一か月', reading: 'いっかげつ', meaning: 'one month' },
  { id: 'n5-k-2-13', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '月', kanji: '毎月', reading: 'まいつき', meaning: 'every month' },
  // 19 火
  { id: 'n5-k-2-14', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '火', kanji: '火', reading: 'ひ', meaning: 'fire' },
  { id: 'n5-k-2-15', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '火', kanji: '火曜日', reading: 'かようび', meaning: 'Tuesday' },
  { id: 'n5-k-2-16', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '火', kanji: '火山', reading: 'かざん', meaning: 'volcano' },
  { id: 'n5-k-2-17', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '火', kanji: '火事', reading: 'かじ', meaning: 'fire (accident)' },
  // 20 水
  { id: 'n5-k-2-18', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '水', kanji: '水', reading: 'みず', meaning: 'water' },
  { id: 'n5-k-2-19', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '水', kanji: '水曜日', reading: 'すいようび', meaning: 'Wednesday' },
  { id: 'n5-k-2-20', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '水', kanji: '水泳', reading: 'すいえい', meaning: 'swimming' },
  { id: 'n5-k-2-21', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '水', kanji: '水着', reading: 'みずぎ', meaning: 'swimsuit' },
  { id: 'n5-k-2-22', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '水', kanji: '水道', reading: 'すいどう', meaning: 'water supply' },
  // 21 木
  { id: 'n5-k-2-23', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '木', kanji: '木', reading: 'き', meaning: 'tree' },
  { id: 'n5-k-2-24', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '木', kanji: '木曜日', reading: 'もくようび', meaning: 'Thursday' },
  // 22 金
  { id: 'n5-k-2-25', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '金', kanji: 'お金', reading: 'おかね', meaning: 'money' },
  { id: 'n5-k-2-26', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '金', kanji: '金曜日', reading: 'きんようび', meaning: 'Friday' },
  { id: 'n5-k-2-27', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '金', kanji: '金メダル', reading: 'きんメダル', meaning: 'gold medal' },
  { id: 'n5-k-2-28', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '金', kanji: '料金', reading: 'りょうきん', meaning: 'charge, fee' },
  // 23 土
  { id: 'n5-k-2-29', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '土', kanji: '土', reading: 'つち', meaning: 'soil, earth' },
  { id: 'n5-k-2-30', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '土', kanji: '土曜日', reading: 'どようび', meaning: 'Saturday' },
  { id: 'n5-k-2-31', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '土', kanji: 'お土産', reading: 'おみやげ', meaning: 'souvenir' },
  { id: 'n5-k-2-32', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '土', kanji: '土地', reading: 'とち', meaning: 'land' },
  // 24 曜
  { id: 'n5-k-2-33', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '曜', kanji: '曜日', reading: 'ようび', meaning: 'day of the week' },
  { id: 'n5-k-2-34', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '曜', kanji: '日曜日', reading: 'にちようび', meaning: 'Sunday' },
  { id: 'n5-k-2-35', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '曜', kanji: '何曜日', reading: 'なんようび', meaning: 'what day of the week' },
  // 25 本
  { id: 'n5-k-2-36', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '本', kanji: '本', reading: 'ほん', meaning: 'book' },
  { id: 'n5-k-2-37', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '本', kanji: '日本', reading: 'にほん／にっぽん', meaning: 'Japan' },
  { id: 'n5-k-2-38', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '本', kanji: '本屋', reading: 'ほんや', meaning: 'bookstore' },
  { id: 'n5-k-2-39', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '本', kanji: '一本', reading: 'いっぽん', meaning: 'one (long object)' },
  { id: 'n5-k-2-40', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '本', kanji: '二本', reading: 'にほん', meaning: 'two (long objects)' },
  { id: 'n5-k-2-41', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '本', kanji: '三本', reading: 'さんぼん', meaning: 'three (long objects)' },
  { id: 'n5-k-2-42', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '本', kanji: '山本', reading: 'やまもと', meaning: 'Yamamoto (surname)' },
  // 26 人
  { id: 'n5-k-2-43', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '人', kanji: '人', reading: 'ひと', meaning: 'person' },
  { id: 'n5-k-2-44', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '人', kanji: '日本人', reading: 'にほんじん', meaning: 'Japanese person' },
  { id: 'n5-k-2-45', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '人', kanji: '一人', reading: 'ひとり', meaning: 'one person' },
  { id: 'n5-k-2-46', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '人', kanji: '二人', reading: 'ふたり', meaning: 'two people' },
  { id: 'n5-k-2-47', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '人', kanji: '三人', reading: 'さんにん', meaning: 'three people' },
  { id: 'n5-k-2-48', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '人', kanji: '人々', reading: 'ひとびと', meaning: 'people' },
  { id: 'n5-k-2-49', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '人', kanji: '大人', reading: 'おとな', meaning: 'adult' },
  // 27 今
  { id: 'n5-k-2-50', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '今', kanji: '今', reading: 'いま', meaning: 'now' },
  { id: 'n5-k-2-51', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '今', kanji: '今日', reading: 'きょう', meaning: 'today' },
  { id: 'n5-k-2-52', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '今', kanji: '今朝', reading: 'けさ', meaning: 'this morning' },
  { id: 'n5-k-2-53', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '今', kanji: '今月', reading: 'こんげつ', meaning: 'this month' },
  { id: 'n5-k-2-54', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '今', kanji: '今週', reading: 'こんしゅう', meaning: 'this week' },
  { id: 'n5-k-2-55', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '今', kanji: '今年', reading: 'ことし', meaning: 'this year' },
  // 28 寺
  { id: 'n5-k-2-56', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '寺', kanji: 'お寺', reading: 'おてら', meaning: 'temple' },
  { id: 'n5-k-2-57', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '寺', kanji: '金閣寺', reading: 'きんかくじ', meaning: 'Kinkakuji Temple' },
  // 29 時
  { id: 'n5-k-2-58', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '時', kanji: '時間', reading: 'じかん', meaning: 'time' },
  { id: 'n5-k-2-59', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '時', kanji: '一時', reading: 'いちじ', meaning: "one o'clock" },
  { id: 'n5-k-2-60', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '時', kanji: '二時間', reading: 'にじかん', meaning: 'two hours' },
  { id: 'n5-k-2-61', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '時', kanji: '時々', reading: 'ときどき', meaning: 'sometimes' },
  { id: 'n5-k-2-62', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '時', kanji: '時計', reading: 'とけい', meaning: 'watch, clock' },
  // 30 半
  { id: 'n5-k-2-63', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '半', kanji: '一時半', reading: 'いちじはん', meaning: 'half past one' },
  { id: 'n5-k-2-64', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '半', kanji: '半分', reading: 'はんぶん', meaning: 'half' },
  { id: 'n5-k-2-65', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '半', kanji: '半年', reading: 'はんとし', meaning: 'half a year' },
  // 31 刀
  { id: 'n5-k-2-66', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '刀', kanji: '刀', reading: 'かたな', meaning: 'sword' },
  // 32 分
  { id: 'n5-k-2-67', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '分', kanji: '一分', reading: 'いっぷん', meaning: 'one minute' },
  { id: 'n5-k-2-68', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '分', kanji: '五分', reading: 'ごふん', meaning: 'five minutes' },
  { id: 'n5-k-2-69', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '分', kanji: '半分', reading: 'はんぶん', meaning: 'half' },
  { id: 'n5-k-2-70', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '分', kanji: '分かる', reading: 'わかる', meaning: 'understand' },
  { id: 'n5-k-2-71', level: 'N5', section: 'kanji', lesson: 2, mainKanji: '分', kanji: '自分', reading: 'じぶん', meaning: 'oneself' },
];
