import { HangulChar } from '../types/malbit';

export const HANGUL_CONSONANTS: HangulChar[] = [
  { ch: 'ㄱ', roman: 'g / k', name: '기역', speak: '가', tip: '字首時輕讀似「ㄎ/ㄍ」，字中濁化似「ㄍ」' },
  { ch: 'ㄴ', roman: 'n', name: '니은', speak: '나', tip: '舌尖輕抵上齒齦，發音近似注音「ㄋ」' },
  { ch: 'ㄷ', roman: 'd / t', name: '디귿', speak: '다', tip: '字首輕讀似「ㄊ/ㄉ」，字中濁化似「ㄉ」' },
  { ch: 'ㄹ', roman: 'r / l', name: '리을', speak: '라', tip: '在母音間輕彈舌似「r」，字尾似「l」' },
  { ch: 'ㅁ', roman: 'm', name: '미음', speak: '마', tip: '雙唇輕閉鼻音，發音近似注音「ㄇ」' },
  { ch: 'ㅂ', roman: 'b / p', name: '비읍', speak: '바', tip: '字首輕讀似「ㄆ/ㄅ」，字中濁化似「ㄅ」' },
  { ch: 'ㅅ', roman: 's', name: '시옷', speak: '사', tip: '輕送氣擦音，遇「ㅣ」時近似注音「ㄒ」' },
  { ch: 'ㅇ', roman: 'ng / -', name: '이응', speak: '아', tip: '在字首不發音，在字尾（終聲）發「ng」' },
  { ch: 'ㅈ', roman: 'j', name: '지읒', speak: '자', tip: '舌面輕抵硬顎，近似不送氣「ㄐ/ㄓ」' },
  { ch: 'ㅊ', roman: 'ch', name: '치읓', speak: '차', tip: '「ㅈ」的強送氣音，近似「ㄑ/ㄔ」' },
  { ch: 'ㅋ', roman: 'k', name: '키읔', speak: '카', tip: '「ㄱ」的強送氣音，明確送氣似「ㄎ」' },
  { ch: 'ㅌ', roman: 't', name: '티읕', speak: '타', tip: '「ㄷ」的強送氣音，明確送氣似「ㄊ」' },
  { ch: 'ㅍ', roman: 'p', name: '피읖', speak: '파', tip: '「ㅂ」的強送氣音，明確送氣似「ㄆ」' },
  { ch: 'ㅎ', roman: 'h', name: '히읗', speak: '하', tip: '喉部輕吐氣，發音近似注音「ㄏ」' },
];

export const HANGUL_VOWELS: HangulChar[] = [
  { ch: 'ㅏ', roman: 'a', name: '아', speak: '아', tip: '嘴巴自然張大，近似注音「ㄚ」' },
  { ch: 'ㅑ', roman: 'ya', name: '야', speak: '야', tip: '「ㅣ」滑向「ㅏ」，近似「ㄧㄚ」' },
  { ch: 'ㅓ', roman: 'eo', name: '어', speak: '어', tip: '口型較「ㅏ」略圓且放鬆，近似「ㄛ」' },
  { ch: 'ㅕ', roman: 'yeo', name: '여', speak: '여', tip: '「ㅣ」滑向「ㅓ」，近似「ㄧㄛ」' },
  { ch: 'ㅗ', roman: 'o', name: '오', speak: '오', tip: '雙唇向前突出成圓形，近似「ㄡ」' },
  { ch: 'ㅛ', roman: 'yo', name: '요', speak: '요', tip: '「ㅣ」滑向「ㅗ」，近似「ㄧㄡ」' },
  { ch: 'ㅜ', roman: 'u', name: '우', speak: '우', tip: '雙唇噘圓，發音近似注音「ㄨ」' },
  { ch: 'ㅠ', roman: 'yu', name: '유', speak: '유', tip: '「ㅣ」滑向「ㅜ」，近似「ㄧㄨ」' },
  { ch: 'ㅡ', roman: 'eu', name: '으', speak: '으', tip: '嘴角向兩側平拉，不圓唇發音' },
  { ch: 'ㅣ', roman: 'i', name: '이', speak: '이', tip: '嘴角向兩側拉開，近似注音「ㄧ」' },
];
