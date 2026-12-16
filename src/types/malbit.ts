export type MainTab = 'home' | 'lessons' | 'quiz' | 'progress';

export type SubView =
  | { type: 'tab' }
  | { type: 'hangul'; returnTab: MainTab }
  | { type: 'unitDetail'; unitKey: UnitKey; returnTab: MainTab }
  | { type: 'study'; unitKey: UnitKey; returnTab: MainTab }
  | {
      type: 'listeningQuiz';
      title: string;
      questions: ListeningQuestion[];
      isCustom: boolean;
      returnTab: MainTab;
    }
  | {
      type: 'vocabQuiz';
      title: string;
      questions: VocabQuizQuestion[];
      isCustom: boolean;
      returnTab: MainTab;
    }
  | { type: 'quizResult'; returnTab: MainTab }
  | { type: 'vocabLibrary'; returnTab: MainTab };

export type UnitKey =
  | 'unit01'
  | 'unit02'
  | 'unit03'
  | 'unit04'
  | 'unit05'
  | 'unit06'
  | 'unit07'
  | 'unit08'
  | 'unit09'
  | 'unit10';

export interface HangulChar {
  ch: string;
  roman: string;
  name: string;
  speak: string;
  tip: string;
}

export interface FlashcardItem {
  category: string;
  hangul: string;
  roman: string;
  meaning: string;
  exampleKo: string;
  exampleZh: string;
}

export interface CourseUnit {
  key: UnitKey;
  unitNumber: string;
  category: 'pronunciation' | 'travel';
  categoryLabel: string;
  title: string;
  shortTitle: string;
  durationPerLesson: string;
  baseDone: number;
  totalLessons: number;
  baseStatus: 'completed' | 'active' | 'in_progress' | 'not_started';
  previewPhrase?: {
    hangul: string;
    meaning: string;
  };
  cards: FlashcardItem[];
}

export interface ListeningQuestion {
  hangul: string;
  options: string[];
  correct: number;
  note: string;
}

export interface VocabOption {
  ko: string;
  rom: string;
}

export interface VocabQuizQuestion {
  meaning: string;
  options: VocabOption[];
  correct: number;
  note: string;
}

export type VocabCategoryKey =
  | 'all'
  | 'greeting'
  | 'food'
  | 'travel'
  | 'shopping'
  | 'time'
  | 'life';

export interface VocabWord {
  ko: string;
  roman: string;
  zh: string;
  cat: Exclude<VocabCategoryKey, 'all'>;
  catLabel: string;
}

export interface MissedWord {
  ko: string;
  rom: string;
  desc: string;
}

export interface QuizRecord {
  kind: 'listening' | 'vocab';
  title: string;
  score: number;
  total: number;
  pct: number;
  elapsedSec?: number;
  durationText: string;
  missed: MissedWord[];
  customListeningItems?: ListeningQuestion[];
  customVocabItems?: VocabQuizQuestion[];
}

export interface LearningStats {
  quizCount: number;
  totalQuestions: number;
  totalCorrect: number;
  extraSeconds: number;
  extraMastered: number;
  extraMissed: number;
  unitStudied: Partial<Record<UnitKey, Record<string, boolean>>>;
}
