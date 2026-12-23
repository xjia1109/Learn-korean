import React, { useEffect, useRef, useState } from 'react';
import { MissedWord, QuizRecord, VocabQuizQuestion } from '../types/malbit';
import { formatDurationZh, speakKorean } from '../utils/speech';
import { FocusedViewHeader } from './FocusedViewHeader';
import { MaterialIcon } from './MaterialIcon';

interface VocabQuizProps {
  title: string;
  questions: VocabQuizQuestion[];
  isCustom: boolean;
  onBack: () => void;
  onGoHome: () => void;
  onComplete: (record: QuizRecord) => void;
}

export const VocabQuiz: React.FC<VocabQuizProps> = ({
  title,
  questions,
  isCustom,
  onBack,
  onGoHome,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<MissedWord[]>([]);
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    setIdx(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setMissed([]);
    startTimeRef.current = Date.now();
  }, [questions, title]);

  const current = questions[idx] ?? questions[0];
  const total = Math.max(1, questions.length);
  const progressPct = ((idx + 1) / total) * 100;
  const isLast = idx + 1 >= total;

  const handlePrimaryAction = () => {
    if (!current) return;

    if (!checked) {
      if (selected === null) return;
      setChecked(true);
      if (selected === current.correct) {
        setScore((prev) => prev + 1);
      } else {
        const correctOpt = current.options[current.correct];
        setMissed((prev) => [
          ...prev,
          {
            ko: correctOpt.ko,
            rom: correctOpt.rom,
            desc: `${current.meaning} · ${current.note}`,
          },
        ]);
      }
      return;
    }

    if (isLast) {
      const elapsedSec = Math.max(
        10,
        Math.round((Date.now() - startTimeRef.current) / 1000),
      );
      const pct = Math.round((score / total) * 100);
      onComplete({
        kind: 'vocab',
        title,
        score,
        total,
        pct,
        elapsedSec,
        durationText: formatDurationZh(elapsedSec),
        missed,
        customVocabItems: isCustom ? questions : undefined,
      });
    } else {
      setIdx((prev) => prev + 1);
      setSelected(null);
      setChecked(false);
    }
  };

  if (!current) return null;

  const isCorrect = selected === current.correct;
  const correctOpt = current.options[current.correct];

  return (
    <div className="min-h-screen max-w-md mx-auto lg:max-w-2xl bg-light-surface flex flex-col justify-between">
      <FocusedViewHeader
        eyebrow={`${isCustom ? '主題測驗' : '單元 02'} · ${idx + 1} / ${total}`}
        title={title}
        backAriaLabel="結束單字測驗"
        onBack={onBack}
        onGoHome={onGoHome}
        progressPct={progressPct}
      />

      <main className="px-page-margin py-gutter-md flex-1 flex flex-col justify-center gap-gutter-xl">
        {/* Prompt Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span
              role="status"
              className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-primary"
            >
              <span className="font-label text-label-sm">詞彙配對</span>
            </span>

            <button
              type="button"
              onClick={() => speakKorean(correctOpt.ko)}
              aria-label="播放正確單字發音"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95"
            >
              <MaterialIcon name="volume_up" className="text-headline-md" />
            </button>
          </div>

          <div className="flex flex-col gap-gutter-xs py-gutter-sm">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              請選出對應的韓文單字
            </span>
            <p className="font-headline text-headline-lg text-light-on-surface">
              {current.meaning}
            </p>
          </div>
        </article>

        {/* 2x2 Hangul Word Option Cards */}
        <section aria-label="韓文單字選項" className="grid grid-cols-2 gap-gutter-md items-stretch">
          {current.options.map((opt, optIdx) => {
            const isSelected = optIdx === selected;
            const isCorrectOption = optIdx === current.correct;

            let cardStyle =
              'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low';

            if (!checked && isSelected) {
              cardStyle = 'border-light-primary bg-light-surface-variant';
            } else if (checked) {
              if (isCorrectOption) {
                cardStyle = 'border-success bg-light-surface-variant';
              } else if (isSelected && !isCorrectOption) {
                cardStyle = 'border-light-error bg-light-error-container';
              }
            }

            return (
              <button
                key={`${idx}-${opt.ko}-${optIdx}`}
                type="button"
                disabled={checked}
                onClick={() => setSelected(optIdx)}
                className={`h-full border rounded-md p-gutter-lg flex flex-col items-center justify-center gap-gutter-xs text-center transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${cardStyle}`}
              >
                <span className="font-hangul text-headline-md text-light-on-surface" lang="ko">
                  {opt.ko}
                </span>
                <span className="font-display text-label-sm text-light-on-surface-variant">
                  {opt.rom}
                </span>
              </button>
            );
          })}
        </section>

        {/* Inline Feedback Banner */}
        {checked && (
          <div
            role="status"
            className="rounded-md p-gutter-md border border-light-outline-variant bg-light-surface-container-low flex items-start gap-gutter-sm"
          >
            <MaterialIcon
              name={isCorrect ? 'check_circle' : 'error'}
              className={`text-headline-md shrink-0 ${
                isCorrect ? 'text-success' : 'text-light-error'
              }`}
            />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-on-surface">
                {isCorrect ? '答對了！' : '再記一下喔'}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {current.note}
              </span>
            </div>
          </div>
        )}
      </main>

      <footer className="px-page-margin pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-gutter-md">
        <button
          type="button"
          disabled={!checked && selected === null}
          onClick={handlePrimaryAction}
          className="w-full inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md rounded-md transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-light-primary"
        >
          <span className="font-label text-label-lg">
            {!checked ? (selected === null ? '請先選擇一個答案' : '確認答案') : isLast ? '查看測驗結果' : '下一題'}
          </span>
        </button>
      </footer>
    </div>
  );
};
