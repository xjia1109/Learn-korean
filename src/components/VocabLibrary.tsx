import React, { useMemo, useState } from 'react';
import { VOCAB_CATEGORIES, VOCAB_LIBRARY } from '../data/vocabLibrary';
import { VocabCategoryKey } from '../types/malbit';
import { speakKorean } from '../utils/speech';
import { FocusedViewHeader } from './FocusedViewHeader';
import { MaterialIcon } from './MaterialIcon';

interface VocabLibraryProps {
  masteredVocab: Record<string, boolean>;
  vlCount: number;
  onToggleMastered: (ko: string) => void;
  onBack: () => void;
  onGoHome: () => void;
}

const PAGE_SIZE = 60;

export const VocabLibrary: React.FC<VocabLibraryProps> = ({
  masteredVocab,
  vlCount,
  onToggleMastered,
  onBack,
  onGoHome,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<VocabCategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VOCAB_LIBRARY.filter((word) => {
      if (selectedCategory !== 'all' && word.cat !== selectedCategory) return false;
      if (!q) return true;
      return (
        word.ko.toLowerCase().includes(q) ||
        word.roman.toLowerCase().includes(q) ||
        word.zh.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const displayedWords = filteredWords.slice(0, visibleLimit);
  const remainingCount = Math.max(0, filteredWords.length - displayedWords.length);

  const handleSelectCategory = (cat: VocabCategoryKey) => {
    setSelectedCategory(cat);
    setVisibleLimit(PAGE_SIZE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleLimit(PAGE_SIZE);
  };

  return (
    <div className="min-h-screen max-w-md mx-auto lg:max-w-3xl bg-light-surface flex flex-col">
      <FocusedViewHeader
        eyebrow={`已熟練 ${vlCount} / ${VOCAB_LIBRARY.length} 詞`}
        title="學韓文單詞 · 必學詞彙庫"
        backAriaLabel="返回課程"
        onBack={onBack}
        onGoHome={onGoHome}
      />

      <main className="px-page-margin pb-gutter-2xl flex-1 flex flex-col gap-gutter-lg">
        {/* Search Bar */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none">
            <MaterialIcon name="search" className="text-title-md" />
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="搜尋韓文、拼音或中文意思..."
            aria-label="搜尋韓文單詞"
            className="w-full pl-10 pr-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-[16px] sm:text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-light-primary"
          />
        </div>

        {/* Category Filter Pills */}
        <div
          className="flex items-center gap-gutter-xs overflow-x-auto pb-1"
          role="tablist"
          aria-label="單詞分類篩選"
        >
          {VOCAB_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(cat.key)}
                className={`shrink-0 px-gutter-md py-gutter-xs rounded-full font-label text-label-sm tabular-nums transition-colors duration-state-change ease-state-change ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            );
          })}
        </div>

        {/* Result Summary */}
        <div className="flex items-center justify-between text-body-sm text-light-on-surface-variant tabular-nums">
          <span>顯示 {displayedWords.length} / {filteredWords.length} 個單詞</span>
          {searchQuery.trim() && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              清除搜尋
            </button>
          )}
        </div>

        {/* Word List */}
        {displayedWords.length === 0 ? (
          <p className="text-center py-gutter-xl font-body text-body-md text-light-on-surface-variant">
            找不到符合的單詞，試試其他關鍵字吧。
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-gutter-sm lg:grid-cols-2">
            {displayedWords.map((word) => {
              const isMastered = Boolean(masteredVocab[word.ko]);
              return (
                <article
                  key={`${word.cat}-${word.ko}`}
                  className={`border rounded-md p-gutter-md flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change ${
                    isMastered
                      ? 'bg-light-surface-container-low border-light-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <div className="flex items-baseline gap-gutter-sm flex-wrap">
                      <span className="font-hangul text-title-md text-light-on-surface" lang="ko">
                        {word.ko}
                      </span>
                      <span className="font-display text-label-sm text-light-on-surface-variant">
                        {word.roman}
                      </span>
                    </div>
                    <div className="flex items-center gap-gutter-sm flex-wrap">
                      <span className="font-body text-body-sm text-light-on-surface">
                        {word.zh}
                      </span>
                      <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm">
                        {word.catLabel}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-gutter-xs shrink-0">
                    <button
                      type="button"
                      onClick={() => speakKorean(word.ko)}
                      aria-label={`播放 ${word.ko} 發音`}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change active:scale-95"
                    >
                      <MaterialIcon name="volume_up" className="text-title-md" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleMastered(word.ko)}
                      aria-label={isMastered ? `取消標記 ${word.ko} 已熟練` : `標記 ${word.ko} 為已熟練`}
                      aria-pressed={isMastered}
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-state-change ease-state-change active:scale-95 ${
                        isMastered
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-lowest text-light-outline border-light-outline-variant hover:bg-light-surface-container-low'
                      }`}
                    >
                      <MaterialIcon
                        name="check"
                        className="text-title-md"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {remainingCount > 0 && (
          <button
            type="button"
            onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
            className="w-full py-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-primary font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change ease-state-change tabular-nums"
          >
            載入更多單詞（剩餘 {remainingCount} 個）
          </button>
        )}
      </main>
    </div>
  );
};
