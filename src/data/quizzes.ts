import {
  ListeningQuestion,
  VocabQuizQuestion,
  VocabWord,
} from '../types/malbit';
import { HANGUL_CONSONANTS, HANGUL_VOWELS } from './hangul';
import { VOCAB_LIBRARY } from './vocabLibrary';

export const DEFAULT_LISTENING_QUESTIONS: ListeningQuestion[] = [
  {
    hangul: '포장으로 해 주세요.',
    options: ['請幫我做外帶', '請問洗手間在哪裡', '請給我一杯冰水', '請問可以刷卡嗎'],
    correct: 0,
    note: '「포장」就是外帶、打包的意思。',
  },
  {
    hangul: '지하철역이 어디예요?',
    options: ['公車站在哪裡', '地鐵站在哪裡', '出口在這邊嗎', '請問要搭幾號線'],
    correct: 1,
    note: '「지하철역」指地鐵站，「어디예요?」是在哪裡。',
  },
  {
    hangul: '영수증 필요하세요?',
    options: ['需要塑膠袋嗎', '需要集點嗎', '請問需要收據嗎', '要幫您加熱嗎'],
    correct: 2,
    note: '「영수증」是收據或發票。',
  },
  {
    hangul: '카드 결제 되나요?',
    options: ['可以退稅嗎', '有提供 Wi-Fi 嗎', '可以分開結帳嗎', '請問可以刷卡嗎'],
    correct: 3,
    note: '「카드 결제」是刷卡付款，「되나요?」詢問是否可以。',
  },
  {
    hangul: '화장실이 어디에 있어요?',
    options: ['請問洗手間在哪裡', '請問電梯在哪裡', '請問售票處在哪裡', '請問行李寄放處在哪裡'],
    correct: 0,
    note: '「화장실」是洗手間，「어디에 있어요?」是「在哪裡」。',
  },
  {
    hangul: '얼마예요?',
    options: ['幾點關門', '請問多少錢', '有折扣嗎', '還要等多久'],
    correct: 1,
    note: '「얼마예요?」是購物與點餐最實用的「多少錢？」。',
  },
  {
    hangul: '덜 맵게 해 주세요.',
    options: ['請不要加冰塊', '請給我多一點', '請幫我做微辣就好', '請不要加香菜'],
    correct: 2,
    note: '「덜 맵게」意思是「辣度減輕一點（不要太辣）」。',
  },
  {
    hangul: '여기에서 내려 주세요.',
    options: ['請載我到機場', '請開快一點', '請問車資多少', '請讓我在這裡下車'],
    correct: 3,
    note: '搭計程車時，「내려 주세요」表示「請讓我下車」。',
  },
  {
    hangul: '체크인하고 싶어요.',
    options: ['我想辦理入住', '我想辦理退房', '我想寄放行李', '我想延長住宿'],
    correct: 0,
    note: '「체크인」是 Check-in（辦理入住），「-고 싶어요」是想要。',
  },
  {
    hangul: '이거 새 걸로 주세요.',
    options: ['這個可以試穿嗎', '請給我一個新的', '這個有別的顏色嗎', '請幫我包裝起來'],
    correct: 1,
    note: '「새 것（새 걸로）」指的是全新的商品。',
  },
  {
    hangul: '사진 좀 찍어 주실 수 있어요?',
    options: ['這裡可以拍照嗎', '可以幫我寄明信片嗎', '可以幫我拍張照嗎', '可以借我充電線嗎'],
    correct: 2,
    note: '「사진 찍어 주다」是幫忙拍照，「-실 수 있어요?」禮貌詢問可以嗎。',
  },
  {
    hangul: '물 좀 더 주세요.',
    options: ['請給我菜單', '請幫我結帳', '請給我衛生紙', '請再給我一些水'],
    correct: 3,
    note: '「물」是水，「좀 더 주세요」是請再給一些。',
  },
  {
    hangul: '몇 시까지 해요?',
    options: ['請問營業到幾點', '請問幾點開始', '請問要排隊嗎', '請問今天有開嗎'],
    correct: 0,
    note: '「몇 시까지」是到幾點，「해요?」在這裡指營業。',
  },
  {
    hangul: '면세 되나요?',
    options: ['可以試吃嗎', '請問可以免稅嗎', '有中文菜單嗎', '可以刷交通卡嗎'],
    correct: 1,
    note: '「면세」是免稅的意思，逛街結帳時很常用。',
  },
  {
    hangul: '여기서 공항까지 얼마나 걸려요?',
    options: ['機場巴士在哪裡搭', '這裡離地鐵站遠嗎', '從這裡到機場要多久', '請問幾號登機門'],
    correct: 2,
    note: '「얼마나 걸려요?」用於詢問交通或辦事需要花多少時間。',
  },
];

export const DEFAULT_VOCAB_QUIZ_ITEMS: VocabQuizQuestion[] = [
  {
    meaning: '外帶、打包',
    options: [
      { ko: '포장', rom: 'po-jang' },
      { ko: '주문', rom: 'ju-mun' },
      { ko: '영수증', rom: 'yeong-su-jeung' },
      { ko: '메뉴', rom: 'me-nyu' },
    ],
    correct: 0,
    note: '「포장」指外帶、打包；點外帶時可說「포장으로 해 주세요.」。',
  },
  {
    meaning: '收據、發票',
    options: [
      { ko: '계산', rom: 'gye-san' },
      { ko: '영수증', rom: 'yeong-su-jeung' },
      { ko: '카드', rom: 'ka-deu' },
      { ko: '현금', rom: 'hyeon-geum' },
    ],
    correct: 1,
    note: '「영수증」是收據或發票，結帳時店員常問「영수증 필요하세요?」。',
  },
  {
    meaning: '地鐵站',
    options: [
      { ko: '공항', rom: 'gong-hang' },
      { ko: '버스', rom: 'beo-seu' },
      { ko: '지하철역', rom: 'ji-ha-cheol-yeok' },
      { ko: '출구', rom: 'chul-gu' },
    ],
    correct: 2,
    note: '「지하철」是地鐵，「역」是車站，合起來就是地鐵站。',
  },
  {
    meaning: '洗手間',
    options: [
      { ko: '엘리베이터', rom: 'el-li-be-i-teo' },
      { ko: '안내소', rom: 'an-nae-so' },
      { ko: '매표소', rom: 'mae-pyo-so' },
      { ko: '화장실', rom: 'hwa-jang-sil' },
    ],
    correct: 3,
    note: '「화장실」是洗手間，問路時常搭配「어디예요?」。',
  },
  {
    meaning: '點餐',
    options: [
      { ko: '주문', rom: 'ju-mun' },
      { ko: '포장', rom: 'po-jang' },
      { ko: '할인', rom: 'hal-in' },
      { ko: '예약', rom: 'ye-yak' },
    ],
    correct: 0,
    note: '「주문」是點餐、下單，「주문하시겠어요?」就是「請問要點餐了嗎？」。',
  },
  {
    meaning: '出口',
    options: [
      { ko: '입구', rom: 'ip-gu' },
      { ko: '출구', rom: 'chul-gu' },
      { ko: '환승', rom: 'hwan-seung' },
      { ko: '정류장', rom: 'jeong-nyu-jang' },
    ],
    correct: 1,
    note: '「출구」是出口，「입구」是入口；地鐵站常說「몇 번 출구」。',
  },
  {
    meaning: '結帳',
    options: [
      { ko: '환불', rom: 'hwan-bul' },
      { ko: '교환', rom: 'gyo-hwan' },
      { ko: '계산', rom: 'gye-san' },
      { ko: '면세', rom: 'myeon-se' },
    ],
    correct: 2,
    note: '「계산」是結帳、計算，「계산해 주세요」就是「請幫我結帳」。',
  },
  {
    meaning: '免稅',
    options: [
      { ko: '세금', rom: 'se-geum' },
      { ko: '현금', rom: 'hyeon-geum' },
      { ko: '가격', rom: 'ga-gyeok' },
      { ko: '면세', rom: 'myeon-se' },
    ],
    correct: 3,
    note: '「면세」是免稅的意思，購物時可問「면세 되나요?」。',
  },
  {
    meaning: '行李',
    options: [
      { ko: '짐', rom: 'jim' },
      { ko: '여권', rom: 'yeo-gwon' },
      { ko: '표', rom: 'pyo' },
      { ko: '지도', rom: 'ji-do' },
    ],
    correct: 0,
    note: '「짐」是行李；寄放行李可說「짐을 맡길 수 있나요?」。',
  },
  {
    meaning: '推薦',
    options: [
      { ko: '인기', rom: 'in-gi' },
      { ko: '추천', rom: 'chu-cheon' },
      { ko: '맛있다', rom: 'ma-sit-da' },
      { ko: '맵다', rom: 'maep-da' },
    ],
    correct: 1,
    note: '「추천」是推薦的意思，「추천해 주세요」即「請推薦給我」。',
  },
];

function pickRandomItems<T>(arr: T[], count: number): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.slice(0, count);
}

export function buildHangulQuizQuestions(): ListeningQuestion[] {
  const pool = [...HANGUL_CONSONANTS, ...HANGUL_VOWELS];
  const targets = pickRandomItems(pool, 10);
  return targets.map((t) => {
    const distractors = pickRandomItems(
      pool.filter((x) => x.ch !== t.ch),
      3,
    );
    const choices = pickRandomItems([t, ...distractors], 4);
    return {
      hangul: t.speak,
      options: choices.map((c) => `${c.ch}（${c.roman}）`),
      correct: choices.indexOf(t),
      note: `「${t.ch}」發音為 ${t.roman}，${t.tip}`,
    };
  });
}

export function buildVocabToZhQuestions(
  pool: VocabWord[] = VOCAB_LIBRARY,
  count = 10,
): ListeningQuestion[] {
  const targets = pickRandomItems(pool, count);
  return targets.map((t) => {
    const distractors = pickRandomItems(
      VOCAB_LIBRARY.filter((x) => x.ko !== t.ko),
      3,
    );
    const choices = pickRandomItems([t, ...distractors], 4);
    return {
      hangul: t.ko,
      options: choices.map((c) => c.zh),
      correct: choices.indexOf(t),
      note: `「${t.ko}」（${t.roman}）的意思是「${t.zh}」。`,
    };
  });
}

export function buildZhToVocabQuestions(
  pool: VocabWord[] = VOCAB_LIBRARY,
  count = 10,
): VocabQuizQuestion[] {
  const targets = pickRandomItems(pool, count);
  return targets.map((t) => {
    const distractors = pickRandomItems(
      VOCAB_LIBRARY.filter((x) => x.ko !== t.ko),
      3,
    );
    const choices = pickRandomItems([t, ...distractors], 4);
    return {
      meaning: t.zh,
      options: choices.map((c) => ({ ko: c.ko, rom: c.roman })),
      correct: choices.indexOf(t),
      note: `「${t.zh}」的韓文是「${t.ko}」（${t.roman}）。`,
    };
  });
}

export function buildTravelQuizQuestions(): VocabQuizQuestion[] {
  const travelPool = VOCAB_LIBRARY.filter(
    (x) => x.cat === 'travel' || x.cat === 'food' || x.cat === 'shopping',
  );
  return buildZhToVocabQuestions(travelPool, 10);
}
