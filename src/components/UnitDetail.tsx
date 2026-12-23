import React from 'react';
import { COURSE_UNITS } from '../data/courses';
import { UnitKey } from '../types/malbit';
import { speakKorean } from '../utils/speech';
import { FocusedViewHeader } from './FocusedViewHeader';
import { MaterialIcon } from './MaterialIcon';

interface UnitDetailProps {
  unitKey: UnitKey;
  studiedCards: Record<string, boolean>;
  progress: {
    pct: number;
    doneLessons: number;
    totalLessons: number;
    doneCards: number;
  };
  onBack: () => void;
  onGoHome: () => void;
  onStartFlashcards: (unitKey: UnitKey) => void;
  onStartUnitQuiz: () => void;
}

export const UnitDetail: React.FC<UnitDetailProps> = ({
  unitKey,
  studiedCards,
  progress,
  onBack,
  onGoHome,
  onStartFlashcards,
  onStartUnitQuiz,
}) => {
  const unit = COURSE_UNITS.find((u) => u.key === unitKey) ?? COURSE_UNITS[1];

  return (
    <div className="min-h-screen max-w-md mx-auto lg:max-w-2xl bg-light-surface flex flex-col">
      <FocusedViewHeader
        eyebrow={`${unit.unitNumber} · ${unit.categoryLabel}`}
        title={unit.title}
        backAriaLabel="返回課程"
        onBack={onBack}
        onGoHome={onGoHome}
      />

      <main className="px-page-margin pb-gutter-2xl flex-1 flex flex-col gap-gutter-xl">
        {/* Unit Overview Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm">
              {progress.pct >= 100 ? '已完成單元' : '進行中單元'}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              共 {unit.cards.length} 個核心詞彙 · {unit.durationPerLesson}
            </span>
          </div>

          {unit.previewPhrase && (
            <div className="bg-light-surface-container-low rounded p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-hangul text-title-md text-light-on-surface" lang="ko">
                  {unit.previewPhrase.hangul}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {unit.previewPhrase.meaning}
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakKorean(unit.previewPhrase!.hangul)}
                aria-label="播放主題例句發音"
                className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95"
              >
                <MaterialIcon name="volume_up" className="text-headline-md" />
              </button>
            </div>
          )}

          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                單元學習進度
              </span>
              <span className="font-display text-label-sm text-light-primary tabular-nums">
                已完成 {progress.doneCards} / {unit.totalLessons} 課 · {progress.pct}%
              </span>
            </div>
            <div className="w-full h-2 bg-light-surface-container rounded-full overflow-hidden">
              <div
                className="h-full bg-light-primary rounded-full transition-[width] duration-surface-enter"
                style={{ width: `${progress.pct}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md">
            <button
              type="button"
              onClick={() => onStartFlashcards(unit.key)}
              className="inline-flex items-center justify-center gap-gutter-xs whitespace-nowrap bg-light-primary text-light-on-primary px-gutter-sm sm:px-gutter-md py-gutter-md rounded-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.98]"
            >
              <MaterialIcon name="style" className="text-title-md shrink-0" />
              <span>單字卡練習</span>
            </button>

            <button
              type="button"
              onClick={onStartUnitQuiz}
              className="inline-flex items-center justify-center gap-gutter-xs whitespace-nowrap bg-light-surface-container-low border border-light-outline-variant text-light-on-surface px-gutter-sm sm:px-gutter-md py-gutter-md rounded-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.98]"
            >
              <MaterialIcon name="quiz" className="text-title-md shrink-0" />
              <span>單元測驗</span>
            </button>
          </div>
        </article>

        {/* Vocabulary & Phrase List */}
        <section aria-labelledby="unit-vocab-heading" className="flex flex-col gap-gutter-md">
          <h2 id="unit-vocab-heading" className="font-headline text-title-md text-light-on-surface">
            本單元重點詞彙與句型
          </h2>

          <div className="flex flex-col gap-gutter-sm">
            {unit.cards.map((card) => {
              const isStudied = Boolean(studiedCards[card.hangul]);
              return (
                <article
                  key={card.hangul}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <div className="flex items-center gap-gutter-sm flex-wrap">
                      <span className="font-hangul text-title-md text-light-on-surface" lang="ko">
                        {card.hangul}
                      </span>
                      <span className="font-display text-label-sm text-light-on-surface-variant">
                        {card.roman}
                      </span>
                      {isStudied && (
                        <span className="inline-flex items-center gap-0.5 px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm">
                          <MaterialIcon name="check" className="text-label-sm" />
                          <span>已練習</span>
                        </span>
                      )}
                    </div>
                    <p className="font-body text-body-md text-light-primary font-medium">
                      {card.meaning}
                    </p>
                    <p className="font-hangul text-body-sm text-light-on-surface-variant" lang="ko">
                      {card.exampleKo} · {card.exampleZh}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => speakKorean(card.hangul)}
                    aria-label={`播放 ${card.hangul} 發音`}
                    className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95"
                  >
                    <MaterialIcon name="volume_up" className="text-headline-md" />
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
