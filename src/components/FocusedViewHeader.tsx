import React from 'react';
import { MaterialIcon } from './MaterialIcon';

interface FocusedViewHeaderProps {
  eyebrow?: string;
  title: string;
  backIcon?: 'arrow_back' | 'close';
  backAriaLabel: string;
  onBack: () => void;
  onGoHome: () => void;
  progressPct?: number;
  rightSlot?: React.ReactNode;
}

export const FocusedViewHeader: React.FC<FocusedViewHeaderProps> = ({
  eyebrow,
  title,
  backIcon = 'arrow_back',
  backAriaLabel,
  onBack,
  onGoHome,
  progressPct,
  rightSlot,
}) => {
  return (
    <header className="px-page-margin pt-gutter-xl pb-gutter-md flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={onBack}
          aria-label={backAriaLabel}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 shrink-0"
        >
          <MaterialIcon name={backIcon} className="text-headline-md" />
        </button>

        <div className="flex flex-col items-center gap-gutter-xs text-center min-w-0">
          {eyebrow && (
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              {eyebrow}
            </span>
          )}
          <h1 className="font-headline text-title-md text-light-on-surface truncate max-w-full">
            {title}
          </h1>
        </div>

        {rightSlot ? (
          rightSlot
        ) : (
          <button
            type="button"
            onClick={onGoHome}
            aria-label="返回首頁"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 shrink-0"
          >
            <MaterialIcon name="home" className="text-headline-md" />
          </button>
        )}
      </div>

      {typeof progressPct === 'number' && (
        <div className="w-full h-1.5 bg-light-surface-container rounded-full overflow-hidden">
          <div
            className="h-full bg-light-primary rounded-full transition-[width] duration-surface-enter"
            style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
          />
        </div>
      )}
    </header>
  );
};
