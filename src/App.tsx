import React, { Suspense, lazy } from 'react';
import { AppShell } from './components/layout/AppShell';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { ToastOverlays } from './components/common/ToastOverlays';
import { useLexora } from './context/LexoraContext';

const HomeDashboard = lazy(() =>
  import('./components/dashboard/HomeDashboard').then((m) => ({
    default: m.HomeDashboard,
  }))
);
const VocabularySection = lazy(() =>
  import('./components/vocabulary/VocabularySection').then((m) => ({
    default: m.VocabularySection,
  }))
);
const GrammarSection = lazy(() =>
  import('./components/learn/GrammarSection').then((m) => ({
    default: m.GrammarSection,
  }))
);
const DailyLessonsSection = lazy(() =>
  import('./components/learn/DailyLessonsSection').then((m) => ({
    default: m.DailyLessonsSection,
  }))
);
const FlashcardsSection = lazy(() =>
  import('./components/practice/FlashcardsSection').then((m) => ({
    default: m.FlashcardsSection,
  }))
);
const PronunciationSection = lazy(() =>
  import('./components/practice/PronunciationSection').then((m) => ({
    default: m.PronunciationSection,
  }))
);
const RevisionSection = lazy(() =>
  import('./components/practice/RevisionSection').then((m) => ({
    default: m.RevisionSection,
  }))
);
const QuizSection = lazy(() =>
  import('./components/quiz/QuizSection').then((m) => ({
    default: m.QuizSection,
  }))
);
const ProgressSection = lazy(() =>
  import('./components/progress/ProgressSection').then((m) => ({
    default: m.ProgressSection,
  }))
);
const ProfileSettingsSection = lazy(() =>
  import('./components/profile/ProfileSettingsSection').then((m) => ({
    default: m.ProfileSettingsSection,
  }))
);

const SectionLoader: React.FC = () => (
  <div className="py-16 flex flex-col items-center justify-center gap-3 text-muted">
    <div className="w-8 h-8 rounded-full border-3 border-[#58CC02] border-t-transparent animate-spin" />
    <span className="text-xs font-semibold">Loading section...</span>
  </div>
);

const MainWorkspace: React.FC = () => {
  const { activeTab, learnSubTab, practiceSubTab } = useLexora();

  const renderSectionContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeDashboard />;

      case 'learn':
        if (learnSubTab === 'vocabulary') return <VocabularySection />;
        if (learnSubTab === 'grammar') return <GrammarSection />;
        return <DailyLessonsSection />;

      case 'practice':
        if (practiceSubTab === 'pronunciation') return <PronunciationSection />;
        if (practiceSubTab === 'revision') return <RevisionSection />;
        return <FlashcardsSection />;

      case 'quiz':
        return <QuizSection />;

      case 'progress':
        return <ProgressSection />;

      case 'profile':
        return <ProfileSettingsSection />;
    }
  };

  return (
    <AppShell>
      <Suspense fallback={<SectionLoader />}>{renderSectionContent()}</Suspense>
    </AppShell>
  );
};

export function App() {
  const { state } = useLexora();

  return (
    <>
      {state.profile.onboardingComplete ? <MainWorkspace /> : <OnboardingFlow />}
      <ToastOverlays />
    </>
  );
}

export default App;
