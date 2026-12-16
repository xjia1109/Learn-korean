import React, { useState } from 'react';
import { COURSE_UNITS } from '../data/courses';
import { UnitKey } from '../types/malbit';
import { MaterialIcon } from './MaterialIcon';

interface LearningProgressProps {
  totalMins: number;
  avgDaily: string;
  deltaPct: number;
  sundayBarHeightPx: number;
  todayGoalReached: boolean;
  masteredTotal: number;
  weeklyAdded: number;
  accPct: number;
  quizCount: number;
  reviewCount: number;
  getUnitProgress: (unitKey: UnitKey) => {
    pct: number;
    doneLessons: number;
    totalLessons: number;
    doneCards: number;
  };
  onOpenHangulChart: () => void;
  onOpenUnitDetail: (unitKey: UnitKey) => void;
  onStartStudy: (unitKey: UnitKey) => void;
}

const STATIC_WEEK_BARS = [
  { day: '一', heightClass: 'h-14' },
  { day: '二', heightClass: 'h-16' },
  { day: '三', heightClass: 'h-12' },
  { day: '四', heightClass: 'h-20' },
  { day: '五', heightClass: 'h-12' },
  { day: '六', heightClass: 'h-16' },
];

export const LearningProgress: React.FC<LearningProgressProps> = ({
  totalMins,
  avgDaily,
  deltaPct,
  sundayBarHeightPx,
  todayGoalReached,
  masteredTotal,
  weeklyAdded,
  accPct,
  quizCount,
  reviewCount,
  getUnitProgress,
  onOpenHangulChart,
  onOpenUnitDetail,
  onStartStudy,
}) => {
  const [expanded, setExpanded] = useState(false);

  const visibleUnits = expanded ? COURSE_UNITS : COURSE_UNITS.slice(0, 3);

  const handleUnitClick = (unitKey: UnitKey) => {
    if (unitKey === 'unit01') {
      onOpenHangulChart();
    } else if (unitKey === 'unit02') {
      onOpenUnitDetail('unit02');
    } else {
      onStartStudy(unitKey);
    }
  };

  return (
    <main className="px-page-margin flex-1 flex flex-col gap-section" aria-label="學習進度">
      {/* Section 1: 本週學習時間統計卡 */}
      <section aria-labelledby="panel-weekly-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <h2 id="panel-weekly-heading" className="font-headline text-title-md text-light-on-surface">
            本週學習時間
          </h2>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            平均每日 {avgDaily} 分鐘
          </span>
        </div>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex items-baseline justify-between gap-gutter-md">
            <div className="flex items-baseline gap-gutter-xs">
              <span className="font-display text-display-lg-mobile text-light-on-surface tabular-nums">
                {totalMins}
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                分鐘
              </span>
            </div>
            <span
              role="status"
              className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-primary"
            >
              <span className="font-label text-label-sm tabular-nums">
                較上週 +{deltaPct}%
              </span>
            </span>
          </div>

          {/* 7-Day Minimalist Bar Chart */}
          <div className="grid grid-cols-7 gap-gutter-sm items-end pt-gutter-sm">
            {STATIC_WEEK_BARS.map((bar) => (
              <div key={bar.day} className="flex flex-col items-center gap-gutter-sm">
                <div className="w-full h-24 flex items-end justify-center">
                  <div className={`w-3 bg-light-primary rounded-sm ${bar.heightClass}`} />
                </div>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  {bar.day}
                </span>
              </div>
            ))}

            <div className="flex flex-col items-center gap-gutter-sm">
              <div className="w-full h-24 flex items-end justify-center">
                <div
                  className={`w-3 rounded-sm transition-[height] duration-surface-enter ${
                    todayGoalReached
                      ? 'bg-light-primary'
                      : 'bg-light-surface-variant border border-light-primary'
                  }`}
                  style={{ height: `${sundayBarHeightPx}px` }}
                />
              </div>
              <span className="font-body text-label-sm text-light-primary">日</span>
            </div>
          </div>
        </article>
      </section>

      {/* Section 2: 核心指標雙欄卡片 */}
      <section aria-label="核心學習指標" className="grid grid-cols-2 gap-gutter-md items-stretch">
        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            已掌握單字
          </span>
          <div className="flex items-baseline gap-gutter-xs">
            <span className="font-display text-headline-lg text-light-on-surface tabular-nums">
              {masteredTotal}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              個
            </span>
          </div>
          <span className="font-body text-body-sm text-light-primary tabular-nums">
            本週新增 +{weeklyAdded}
          </span>
        </article>

        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            測驗正確率
          </span>
          <div className="flex items-baseline gap-gutter-xs">
            <span className="font-display text-headline-lg text-light-on-surface tabular-nums">
              {accPct}%
            </span>
          </div>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            完成 {quizCount} 次測驗
          </span>
        </article>
      </section>

      {/* Section 3: 單元進度 */}
      <section aria-labelledby="panel-units-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 id="panel-units-heading" className="font-headline text-title-md text-light-on-surface">
            單元進度
          </h2>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="font-label text-label-sm">
              {expanded ? '收合部分單元' : '展開全部 10 單元'}
            </span>
            <MaterialIcon
              name={expanded ? 'expand_less' : 'expand_more'}
              className="text-title-md"
            />
          </button>
        </div>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
          {visibleUnits.map((unit, index) => {
            const prog = getUnitProgress(unit.key);
            const hasActivePct = prog.pct >= 60;
            return (
              <button
                key={unit.key}
                type="button"
                onClick={() => handleUnitClick(unit.key)}
                className={`w-full text-left flex flex-col gap-gutter-xs rounded hover:bg-light-surface-container-low p-gutter-xs -m-gutter-xs transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  index > 0 ? 'pt-gutter-md border-t border-light-outline-variant' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface">
                    {unit.unitNumber} · {unit.shortTitle}
                  </span>
                  <span
                    className={`font-display text-label-sm tabular-nums ${
                      hasActivePct ? 'text-light-primary' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {prog.pct}%
                  </span>
                </div>
                <div className="w-full h-2 bg-light-surface-container rounded-full overflow-hidden">
                  <div
                    className="h-full bg-light-primary rounded-full transition-[width] duration-surface-enter"
                    style={{ width: `${prog.pct}%` }}
                  />
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  已完成 {prog.doneLessons} / {prog.totalLessons} 課
                </span>
              </button>
            );
          })}
        </article>
      </section>

      {/* Section 4: 待複習提醒卡片 */}
      <section aria-label="複習提醒">
        <button
          type="button"
          onClick={() => onStartStudy('unit02')}
          className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <div className="flex items-center gap-gutter-md">
            <div className="w-11 h-11 rounded bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shrink-0 text-light-secondary">
              <MaterialIcon name="replay" className="text-headline-md" />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-surface tabular-nums">
                待複習單字 · {reviewCount} 個
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                針對旅行會話易錯詞彙快速加強
              </p>
            </div>
          </div>
          <MaterialIcon name="chevron_right" className="text-light-primary shrink-0" />
        </button>
      </section>
    </main>
  );
};
