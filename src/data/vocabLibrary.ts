import rawWords from './vocabLibraryRaw.json';
import { VocabCategoryKey, VocabWord } from '../types/malbit';

type RawTuple = [
  string,
  string,
  string,
  Exclude<VocabCategoryKey, 'all'>,
  string,
];

export const VOCAB_LIBRARY: VocabWord[] = (rawWords as RawTuple[]).map((r) => ({
  ko: r[0],
  roman: r[1],
  zh: r[2],
  cat: r[3],
  catLabel: r[4],
}));

export const VOCAB_CATEGORIES: {
  key: VocabCategoryKey;
  label: string;
  count: number;
}[] = [
  { key: 'all', label: '全部', count: 700 },
  { key: 'greeting', label: '日常問候', count: 100 },
  { key: 'food', label: '飲食咖啡', count: 140 },
  { key: 'travel', label: '交通問路', count: 120 },
  { key: 'shopping', label: '購物結帳', count: 110 },
  { key: 'time', label: '數字時間', count: 100 },
  { key: 'life', label: '生活常用', count: 130 },
];
