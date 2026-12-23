import React from 'react';
import { MainTab } from '../types/malbit';
import { MaterialIcon } from './MaterialIcon';

interface NavigationShellProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  children: React.ReactNode;
}

const TAB_ITEMS: {
  key: MainTab;
  label: string;
  icon: string;
  headerTitle: string;
}[] = [
  { key: 'home', label: '首頁', icon: 'home', headerTitle: '早安，珮嘉' },
  { key: 'lessons', label: '課程', icon: 'menu_book', headerTitle: '全部課程' },
  { key: 'quiz', label: '測驗', icon: 'quiz', headerTitle: '測驗中心' },
  { key: 'progress', label: '進度', icon: 'monitoring', headerTitle: '學習進度' },
];

export const NavigationShell: React.FC<NavigationShellProps> = ({
  activeTab,
  onSelectTab,
  children,
}) => {
  const currentTabConfig =
    TAB_ITEMS.find((item) => item.key === activeTab) ?? TAB_ITEMS[0];

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col lg:flex-row lg:max-w-5xl lg:mx-auto">
      {/* Desktop Left Navigation Rail */}
      <aside
        aria-label="主導覽"
        className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen lg:px-gutter-lg lg:py-gutter-xl lg:border-r lg:border-light-outline-variant lg:justify-between"
      >
        <div className="flex flex-col gap-gutter-xl">
          <div className="px-gutter-sm flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-display text-headline-md text-light-primary tracking-wide uppercase">
                MalBit
              </span>
              <span className="font-hangul text-title-md text-light-on-surface-variant">
                말빛
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              韓語旅行與基礎學習
            </p>
          </div>

          <nav aria-label="桌面分頁導覽" className="flex flex-col gap-gutter-xs">
            {TAB_ITEMS.map((item) => {
              const isActive = item.key === activeTab;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectTab(item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center gap-gutter-md px-gutter-md py-gutter-md rounded-md text-left transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    isActive
                      ? 'bg-light-surface-variant text-light-primary border border-light-outline-variant'
                      : 'text-light-on-surface-variant border border-transparent hover:bg-light-surface-container-low hover:text-light-on-surface'
                  }`}
                >
                  <MaterialIcon
                    name={item.icon}
                    filled={isActive}
                    className="text-headline-md"
                  />
                  <span className="font-label text-label-lg">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="px-gutter-sm flex flex-col gap-gutter-sm">
          <div
            role="status"
            aria-label="連續學習 7 天"
            className="inline-flex items-center justify-between px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-secondary"
          >
            <div className="flex items-center gap-gutter-xs">
              <MaterialIcon
                name="local_fire_department"
                filled
                className="text-title-md"
              />
              <span className="font-label text-label-sm">連續學習</span>
            </div>
            <span className="font-display text-label-lg tabular-nums">7 天</span>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-h-screen max-w-md w-full mx-auto bg-light-surface flex flex-col justify-between pb-[calc(6rem+env(safe-area-inset-bottom))] overflow-x-clip lg:max-w-3xl lg:pb-gutter-2xl">
        {/* Top Header */}
        <header className="px-page-margin pt-gutter-xl pb-gutter-lg flex items-center justify-between gap-gutter-md lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <div className="flex items-center gap-gutter-sm lg:hidden">
              <span className="font-display text-label-sm text-light-primary tracking-wide uppercase">
                MalBit
              </span>
              <span className="font-hangul text-label-sm text-light-on-surface-variant">
                말빛
              </span>
            </div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              {currentTabConfig.headerTitle}
            </h1>
          </div>

          <span
            role="status"
            aria-label="連續學習 7 天"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-secondary shrink-0 whitespace-nowrap"
          >
            <MaterialIcon
              name="local_fire_department"
              filled
              className="text-label-lg"
            />
            <span className="font-display text-label-sm tabular-nums">7 天</span>
          </span>
        </header>

        {/* Active Panel Content */}
        <div className="flex-1 flex flex-col lg:px-gutter-md">{children}</div>
      </div>

      {/* Mobile Bottom 4-Tab Navigation Bar */}
      <nav
        aria-label="主導覽"
        className="fixed bottom-0 left-0 right-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant max-w-md mx-auto px-gutter-lg pt-gutter-sm pb-[calc(0.5rem+env(safe-area-inset-bottom))] lg:hidden"
      >
        <div role="tablist" aria-label="主導覽分頁" className="grid grid-cols-4 gap-gutter-xs">
          {TAB_ITEMS.map((item) => {
            const isActive = item.key === activeTab;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelectTab(item.key)}
                className={`flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  isActive
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <MaterialIcon
                  name={item.icon}
                  filled={isActive}
                  className="text-headline-md"
                />
                <span className="font-label text-label-sm">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
