import React, { useState } from 'react';
import { COURSE_UNITS } from '../data/courses';
import { UnitKey } from '../types/malbit';
import { MaterialIcon } from './MaterialIcon';

type CourseFilter = 'all' | 'travel' | 'pronunciation';

interface CourseListProps {
  getUnitProgress: (unitKey: UnitKey) => {
    pct: number;
    doneLessons: number;
    totalLessons: number;
    doneCards: number;
  };
  onOpenHangulChart: () => void;
  onOpenUnitDetail: (unitKey: UnitKey) => void;
  onStartStudy: (unitKey: UnitKey) => void;
  onOpenVocabLibrary: () => void;
}

const FILTERS: { key: CourseFilter; label: string }[] = [
  { key: 'all', label: '全部課程' },
  { key: 'travel', label: '旅行會話' },
  { key: 'pronunciation', label: '基礎發音' },
];

export const CourseList: React.FC<CourseListProps> = ({
  getUnitProgress,
  onOpenHangulChart,
  onOpenUnitDetail,
  onStartStudy,
  onOpenVocabLibrary,
}) => {
  const [filter, setFilter] = useState<CourseFilter>('all');

  const visibleUnits = COURSE_UNITS.filter(
    (unit) => filter === 'all' || unit.category === filter,
  );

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
    <main className="px-page-margin flex-1 flex flex-col gap-gutter-xl" aria-label="全部課程">
      {/* Category Filter Tabs */}
      <div>
        <div
          role="tablist"
          aria-label="課程分類"
          className="inline-flex max-w-full overflow-x-auto p-gutter-xs bg-light-surface-container rounded-md border border-light-outline-variant gap-gutter-xs"
        >
          {FILTERS.map((item) => {
            const isSelected = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setFilter(item.key)}
                className={`shrink-0 whitespace-nowrap px-gutter-md sm:px-gutter-lg py-gutter-sm rounded transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  isSelected
                    ? 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span className="font-label text-label-lg">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Vocabulary Library Card */}
      <button
        type="button"
        onClick={onOpenVocabLibrary}
        className="w-full text-left bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
      >
        <div className="flex items-center gap-gutter-md min-w-0">
          <div className="w-11 h-11 rounded bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shrink-0 text-light-primary">
            <MaterialIcon name="translate" className="text-headline-md" />
          </div>
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <div className="flex items-center gap-gutter-sm flex-wrap">
              <h2 className="font-title text-title-md text-light-on-surface">
                學韓文單詞 · 必學詞彙庫
              </h2>
              <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm tabular-nums">
                700 詞
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              分類瀏覽、關鍵字搜尋與真人發音練習
            </p>
          </div>
        </div>
        <MaterialIcon name="chevron_right" className="text-light-primary shrink-0" />
      </button>

      {/* Course Unit Cards */}
      <section aria-label="課程單元清單" className="grid grid-cols-1 gap-gutter-md lg:grid-cols-2">
        {visibleUnits.map((unit) => {
          const progress = getUnitProgress(unit.key);
          const isCompleted = unit.key === 'unit01' || progress.pct >= 100;
          const isUnit02Active = unit.key === 'unit02' && !isCompleted;
          const hasProgress = progress.pct > 0;

          return (
            <button
              key={unit.key}
              type="button"
              onClick={() => handleUnitClick(unit.key)}
              className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <div className="w-full flex items-center justify-between gap-gutter-sm">
                <span
                  className={`font-label text-label-sm ${
                    isUnit02Active ? 'text-light-primary' : 'text-light-on-surface-variant'
                  }`}
                >
                  {unit.unitNumber} · {unit.categoryLabel}
                </span>

                {isCompleted ? (
                  <span className="font-label text-label-sm text-light-primary">
                    已完成
                  </span>
                ) : isUnit02Active ? (
                  <span
                    role="status"
                    className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-primary"
                  >
                    <span className="font-label text-label-sm">進行中</span>
                  </span>
                ) : hasProgress ? (
                  <span className="font-display text-label-sm text-light-on-surface-variant tabular-nums">
                    {progress.pct}%
                  </span>
                ) : (
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    尚未開始
                  </span>
                )}
              </div>

              <div className="w-full flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-title text-title-md text-light-on-surface">
                    {unit.title}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {isCompleted
                      ? '已完成 10 / 10 課 · 100%'
                      : isUnit02Active
                      ? `已完成 ${progress.doneCards} / 10 課 · ${progress.pct}%`
                      : hasProgress
                      ? `已完成 ${progress.doneCards} / 10 課 · ${unit.durationPerLesson}`
                      : `共 10 課 · ${unit.durationPerLesson}`}
                  </p>
                </div>

                {isCompleted ? (
                  <MaterialIcon name="check_circle" className="text-light-primary shrink-0" />
                ) : (
                  <MaterialIcon
                    name="chevron_right"
                    className={`shrink-0 ${
                      isUnit02Active ? 'text-light-primary' : 'text-light-outline'
                    }`}
                  />
                )}
              </div>

              {(isCompleted || hasProgress) && (
                <div className="w-full h-1.5 bg-light-surface-container rounded-full overflow-hidden">
                  <div
                    className="h-full bg-light-primary rounded-full transition-[width] duration-surface-enter"
                    style={{ width: `${progress.pct}%` }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </section>
    </main>
  );
};
