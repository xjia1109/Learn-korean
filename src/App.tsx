import React, { useEffect, useState } from 'react';
import { CourseList } from './components/CourseList';
import { FlashcardStudy } from './components/FlashcardStudy';
import { HangulChart } from './components/HangulChart';
import { LearningHome } from './components/LearningHome';
import { LearningProgress } from './components/LearningProgress';
import { ListeningQuiz } from './components/ListeningQuiz';
import { NavigationShell } from './components/NavigationShell';
import { QuizHub } from './components/QuizHub';
import { QuizResult } from './components/QuizResult';
import { SpeechStatusToast } from './components/SpeechStatusToast';
import { UnitDetail } from './components/UnitDetail';
import { VocabLibrary } from './components/VocabLibrary';
import { VocabQuiz } from './components/VocabQuiz';
import {
  buildHangulQuizQuestions,
  buildTravelQuizQuestions,
  buildVocabToZhQuestions,
  buildZhToVocabQuestions,
  DEFAULT_LISTENING_QUESTIONS,
  DEFAULT_VOCAB_QUIZ_ITEMS,
} from './data/quizzes';
import { useMalbitState } from './hooks/useMalbitState';
import { MainTab, QuizRecord, SubView, UnitKey } from './types/malbit';
import { dismissSpeechIssue, initSpeechSynthesis } from './utils/speech';

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [subView, setSubView] = useState<SubView>({ type: 'tab' });

  const {
    learningStats,
    lastQuizRecord,
    masteredVocab,
    bookmarkedCards,
    derived,
    markCardStudied,
    recordQuizCompletion,
    toggleVocabMastered,
    toggleCardBookmark,
  } = useMalbitState();

  useEffect(() => {
    return initSpeechSynthesis();
  }, []);

  useEffect(() => {
    dismissSpeechIssue();
    try {
      window.scrollTo(0, 0);
    } catch {
      // Ignore scroll errors in restricted WebViews
    }
  }, [activeTab, subView]);

  // Keep browser/mobile Back button in sync with in-app navigation
  useEffect(() => {
    if (typeof window === 'undefined' || !window.history) return;
    try {
      if (!window.history.state?.malbit) {
        window.history.replaceState(
          { malbit: true, activeTab: 'home', subView: { type: 'tab' } },
          '',
        );
      }
    } catch {
      // Ignore history API restrictions
    }

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state as
        | { malbit?: boolean; activeTab?: MainTab; subView?: SubView }
        | null;
      if (state?.malbit && state.activeTab && state.subView) {
        setActiveTab(state.activeTab);
        setSubView(state.subView);
      } else {
        setActiveTab('home');
        setSubView({ type: 'tab' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const pushNavState = (
    nextTab: MainTab,
    nextSubView: SubView,
    replace = false,
  ) => {
    setActiveTab(nextTab);
    setSubView(nextSubView);
    if (typeof window === 'undefined' || !window.history) return;
    try {
      const payload = { malbit: true, activeTab: nextTab, subView: nextSubView };
      if (replace) {
        window.history.replaceState(payload, '');
      } else {
        window.history.pushState(payload, '');
      }
    } catch {
      // Ignore history API restrictions
    }
  };

  const navigateToTab = (tab: MainTab) => {
    if (tab === activeTab && subView.type === 'tab') return;
    pushNavState(tab, { type: 'tab' });
  };

  const openHangulChart = (returnTab: MainTab) => {
    pushNavState(activeTab, { type: 'hangul', returnTab });
  };

  const openUnitDetail = (unitKey: UnitKey, returnTab: MainTab) => {
    pushNavState(activeTab, { type: 'unitDetail', unitKey, returnTab });
  };

  const openStudy = (unitKey: UnitKey, returnTab: MainTab) => {
    pushNavState(activeTab, { type: 'study', unitKey, returnTab });
  };

  const openVocabLibrary = (returnTab: MainTab) => {
    pushNavState(activeTab, { type: 'vocabLibrary', returnTab });
  };

  const startDailyListeningQuiz = (returnTab: MainTab) => {
    pushNavState(activeTab, {
      type: 'listeningQuiz',
      title: '3 分鐘聽力詞彙測驗',
      questions: DEFAULT_LISTENING_QUESTIONS,
      isCustom: false,
      returnTab,
    });
  };

  const startVocabMatchQuiz = (returnTab: MainTab) => {
    pushNavState(activeTab, {
      type: 'vocabQuiz',
      title: '單字詞彙配對測驗',
      questions: DEFAULT_VOCAB_QUIZ_ITEMS,
      isCustom: false,
      returnTab,
    });
  };

  const startHangulListeningQuiz = (returnTab: MainTab) => {
    pushNavState(activeTab, {
      type: 'listeningQuiz',
      title: '韓文 40 音聽音辨字',
      questions: buildHangulQuizQuestions(),
      isCustom: true,
      returnTab,
    });
  };

  const startRandom700Quiz = (returnTab: MainTab) => {
    pushNavState(activeTab, {
      type: 'listeningQuiz',
      title: '700 詞庫隨機抽考',
      questions: buildVocabToZhQuestions(),
      isCustom: true,
      returnTab,
    });
  };

  const startReverseZhToKrQuiz = (returnTab: MainTab) => {
    pushNavState(activeTab, {
      type: 'vocabQuiz',
      title: '中翻韓逆向拼讀測驗',
      questions: buildZhToVocabQuestions(),
      isCustom: true,
      returnTab,
    });
  };

  const startTravelScenarioQuiz = (returnTab: MainTab) => {
    pushNavState(activeTab, {
      type: 'vocabQuiz',
      title: '旅遊實境情境快問快答',
      questions: buildTravelQuizQuestions(),
      isCustom: true,
      returnTab,
    });
  };

  const handleQuizComplete = (record: QuizRecord, returnTab: MainTab) => {
    recordQuizCompletion(record);
    pushNavState(activeTab, { type: 'quizResult', returnTab }, true);
  };

  const handleRetryFromResult = (returnTab: MainTab) => {
    const title = lastQuizRecord.title;
    if (title === '韓文 40 音聽音辨字') {
      startHangulListeningQuiz(returnTab);
    } else if (title === '700 詞庫隨機抽考') {
      startRandom700Quiz(returnTab);
    } else if (title === '中翻韓逆向拼讀測驗') {
      startReverseZhToKrQuiz(returnTab);
    } else if (title === '旅遊實境情境快問快答') {
      startTravelScenarioQuiz(returnTab);
    } else if (lastQuizRecord.kind === 'listening') {
      startDailyListeningQuiz(returnTab);
    } else {
      startVocabMatchQuiz(returnTab);
    }
  };

  let content: React.ReactNode;

  if (subView.type === 'hangul') {
    content = (
      <HangulChart
        onBack={() => navigateToTab(subView.returnTab)}
        onGoHome={() => navigateToTab('home')}
      />
    );
  } else if (subView.type === 'unitDetail') {
    content = (
      <UnitDetail
        unitKey={subView.unitKey}
        studiedCards={learningStats.unitStudied[subView.unitKey] ?? {}}
        progress={derived.getUnitProgress(subView.unitKey)}
        onBack={() => navigateToTab(subView.returnTab)}
        onGoHome={() => navigateToTab('home')}
        onStartFlashcards={(uk) => openStudy(uk, subView.returnTab)}
        onStartUnitQuiz={() => startVocabMatchQuiz(subView.returnTab)}
      />
    );
  } else if (subView.type === 'study') {
    content = (
      <FlashcardStudy
        unitKey={subView.unitKey}
        bookmarkedCards={bookmarkedCards}
        onToggleBookmark={toggleCardBookmark}
        onMarkCardStudied={markCardStudied}
        onBack={() => navigateToTab(subView.returnTab)}
        onGoHome={() => navigateToTab('home')}
        onStartQuiz={() => startVocabMatchQuiz(subView.returnTab)}
      />
    );
  } else if (subView.type === 'listeningQuiz') {
    content = (
      <ListeningQuiz
        title={subView.title}
        questions={subView.questions}
        isCustom={subView.isCustom}
        onBack={() => navigateToTab(subView.returnTab)}
        onGoHome={() => navigateToTab('home')}
        onComplete={(record) => handleQuizComplete(record, subView.returnTab)}
      />
    );
  } else if (subView.type === 'vocabQuiz') {
    content = (
      <VocabQuiz
        title={subView.title}
        questions={subView.questions}
        isCustom={subView.isCustom}
        onBack={() => navigateToTab(subView.returnTab)}
        onGoHome={() => navigateToTab('home')}
        onComplete={(record) => handleQuizComplete(record, subView.returnTab)}
      />
    );
  } else if (subView.type === 'quizResult') {
    const returnLabel =
      subView.returnTab === 'quiz' ? '返回測驗' : '返回主頁';
    content = (
      <QuizResult
        record={lastQuizRecord}
        returnLabel={returnLabel}
        onRetry={() => handleRetryFromResult(subView.returnTab)}
        onBack={() => navigateToTab(subView.returnTab)}
        onGoHome={() => navigateToTab('home')}
      />
    );
  } else if (subView.type === 'vocabLibrary') {
    content = (
      <VocabLibrary
        masteredVocab={masteredVocab}
        vlCount={derived.vlCount}
        onToggleMastered={toggleVocabMastered}
        onBack={() => navigateToTab(subView.returnTab)}
        onGoHome={() => navigateToTab('home')}
      />
    );
  } else {
    content = (
      <NavigationShell activeTab={activeTab} onSelectTab={navigateToTab}>
        {activeTab === 'home' && (
          <LearningHome
            todayMins={derived.todayMins}
            todayPct={derived.todayPct}
            todayGoalReached={derived.todayGoalReached}
            masteredTotal={derived.masteredTotal}
            unit02Pct={derived.getUnitProgress('unit02').pct}
            onNavigateTab={navigateToTab}
            onStartStudy={(uk) => openStudy(uk, 'home')}
            onOpenHangulChart={() => openHangulChart('home')}
            onStartDailyListeningQuiz={() => startDailyListeningQuiz('home')}
            onStartVocabMatchQuiz={() => startVocabMatchQuiz('home')}
          />
        )}

        {activeTab === 'lessons' && (
          <CourseList
            getUnitProgress={derived.getUnitProgress}
            onOpenHangulChart={() => openHangulChart('lessons')}
            onOpenUnitDetail={(uk) => openUnitDetail(uk, 'lessons')}
            onStartStudy={(uk) => openStudy(uk, 'lessons')}
            onOpenVocabLibrary={() => openVocabLibrary('lessons')}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizHub
            accPct={derived.accPct}
            quizCount={derived.quizCount}
            reviewCount={derived.reviewCount}
            todayGoalReached={derived.todayGoalReached}
            onOpenLastResult={() =>
              pushNavState(activeTab, { type: 'quizResult', returnTab: 'quiz' })
            }
            onStartDailyListeningQuiz={() => startDailyListeningQuiz('quiz')}
            onStartVocabMatchQuiz={() => startVocabMatchQuiz('quiz')}
            onStartReviewStudy={(uk) => openStudy(uk, 'quiz')}
            onStartHangulListeningQuiz={() => startHangulListeningQuiz('quiz')}
            onStartRandom700Quiz={() => startRandom700Quiz('quiz')}
            onStartReverseZhToKrQuiz={() => startReverseZhToKrQuiz('quiz')}
            onStartTravelScenarioQuiz={() => startTravelScenarioQuiz('quiz')}
          />
        )}

        {activeTab === 'progress' && (
          <LearningProgress
            totalMins={derived.totalMins}
            avgDaily={derived.avgDaily}
            deltaPct={derived.deltaPct}
            sundayBarHeightPx={derived.sundayBarHeightPx}
            todayGoalReached={derived.todayGoalReached}
            masteredTotal={derived.masteredTotal}
            weeklyAdded={derived.weeklyAdded}
            accPct={derived.accPct}
            quizCount={derived.quizCount}
            reviewCount={derived.reviewCount}
            getUnitProgress={derived.getUnitProgress}
            onOpenHangulChart={() => openHangulChart('progress')}
            onOpenUnitDetail={(uk) => openUnitDetail(uk, 'progress')}
            onStartStudy={(uk) => openStudy(uk, 'progress')}
          />
        )}
      </NavigationShell>
    );
  }

  return (
    <>
      {content}
      <SpeechStatusToast hasBottomNav={subView.type === 'tab'} />
    </>
  );
}
