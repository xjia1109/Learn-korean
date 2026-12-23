import React from 'react';
import { QuizRecord } from '../types/malbit';
import { speakKorean } from '../utils/speech';
import { FocusedViewHeader } from './FocusedViewHeader';
import { MaterialIcon } from './MaterialIcon';

interface QuizResultProps {
  record: QuizRecord;
  returnLabel: string;
  onRetry: () => void;
  onBack: () => void;
  onGoHome: () => void;
}

export const QuizResult: React.FC<QuizResultProps> = ({
  record,
  returnLabel,
  onRetry,
  onBack,
  onGoHome,
}) => {
  const goalPassed = record.pct >= 70;

  return (
    <div className="min-h-screen max-w-md mx-auto lg:max-w-2xl bg-light-surface flex flex-col justify-between">
      <FocusedViewHeader
        eyebrow={record.title || '測驗紀錄'}
        title="測驗結果"
        backIcon="close"
        backAriaLabel="關閉測驗結果"
        onBack={onBack}
        onGoHome={onGoHome}
      />

      <main className="px-page-margin py-gutter-md flex-1 flex flex-col gap-gutter-xl">
        {/* Score Hero Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
          <span
            role="status"
            className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full font-label text-label-sm ${
              goalPassed
                ? 'bg-light-surface-variant text-success'
                : 'bg-light-surface-container text-light-secondary'
            }`}
          >
            <MaterialIcon
              name={goalPassed ? 'verified' : 'trending_up'}
              className="text-title-md"
            />
            <span>{goalPassed ? '今日目標已達成' : '繼續加油'}</span>
          </span>

          <div className="flex flex-col items-center gap-gutter-xs pt-gutter-xs">
            <span className="font-display text-display-lg-mobile text-light-primary tabular-nums">
              {record.pct}%
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {record.pct >= 80
                ? '測驗表現優秀'
                : record.pct >= 60
                ? '持續進步中'
                : '多聽幾次會更熟悉'}
            </h2>
          </div>

          <p className="font-body text-body-md text-light-on-surface text-balance tabular-nums">
            {goalPassed
              ? `太棒了，珮嘉！你在本次測驗答對 ${record.score} / ${record.total} 題。`
              : `加油，珮嘉！你在本次測驗答對 ${record.score} / ${record.total} 題，建議再複習下方單字。`}
          </p>

          <div className="w-full pt-gutter-md border-t border-light-outline-variant grid grid-cols-2 gap-gutter-md">
            <div className="flex flex-col items-center gap-gutter-xs">
              <span className="font-display text-title-md text-light-on-surface tabular-nums">
                {record.durationText}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                本次耗時
              </span>
            </div>
            <div className="flex flex-col items-center gap-gutter-xs border-l border-light-outline-variant">
              <span className="font-display text-title-md text-light-primary tabular-nums">
                +{record.score} 個
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                熟練單字
              </span>
            </div>
          </div>
        </article>

        {/* Missed Word Review */}
        <section aria-labelledby="review-heading" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 id="review-heading" className="font-headline text-title-md text-light-on-surface">
              本回合須留意單字
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              {record.missed.length === 0 ? '全部答對' : `${record.missed.length} 個單字`}
            </span>
          </div>

          {record.missed.length === 0 ? (
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex items-center gap-gutter-md">
              <MaterialIcon name="check_circle" className="text-headline-md text-success shrink-0" />
              <p className="font-body text-body-md text-light-on-surface">
                太厲害了！本回合全部答對，沒有需要額外複習的錯題。
              </p>
            </article>
          ) : (
            <div className="flex flex-col gap-gutter-sm">
              {record.missed.map((item, idx) => (
                <article
                  key={`${item.ko}-${idx}`}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <div className="flex items-baseline gap-gutter-sm flex-wrap">
                      <span className="font-hangul text-headline-md text-light-on-surface" lang="ko">
                        {item.ko}
                      </span>
                      {item.rom && (
                        <span className="font-display text-label-sm text-light-on-surface-variant">
                          {item.rom}
                        </span>
                      )}
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {item.desc}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => speakKorean(item.ko)}
                    aria-label={`播放單字發音 ${item.ko}`}
                    className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95"
                  >
                    <MaterialIcon name="volume_up" className="text-headline-md" />
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Bottom Action Bar */}
      <footer className="px-page-margin pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-gutter-md grid grid-cols-2 gap-gutter-md">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center justify-center gap-gutter-sm whitespace-nowrap bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-md sm:px-gutter-lg py-gutter-md rounded-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.98]"
        >
          <MaterialIcon name="replay" className="text-title-md shrink-0" />
          <span className="font-label text-label-lg">再測驗一次</span>
        </button>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-gutter-sm whitespace-nowrap bg-light-primary text-light-on-primary px-gutter-md sm:px-gutter-lg py-gutter-md rounded-md transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.98]"
        >
          <span className="font-label text-label-lg">{returnLabel}</span>
        </button>
      </footer>
    </div>
  );
};
