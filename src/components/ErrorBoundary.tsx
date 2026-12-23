import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error('MalBit runtime error:', error);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = () => {
    try {
      window.localStorage.removeItem('malbit_last_quiz_result');
      window.localStorage.removeItem('malbit_learning_stats');
      window.localStorage.removeItem('malbit_vocab_mastered');
      window.localStorage.removeItem('malbit_bookmarked_cards');
    } catch {
      // Ignore storage cleanup errors
    }
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen bg-light-surface text-light-on-surface flex items-center justify-center p-page-margin">
        <div className="max-w-sm w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
          <h1 className="font-headline text-headline-md text-light-primary">
            頁面暫時發生錯誤
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            請重新整理頁面再試一次；若仍無法載入，可嘗試清除本機學習快取後重新啟動。
          </p>
          <div className="w-full flex flex-col gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={this.handleReload}
              className="w-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm rounded-md font-label text-label-lg"
            >
              重新整理頁面
            </button>
            <button
              type="button"
              onClick={this.handleResetAndReload}
              className="w-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant px-gutter-lg py-gutter-sm rounded-md font-label text-label-sm"
            >
              清除本機紀錄並重試
            </button>
          </div>
        </div>
      </div>
    );
  }
}
