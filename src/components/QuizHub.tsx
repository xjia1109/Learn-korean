import React from 'react';
import { UnitKey } from '../types/malbit';
import { MaterialIcon } from './MaterialIcon';

interface QuizHubProps {
  accPct: number;
  quizCount: number;
  reviewCount: number;
  todayGoalReached: boolean;
  onOpenLastResult: () => void;
  onStartDailyListeningQuiz: () => void;
  onStartVocabMatchQuiz: () => void;
  onStartReviewStudy: (unitKey: UnitKey) => void;
  onStartHangulListeningQuiz: () => void;
  onStartRandom700Quiz: () => void;
  onStartReverseZhToKrQuiz: () => void;
  onStartTravelScenarioQuiz: () => void;
}

export const QuizHub: React.FC<QuizHubProps> = ({
  accPct,
  quizCount,
  reviewCount,
  todayGoalReached,
  onOpenLastResult,
  onStartDailyListeningQuiz,
  onStartVocabMatchQuiz,
  onStartReviewStudy,
  onStartHangulListeningQuiz,
  onStartRandom700Quiz,
  onStartReverseZhToKrQuiz,
  onStartTravelScenarioQuiz,
}) => {
  const modes = [
    {
      id: 'sentence',
      title: '3 分鐘聽力詞彙測驗',
      subtitle: '句型語意選擇 · 15 題',
      icon: 'quiz',
      accent: 'text-light-secondary',
      showDot: !todayGoalReached,
      onClick: onStartDailyListeningQuiz,
    },
    {
      id: 'vocab',
      title: '單字詞彙配對測驗',
      subtitle: '中韓單字四選一 · 10 題',
      icon: 'style',
      accent: 'text-light-primary',
      showDot: false,
      onClick: onStartVocabMatchQuiz,
    },
    {
      id: 'review',
      title: `待複習單字加強 · ${reviewCount} 個`,
      subtitle: '專攻易錯旅行會話單字',
      icon: 'replay',
      accent: 'text-light-secondary',
      showDot: false,
      onClick: () => onStartReviewStudy('unit02'),
    },
    {
      id: 'hangul',
      title: '韓文 40 音聽音辨字',
      subtitle: '聆聽子母音發音選出對應字母 · 10 題',
      icon: 'hearing',
      accent: 'text-light-primary',
      showDot: false,
      onClick: onStartHangulListeningQuiz,
    },
    {
      id: 'random700',
      title: '700 詞庫隨機抽考',
      subtitle: '從 700 個單詞隨機韓翻中 · 10 題',
      icon: 'shuffle',
      accent: 'text-light-secondary',
      showDot: false,
      onClick: onStartRandom700Quiz,
    },
    {
      id: 'reverse',
      title: '中翻韓逆向拼讀測驗',
      subtitle: '看中文選出正確韓文與拼音 · 10 題',
      icon: 'translate',
      accent: 'text-light-primary',
      showDot: false,
      onClick: onStartReverseZhToKrQuiz,
    },
    {
      id: 'travel',
      title: '旅遊實境情境快問快答',
      subtitle: '機場、咖啡廳與購物詞彙模擬 · 10 題',
      icon: 'flight_takeoff',
      accent: 'text-light-secondary',
      showDot: false,
      onClick: onStartTravelScenarioQuiz,
    },
  ];

  return (
    <main className="px-page-margin flex-1 flex flex-col gap-section" aria-label="測驗中心">
      {/* Section 1: 近期測驗表現 */}
      <section aria-labelledby="panel-quiz-summary-heading" className="flex flex-col gap-gutter-md">
        <h2
          id="panel-quiz-summary-heading"
          className="font-headline text-title-md text-light-on-surface"
        >
          近期測驗表現
        </h2>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              平均正確率
            </span>
            <div className="flex items-baseline gap-gutter-xs">
              <span className="font-display text-display-lg-mobile text-light-on-surface tabular-nums">
                {accPct}%
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              本週已完成 {quizCount} 次練習測驗
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenLastResult}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-primary hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="font-label text-label-sm">上次結果</span>
            <MaterialIcon name="chevron_right" className="text-title-md" />
          </button>
        </article>
      </section>

      {/* Section 2: 選擇測驗模式 */}
      <section aria-labelledby="panel-quiz-modes-heading" className="flex flex-col gap-gutter-md">
        <h2
          id="panel-quiz-modes-heading"
          className="font-headline text-title-md text-light-on-surface"
        >
          選擇測驗模式
        </h2>

        <div className="grid grid-cols-1 gap-gutter-md lg:grid-cols-2">
          {modes.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={mode.onClick}
              className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <div className="flex items-center gap-gutter-md min-w-0">
                <div
                  className={`w-11 h-11 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center shrink-0 ${mode.accent}`}
                >
                  <MaterialIcon name={mode.icon} className="text-headline-md" />
                </div>
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <div className="flex items-center gap-gutter-sm">
                    <h3 className="font-title text-title-md text-light-on-surface tabular-nums">
                      {mode.title}
                    </h3>
                    {mode.showDot && (
                      <span
                        role="status"
                        aria-label="今日推薦測驗"
                        className="inline-block w-2 h-2 rounded-full bg-light-secondary shrink-0"
                      />
                    )}
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {mode.subtitle}
                  </p>
                </div>
              </div>
              <MaterialIcon name="chevron_right" className="text-light-primary shrink-0" />
            </button>
          ))}
        </div>
      </section>
    </main>
  );
};
