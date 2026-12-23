import React, { useState } from 'react';
import { HANGUL_CONSONANTS, HANGUL_VOWELS } from '../data/hangul';
import { HangulChar } from '../types/malbit';
import { speakKorean } from '../utils/speech';
import { FocusedViewHeader } from './FocusedViewHeader';
import { MaterialIcon } from './MaterialIcon';

interface HangulChartProps {
  onBack: () => void;
  onGoHome: () => void;
}

export const HangulChart: React.FC<HangulChartProps> = ({ onBack, onGoHome }) => {
  const [activeTab, setActiveTab] = useState<'consonants' | 'vowels'>('consonants');
  const [selected, setSelected] = useState<HangulChar>(HANGUL_CONSONANTS[0]);

  const handleSelectChar = (item: HangulChar) => {
    setSelected(item);
    speakKorean(item.speak);
  };

  const currentList = activeTab === 'consonants' ? HANGUL_CONSONANTS : HANGUL_VOWELS;

  return (
    <div className="min-h-screen max-w-md mx-auto lg:max-w-2xl bg-light-surface flex flex-col">
      <FocusedViewHeader
        eyebrow="單元 01 · 基礎發音"
        title="韓文 40 音發音表"
        backAriaLabel="返回課程列表"
        onBack={onBack}
        onGoHome={onGoHome}
      />

      <main className="px-page-margin pb-gutter-2xl flex-1 flex flex-col gap-gutter-xl">
        {/* Selected Character Detail Card */}
        <article
          aria-live="polite"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex items-center justify-between gap-gutter-lg"
        >
          <div className="flex items-center gap-gutter-lg min-w-0">
            <div className="w-16 h-16 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center shrink-0">
              <span className="font-hangul text-hangul-hero text-light-primary" lang="ko">
                {selected.ch}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <div className="flex items-baseline gap-gutter-sm">
                <span className="font-display text-headline-md text-light-on-surface">
                  {selected.roman}
                </span>
                <span className="font-hangul text-body-sm text-light-on-surface-variant" lang="ko">
                  {selected.name}
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {selected.tip}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => speakKorean(selected.speak)}
            aria-label="播放字母發音"
            className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95"
          >
            <MaterialIcon name="volume_up" className="text-headline-md" />
          </button>
        </article>

        {/* Consonant / Vowel Segmented Tabs */}
        <div className="flex flex-col gap-gutter-lg">
          <div
            role="tablist"
            aria-label="字母分類"
            className="inline-flex self-start max-w-full overflow-x-auto p-gutter-xs bg-light-surface-container rounded-md border border-light-outline-variant gap-gutter-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'consonants'}
              tabIndex={activeTab === 'consonants' ? 0 : -1}
              onClick={() => setActiveTab('consonants')}
              className={`shrink-0 whitespace-nowrap px-gutter-md sm:px-gutter-lg py-gutter-sm rounded transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                activeTab === 'consonants'
                  ? 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="font-label text-label-lg tabular-nums">
                基本子音 (14)
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'vowels'}
              tabIndex={activeTab === 'vowels' ? 0 : -1}
              onClick={() => setActiveTab('vowels')}
              className={`shrink-0 whitespace-nowrap px-gutter-md sm:px-gutter-lg py-gutter-sm rounded transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                activeTab === 'vowels'
                  ? 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="font-label text-label-lg tabular-nums">
                基本母音 (10)
              </span>
            </button>
          </div>

          <div role="tabpanel" className="grid grid-cols-4 gap-gutter-sm">
            {currentList.map((item) => {
              const isSelected = selected.ch === item.ch;
              return (
                <button
                  key={item.ch}
                  type="button"
                  onClick={() => handleSelectChar(item)}
                  className={`rounded-md p-gutter-md border flex flex-col items-center justify-center gap-gutter-xs transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.97] ${
                    isSelected
                      ? 'bg-light-surface-variant border-light-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  <span className="font-hangul text-headline-lg text-light-on-surface" lang="ko">
                    {item.ch}
                  </span>
                  <span className="font-display text-label-sm text-light-on-surface-variant">
                    {item.roman}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};
