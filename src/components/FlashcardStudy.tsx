import React, { useEffect, useState } from 'react';
import { COURSE_UNITS } from '../data/courses';
import { FlashcardItem, UnitKey } from '../types/malbit';
import { speakKorean } from '../utils/speech';
import { FocusedViewHeader } from './FocusedViewHeader';
import { MaterialIcon } from './MaterialIcon';

interface FlashcardStudyProps {
  unitKey: UnitKey;
  bookmarkedCards: Record<string, boolean>;
  onToggleBookmark: (hangul: string) => void;
  onMarkCardStudied: (unitKey: UnitKey, hangul: string) => void;
  onBack: () => void;
  onGoHome: () => void;
  onStartQuiz: () => void;
}

export const FlashcardStudy: React.FC<FlashcardStudyProps> = ({
  unitKey,
  bookmarkedCards,
  onToggleBookmark,
  onMarkCardStudied,
  onBack,
  onGoHome,
  onStartQuiz,
}) => {
  const unit = COURSE_UNITS.find((u) => u.key === unitKey) ?? COURSE_UNITS[1];
  const [queue, setQueue] = useState<FlashcardItem[]>(() => unit.cards.slice());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [meaningVisible, setMeaningVisible] = useState(true);
  const [speakPulse, setSpeakPulse] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setQueue(unit.cards.slice());
    setCurrentIndex(0);
    setMeaningVisible(true);
    setCompleted(false);
  }, [unit]);

  const total = Math.max(1, queue.length);
  const currentCard = queue[currentIndex] ?? unit.cards[0];
  const step = completed ? total : currentIndex + 1;
  const progressPct = Math.min(100, (step / total) * 100);
  const isBookmarked = currentCard ? Boolean(bookmarkedCards[currentCard.hangul]) : false;

  const handleSpeak = () => {
    if (!currentCard) return;
    setSpeakPulse(true);
    setTimeout(() => setSpeakPulse(false), 350);
    speakKorean(currentCard.hangul);
  };

  const handleAgain = () => {
    if (!currentCard) return;
    setQueue((prev) => {
      const next = prev.slice();
      const insertAt = Math.min(currentIndex + 3, next.length);
      next.splice(insertAt, 0, currentCard);
      return next;
    });
    setCurrentIndex((prev) => prev + 1);
  };

  const handleKnow = () => {
    if (!currentCard) return;
    onMarkCardStudied(unit.key, currentCard.hangul);
    if (currentIndex + 1 >= queue.length) {
      setCompleted(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setQueue(unit.cards.slice());
    setCurrentIndex(0);
    setMeaningVisible(true);
    setCompleted(false);
  };

  return (
    <div className="min-h-screen max-w-md mx-auto lg:max-w-2xl bg-light-surface flex flex-col justify-between">
      <FocusedViewHeader
        eyebrow={`${unit.unitNumber} · ${step} / ${total}`}
        title={unit.title}
        backAriaLabel="返回課程"
        onBack={onBack}
        onGoHome={onGoHome}
        progressPct={progressPct}
      />

      {completed ? (
        <main className="px-page-margin py-gutter-xl flex-1 flex flex-col justify-center gap-gutter-xl">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm">
              <MaterialIcon name="check_circle" className="text-title-md" />
              <span>字卡練習完成</span>
            </span>

            <h2 className="font-headline text-headline-lg text-light-on-surface">
              {unit.title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              太棒了，珮嘉！你已經完成本單元的 {unit.cards.length} 張單字卡片練習。
            </p>

            <div className="w-full grid grid-cols-2 gap-gutter-md pt-gutter-md">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm whitespace-nowrap bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-sm sm:px-gutter-lg py-gutter-md rounded-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
              >
                <MaterialIcon name="replay" className="text-title-md shrink-0" />
                <span>再複習一輪</span>
              </button>

              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm whitespace-nowrap bg-light-primary text-light-on-primary px-gutter-sm sm:px-gutter-lg py-gutter-md rounded-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container"
              >
                <MaterialIcon name="quiz" className="text-title-md shrink-0" />
                <span>隨堂小測驗</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onBack}
              className="mt-gutter-xs font-label text-label-sm text-light-primary hover:underline"
            >
              返回課程列表
            </button>
          </article>
        </main>
      ) : (
        <>
          <main className="px-page-margin py-gutter-lg flex-1 flex flex-col justify-center gap-gutter-lg">
            {currentCard && (
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-xl min-h-[340px] sm:min-h-[420px]">
                {/* Card Top Row */}
                <header className="flex items-center justify-between gap-gutter-sm">
                  <span
                    role="status"
                    className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-primary"
                  >
                    <span className="font-label text-label-sm">{currentCard.category}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(currentCard.hangul)}
                    aria-label={isBookmarked ? '取消收藏單字卡' : '收藏單字卡'}
                    aria-pressed={isBookmarked}
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 ${
                      isBookmarked
                        ? 'bg-light-surface-variant border-light-primary text-light-primary'
                        : 'bg-light-surface-container-lowest border-light-outline-variant text-light-primary hover:bg-light-surface-variant'
                    }`}
                  >
                    <MaterialIcon
                      name="bookmark"
                      filled={isBookmarked}
                      className="text-headline-md"
                    />
                  </button>
                </header>

                {/* Card Center: Hangul + Romanization + Audio */}
                <div className="flex flex-col items-center text-center gap-gutter-md py-gutter-md">
                  <p className="font-hangul text-hangul-hero text-light-on-surface" lang="ko">
                    {currentCard.hangul}
                  </p>
                  <p className="font-display text-body-md text-light-on-surface-variant">
                    {currentCard.roman}
                  </p>

                  <button
                    type="button"
                    onClick={handleSpeak}
                    aria-label="播放韓文發音"
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-light-primary border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 ${
                      speakPulse ? 'bg-light-surface-variant' : 'bg-light-surface-container-lowest'
                    }`}
                  >
                    <MaterialIcon name="volume_up" className="text-headline-md" />
                  </button>
                </div>

                {/* Card Bottom: Revealed Meaning & Example Sentence */}
                {meaningVisible ? (
                  <div className="pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
                    <div className="flex items-baseline justify-between gap-gutter-sm">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        中文釋義
                      </span>
                      <span className="font-headline text-headline-md text-light-primary text-right">
                        {currentCard.meaning}
                      </span>
                    </div>

                    <div className="bg-light-surface-container-low rounded p-gutter-md flex items-center justify-between gap-gutter-md">
                      <div className="flex flex-col gap-gutter-xs min-w-0">
                        <p className="font-hangul text-body-md text-light-on-surface" lang="ko">
                          {currentCard.exampleKo}
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {currentCard.exampleZh}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakKorean(currentCard.exampleKo)}
                        aria-label="播放例句發音"
                        className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change"
                      >
                        <MaterialIcon name="volume_up" className="text-title-md" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="pt-gutter-lg border-t border-light-outline-variant flex items-center justify-center">
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      已隱藏中文釋義與例句，點擊下方可重新顯示
                    </p>
                  </div>
                )}
              </article>
            )}

            {/* Toggle Meaning */}
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setMeaningVisible((prev) => !prev)}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
              >
                <MaterialIcon
                  name={meaningVisible ? 'visibility_off' : 'visibility'}
                  className="text-title-md"
                />
                <span className="font-label text-label-sm">
                  {meaningVisible ? '隱藏釋義測試記憶' : '顯示中文與例句'}
                </span>
              </button>
            </div>
          </main>

          {/* Bottom Spaced-Repetition Action Bar */}
          <footer className="px-page-margin pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-gutter-md grid grid-cols-2 gap-gutter-md">
            <button
              type="button"
              onClick={handleAgain}
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-lg py-gutter-md rounded-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.98]"
            >
              <span className="font-label text-label-lg">再練一次</span>
            </button>

            <button
              type="button"
              onClick={handleKnow}
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded-md transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.98]"
            >
              <span className="font-label text-label-lg">我記住了</span>
            </button>
          </footer>
        </>
      )}
    </div>
  );
};
