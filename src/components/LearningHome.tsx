import React, { useState } from 'react';
import { MainTab, UnitKey } from '../types/malbit';
import { speakKorean } from '../utils/speech';
import { MaterialIcon } from './MaterialIcon';

interface LearningHomeProps {
  todayMins: number;
  todayPct: number;
  todayGoalReached: boolean;
  masteredTotal: number;
  unit02Pct: number;
  onNavigateTab: (tab: MainTab) => void;
  onStartStudy: (unitKey: UnitKey) => void;
  onOpenHangulChart: () => void;
  onStartDailyListeningQuiz: () => void;
  onStartVocabMatchQuiz: () => void;
}

const WEEKDAYS = ['一', '二', '三', '四', '五', '六'];

export const LearningHome: React.FC<LearningHomeProps> = ({
  todayMins,
  todayPct,
  todayGoalReached,
  masteredTotal,
  unit02Pct,
  onNavigateTab,
  onStartStudy,
  onOpenHangulChart,
  onStartDailyListeningQuiz,
  onStartVocabMatchQuiz,
}) => {
  const [audioPulse, setAudioPulse] = useState(false);

  const handlePlayPhrase = () => {
    setAudioPulse(true);
    setTimeout(() => setAudioPulse(false), 350);
    speakKorean('아이스 아메리카노 주세요');
  };

  const ringCircumference = 213.6;
  const ringOffset = ringCircumference * (1 - Math.min(100, todayPct) / 100);

  return (
    <main className="px-page-margin flex-1 flex flex-col gap-section">
      {/* Section 1: 學習進度 (Progress Hero Card) */}
      <section aria-labelledby="progress-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <h2 id="progress-heading" className="font-headline text-title-md text-light-on-surface">
            學習進度
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('progress')}
            className="font-label text-label-sm text-light-primary hover:underline tabular-nums"
          >
            已掌握 {masteredTotal} 個單字 · 查看詳情
          </button>
        </div>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                今日目標
              </span>
              <div className="flex items-baseline gap-gutter-xs">
                <span className="font-display text-display-lg-mobile text-light-on-surface tabular-nums">
                  {todayMins}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  / 10 分鐘
                </span>
              </div>
              <p
                className={`font-body text-body-sm text-pretty ${
                  todayGoalReached ? 'text-light-primary' : 'text-light-on-surface-variant'
                }`}
              >
                {todayGoalReached
                  ? '太棒了，今日學習目標已達成！'
                  : '再完成 1 個小測驗即可達標'}
              </p>
            </div>

            {/* Circular Progress Ring */}
            <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  className="stroke-light-surface-container"
                  strokeWidth="6"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  className="stroke-light-primary transition-[stroke-dashoffset] duration-surface-enter"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                />
              </svg>
              <span className="absolute font-display text-title-md text-light-primary tabular-nums">
                {todayPct}%
              </span>
            </div>
          </div>

          {/* Weekly Rhythm Strip */}
          <div className="pt-gutter-md border-t border-light-outline-variant grid grid-cols-7 gap-gutter-xs text-center">
            {WEEKDAYS.map((day) => (
              <div key={day} className="flex flex-col items-center gap-gutter-xs">
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  {day}
                </span>
                <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                  <MaterialIcon name="check" className="text-label-sm" />
                </span>
              </div>
            ))}
            <div className="flex flex-col items-center gap-gutter-xs">
              <span className="font-body text-label-sm text-light-primary">日</span>
              {todayGoalReached ? (
                <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                  <MaterialIcon name="check" className="text-label-sm" />
                </span>
              ) : (
                <span className="w-6 h-6 rounded-full bg-light-surface-variant border border-light-primary inline-flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-light-primary" />
                </span>
              )}
            </div>
          </div>
        </article>
      </section>

      {/* Section 2: 目前課程 */}
      <section aria-labelledby="lessons-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <h2 id="lessons-heading" className="font-headline text-title-md text-light-on-surface">
            目前課程
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('lessons')}
            className="font-label text-label-sm text-light-primary hover:underline"
          >
            查看全部
          </button>
        </div>

        {/* Featured Current Lesson Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
          <header className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-light-primary">
                單元 02 · 旅行會話
              </span>
              <span
                role="status"
                className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-primary"
              >
                <span className="font-label text-label-sm">
                  {unit02Pct >= 100 ? '已完成' : '進行中'}
                </span>
              </span>
            </div>

            <h3 className="font-headline text-headline-md text-light-on-surface">
              首爾咖啡廳點餐
            </h3>

            {/* Hangul Phrase Preview Box */}
            <div className="bg-light-surface-container-low rounded p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-hangul text-title-md text-light-on-surface" lang="ko">
                  아이스 아메리카노 주세요
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  請給我一杯冰美式咖啡
                </p>
              </div>
              <button
                type="button"
                onClick={handlePlayPhrase}
                aria-label="播放韓文發音"
                className={`inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full text-light-primary border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 ${
                  audioPulse ? 'bg-light-surface-variant' : 'bg-light-surface-container-lowest'
                }`}
              >
                <MaterialIcon name="volume_up" className="text-headline-md" />
              </button>
            </div>
          </header>

          {/* Progress Bar */}
          <div className="flex flex-col gap-gutter-xs">
            <div className="w-full h-2 bg-light-surface-container rounded-full overflow-hidden">
              <div
                className="h-full bg-light-primary rounded-full transition-[width] duration-surface-enter"
                style={{ width: `${unit02Pct}%` }}
              />
            </div>
          </div>

          <footer className="flex items-center justify-between gap-gutter-md">
            <button
              type="button"
              onClick={() => onStartStudy('unit02')}
              className="inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm rounded-md transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.98]"
            >
              <MaterialIcon name="play_arrow" className="text-title-md" />
              <span className="font-label text-label-lg">繼續學習</span>
            </button>
          </footer>
        </article>

        {/* Upcoming Lesson List Cards */}
        <div className="grid grid-cols-1 gap-gutter-md lg:grid-cols-2">
          <button
            type="button"
            onClick={() => onStartStudy('unit03')}
            className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-surface">
                機場與地鐵問路
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                지하철역이 어디예요? · 8 分鐘
              </p>
            </div>
            <MaterialIcon name="chevron_right" className="text-light-outline shrink-0" />
          </button>

          <button
            type="button"
            onClick={onOpenHangulChart}
            className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-surface">
                韓文 40 音發音複習
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                子音與母音組合 · 5 分鐘
              </p>
            </div>
            <MaterialIcon name="chevron_right" className="text-light-outline shrink-0" />
          </button>
        </div>
      </section>

      {/* Section 3: 每日測驗 */}
      <section aria-labelledby="quiz-heading" className="flex flex-col gap-gutter-md">
        <h2 id="quiz-heading" className="font-headline text-title-md text-light-on-surface">
          每日測驗
        </h2>

        <div className="grid grid-cols-1 gap-gutter-md lg:grid-cols-2">
          <button
            type="button"
            onClick={onStartDailyListeningQuiz}
            className="w-full text-left bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <div className="flex items-center gap-gutter-md">
              <div className="w-11 h-11 rounded bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shrink-0 text-light-secondary">
                <MaterialIcon name="quiz" className="text-headline-md" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    3 分鐘聽力詞彙測驗
                  </h3>
                  {!todayGoalReached && (
                    <span
                      role="status"
                      aria-label="今日尚有未完成測驗"
                      className="inline-block w-2 h-2 rounded-full bg-light-secondary shrink-0"
                    />
                  )}
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  涵蓋本週 15 個旅行常用句
                </p>
              </div>
            </div>
            <MaterialIcon name="chevron_right" className="text-light-primary shrink-0" />
          </button>

          <button
            type="button"
            onClick={onStartVocabMatchQuiz}
            className="w-full text-left bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <div className="flex items-center gap-gutter-md">
              <div className="w-11 h-11 rounded bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shrink-0 text-light-primary">
                <MaterialIcon name="style" className="text-headline-md" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  單字詞彙配對測驗
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  旅行會話核心單字 · 10 題
                </p>
              </div>
            </div>
            <MaterialIcon name="chevron_right" className="text-light-primary shrink-0" />
          </button>
        </div>
      </section>
    </main>
  );
};
