import { useCallback, useEffect, useMemo, useState } from 'react';
import { LearningStats, QuizRecord, UnitKey } from '../types/malbit';

const LAST_QUIZ_STORAGE_KEY = 'malbit_last_quiz_result';
const LEARNING_STATS_STORAGE_KEY = 'malbit_learning_stats';
const MASTERED_VOCAB_STORAGE_KEY = 'malbit_vocab_mastered';
const BOOKMARKED_CARDS_STORAGE_KEY = 'malbit_bookmarked_cards';

export function getDefaultLastQuizRecord(): QuizRecord {
  return {
    kind: 'vocab',
    title: '上次測驗紀錄',
    score: 9,
    total: 10,
    pct: 90,
    durationText: '3 分 12 秒',
    missed: [
      { ko: '영수증', rom: 'yeong-su-jeung', desc: '收據、發票 · 結帳常用詞彙' },
    ],
  };
}

export function getDefaultLearningStats(): LearningStats {
  return {
    quizCount: 12,
    totalQuestions: 120,
    totalCorrect: 106,
    extraSeconds: 0,
    extraMastered: 0,
    extraMissed: 0,
    unitStudied: {},
  };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeReadBooleanMap(key: string): Record<string, boolean> {
  const loaded = safeReadJson<unknown>(key, {});
  if (!isPlainObject(loaded)) return {};
  const result: Record<string, boolean> = {};
  Object.keys(loaded).forEach((k) => {
    if (loaded[k] === true) {
      result[k] = true;
    }
  });
  return result;
}

function safeWriteJson<T>(key: string, value: T): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {
    // Ignore quota/storage errors
  }
}

export function useMalbitState() {
  const [learningStats, setLearningStats] = useState<LearningStats>(() => {
    const defaults = getDefaultLearningStats();
    const loaded = safeReadJson<unknown>(LEARNING_STATS_STORAGE_KEY, null);
    if (!isPlainObject(loaded)) return defaults;

    const unitStudiedRaw = isPlainObject(loaded.unitStudied)
      ? loaded.unitStudied
      : {};
    const unitStudied: LearningStats['unitStudied'] = {};
    Object.keys(unitStudiedRaw).forEach((uk) => {
      const unitMap = unitStudiedRaw[uk];
      if (isPlainObject(unitMap)) {
        const cleanMap: Record<string, boolean> = {};
        Object.keys(unitMap).forEach((cardKey) => {
          if (unitMap[cardKey] === true) {
            cleanMap[cardKey] = true;
          }
        });
        unitStudied[uk as UnitKey] = cleanMap;
      }
    });

    const num = (val: unknown, fb: number) =>
      typeof val === 'number' && Number.isFinite(val) ? val : fb;

    return {
      quizCount: num(loaded.quizCount, defaults.quizCount),
      totalQuestions: num(loaded.totalQuestions, defaults.totalQuestions),
      totalCorrect: num(loaded.totalCorrect, defaults.totalCorrect),
      extraSeconds: num(loaded.extraSeconds, defaults.extraSeconds),
      extraMastered: num(loaded.extraMastered, defaults.extraMastered),
      extraMissed: num(loaded.extraMissed, defaults.extraMissed),
      unitStudied,
    };
  });

  const [lastQuizRecord, setLastQuizRecord] = useState<QuizRecord>(() => {
    const loaded = safeReadJson<unknown>(LAST_QUIZ_STORAGE_KEY, null);
    if (
      isPlainObject(loaded) &&
      typeof loaded.pct === 'number' &&
      Number.isFinite(loaded.pct) &&
      typeof loaded.total === 'number' &&
      Number.isFinite(loaded.total) &&
      typeof loaded.score === 'number' &&
      Number.isFinite(loaded.score) &&
      Array.isArray(loaded.missed)
    ) {
      return {
        kind: loaded.kind === 'listening' ? 'listening' : 'vocab',
        title: typeof loaded.title === 'string' ? loaded.title : '上次測驗紀錄',
        score: loaded.score,
        total: loaded.total,
        pct: loaded.pct,
        durationText:
          typeof loaded.durationText === 'string' ? loaded.durationText : '—',
        missed: loaded.missed.filter(
          (item): item is QuizRecord['missed'][number] =>
            isPlainObject(item) &&
            typeof item.ko === 'string' &&
            typeof item.desc === 'string',
        ).map((item) => ({
          ko: item.ko,
          rom: typeof item.rom === 'string' ? item.rom : '',
          desc: item.desc,
        })),
      };
    }
    return getDefaultLastQuizRecord();
  });

  const [masteredVocab, setMasteredVocab] = useState<Record<string, boolean>>(() =>
    safeReadBooleanMap(MASTERED_VOCAB_STORAGE_KEY),
  );

  const [bookmarkedCards, setBookmarkedCards] = useState<Record<string, boolean>>(() =>
    safeReadBooleanMap(BOOKMARKED_CARDS_STORAGE_KEY),
  );

  useEffect(() => {
    safeWriteJson(LEARNING_STATS_STORAGE_KEY, learningStats);
  }, [learningStats]);

  useEffect(() => {
    safeWriteJson(MASTERED_VOCAB_STORAGE_KEY, masteredVocab);
  }, [masteredVocab]);

  useEffect(() => {
    safeWriteJson(BOOKMARKED_CARDS_STORAGE_KEY, bookmarkedCards);
  }, [bookmarkedCards]);

  const markCardStudied = useCallback((unitKey: UnitKey, hangul: string) => {
    setLearningStats((prev) => {
      const prevUnit = prev.unitStudied[unitKey] ?? {};
      if (prevUnit[hangul]) return prev;
      return {
        ...prev,
        unitStudied: {
          ...prev.unitStudied,
          [unitKey]: {
            ...prevUnit,
            [hangul]: true,
          },
        },
      };
    });
  }, []);

  const recordQuizCompletion = useCallback((record: QuizRecord) => {
    setLastQuizRecord(record);
    safeWriteJson(LAST_QUIZ_STORAGE_KEY, {
      kind: record.kind,
      title: record.title,
      score: record.score,
      total: record.total,
      pct: record.pct,
      durationText: record.durationText,
      missed: record.missed,
    });

    setLearningStats((prev) => ({
      ...prev,
      quizCount: (prev.quizCount ?? 12) + 1,
      totalQuestions: (prev.totalQuestions ?? 120) + (record.total ?? 0),
      totalCorrect: (prev.totalCorrect ?? 106) + (record.score ?? 0),
      extraSeconds: (prev.extraSeconds ?? 0) + (record.elapsedSec ?? 0),
      extraMastered: (prev.extraMastered ?? 0) + (record.score ?? 0),
      extraMissed: (prev.extraMissed ?? 0) + record.missed.length,
    }));
  }, []);

  const toggleVocabMastered = useCallback((ko: string) => {
    setMasteredVocab((prev) => ({
      ...prev,
      [ko]: !prev[ko],
    }));
  }, []);

  const toggleCardBookmark = useCallback((hangul: string) => {
    setBookmarkedCards((prev) => ({
      ...prev,
      [hangul]: !prev[hangul],
    }));
  }, []);

  const derived = useMemo(() => {
    const vlCount = Object.keys(masteredVocab).filter((k) => masteredVocab[k]).length;
    const unitStudied = learningStats.unitStudied || {};
    let flashcardCount = 0;
    (Object.keys(unitStudied) as UnitKey[]).forEach((uk) => {
      const map = unitStudied[uk] || {};
      flashcardCount += Object.keys(map).filter((k) => map[k]).length;
    });

    const totalMins = 68 + Math.round((learningStats.extraSeconds || 0) / 60);
    const avgDaily = (totalMins / 7).toFixed(1);
    const deltaPct = Math.max(18, Math.round(((totalMins - 58) / 58) * 100));

    const masteredTotal = 148 + (learningStats.extraMastered || 0) + vlCount + flashcardCount;
    const weeklyAdded = 24 + (learningStats.extraMastered || 0) + vlCount + flashcardCount;

    const totalQ = Math.max(1, learningStats.totalQuestions || 120);
    const totalC = learningStats.totalCorrect || 106;
    const accPct = Math.round((totalC / totalQ) * 100);
    const quizCount = learningStats.quizCount || 12;
    const reviewCount = 12 + (learningStats.extraMissed || 0);

    const todayGoalReached = quizCount > 12;
    const todayMins = todayGoalReached
      ? Math.max(10, 7 + Math.max(3, Math.round((learningStats.extraSeconds || 0) / 60)))
      : 7;
    const todayPct = todayGoalReached ? 100 : 70;
    const sundayBarHeightPx = Math.min(96, 40 + Math.round((learningStats.extraSeconds || 0) / 60) * 4);

    const getUnitProgress = (unitKey: UnitKey) => {
      if (unitKey === 'unit01') {
        return { pct: 100, doneLessons: 5, totalLessons: 5, doneCards: 10 };
      }
      const studiedMap = unitStudied[unitKey] || {};
      const studiedCount = Object.keys(studiedMap).filter((k) => studiedMap[k]).length;
      const baseCards = unitKey === 'unit02' ? 6 : unitKey === 'unit03' ? 2 : 0;
      const doneCards = Math.min(10, baseCards + studiedCount);
      const pct = Math.round((doneCards / 10) * 100);
      const minLessons = unitKey === 'unit02' ? 3 : unitKey === 'unit03' ? 1 : 0;
      const doneLessons = Math.min(5, Math.max(minLessons, Math.round((pct / 100) * 5)));
      return { pct, doneLessons, totalLessons: 5, doneCards };
    };

    return {
      vlCount,
      flashcardCount,
      totalMins,
      avgDaily,
      deltaPct,
      masteredTotal,
      weeklyAdded,
      accPct,
      quizCount,
      reviewCount,
      todayGoalReached,
      todayMins,
      todayPct,
      sundayBarHeightPx,
      getUnitProgress,
    };
  }, [learningStats, masteredVocab]);

  return {
    learningStats,
    lastQuizRecord,
    masteredVocab,
    bookmarkedCards,
    derived,
    markCardStudied,
    recordQuizCompletion,
    toggleVocabMastered,
    toggleCardBookmark,
  };
}
