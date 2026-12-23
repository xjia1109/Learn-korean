import React, { useEffect, useRef, useState } from 'react';
import { ListeningQuestion, MissedWord, QuizRecord } from '../types/malbit';
import { formatDurationZh, speakKorean } from '../utils/speech';
import { FocusedViewHeader } from './FocusedViewHeader';
import { MaterialIcon } from './MaterialIcon';

interface ListeningQuizProps {
  title: string;
  questions: ListeningQuestion[];
  isCustom: boolean;
  onBack: () => void;
  onGoHome: () => void;
  onComplete: (record: QuizRecord) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const ListeningQuiz: React.FC<ListeningQuizProps> = ({
  title,
  questions,
  isCustom,
  onBack,
  onGoHome,
  onComplete,
}) => {
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<MissedWord[]>([]);
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    setQIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setMissed([]);
    startTimeRef.current = Date.now();
  }, [questions, title]);

  const current = questions[qIndex] ?? questions[0];
  const total = Math.max(1, questions.length);
  const progressPct = ((qIndex + 1) / total) * 100;
  const isLast = qIndex + 1 >= total;

  const handlePrimaryAction = () => {
    if (!current) return;

    if (!checked) {
      if (selected === null) return;
      setChecked(true);
      if (selected === current.correct) {
        setScore((prev) => prev + 1);
      } else {
        setMissed((prev) => [
          ...prev,
          {
            ko: current.hangul,
            rom: '',
            desc: current.note,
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
        kind: 'listening',
        title,
        score,
        total,
        pct,
        elapsedSec,
        durationText: formatDurationZh(elapsedSec),
        missed,
        customListeningItems: isCustom ? questions : undefined,
      });
    } else {
      setQIndex((prev) => prev + 1);
      setSelected(null);
      setChecked(false);
    }
  };

  if (!current) return null;

  const isCorrect = selected === current.correct;

  return (
    <div className="min-h-screen max-w-md mx-auto lg:max-w-2xl bg-light-surface flex flex-col justify-between">
      <FocusedViewHeader
        eyebrow={`${isCustom ? '精選測驗' : '每日測驗'} · ${qIndex + 1} / ${total}`}
        title={title}
        backAriaLabel="結束測驗"
        onBack={onBack}
        onGoHome={onGoHome}
        progressPct={progressPct}
      />

      <main className="px-page-margin py-gutter-md flex-1 flex flex-col gap-gutter-xl">
        {/* Question Prompt Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span
              role="status"
              className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-primary"
            >
              <span className="font-label text-label-sm">語意選擇題</span>
            </span>

            <button
              type="button"
              onClick={() => speakKorean(current.hangul)}
              aria-label="播放題目發音"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95"
            >
              <MaterialIcon name="volume_up" className="text-headline-md" />
            </button>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <p className="font-hangul text-hangul-hero text-light-on-surface" lang="ko">
              {current.hangul}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              請選出這句韓文在旅行會話中的正確中文意思：
            </p>
          </div>
        </article>

        {/* Answer Options */}
        <section aria-label="測驗選項" className="flex flex-col gap-gutter-md">
          {current.options.map((optText, idx) => {
            const isSelected = idx === selected;
            const isCorrectOption = idx === current.correct;

            let cardStyle =
              'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low';
            let letterStyle = 'bg-light-surface-container text-light-on-surface-variant';
            let statusIcon: React.ReactNode = null;

            if (!checked && isSelected) {
              cardStyle = 'border-light-primary bg-light-surface-variant';
              letterStyle = 'bg-light-primary text-light-on-primary';
            } else if (checked) {
              if (isCorrectOption) {
                cardStyle = 'border-success bg-light-surface-variant';
                letterStyle = 'bg-success text-on-success';
                statusIcon = (
                  <MaterialIcon name="check_circle" className="text-title-md text-success shrink-0" />
                );
              } else if (isSelected && !isCorrectOption) {
                cardStyle = 'border-light-error bg-light-error-container';
                letterStyle = 'bg-light-error text-light-on-error';
                statusIcon = (
                  <MaterialIcon name="error" className="text-title-md text-light-error shrink-0" />
                );
              }
            }

            return (
              <button
                key={`${qIndex}-${idx}`}
                type="button"
                disabled={checked}
                onClick={() => setSelected(idx)}
                className={`w-full text-left border rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${cardStyle}`}
              >
                <div className="flex items-center gap-gutter-md">
                  <span
                    className={`w-7 h-7 rounded-full font-display text-label-sm inline-flex items-center justify-center shrink-0 ${letterStyle}`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    {optText}
                  </span>
                </div>
                {statusIcon}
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
