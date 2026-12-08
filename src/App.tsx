/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ExamCatalog } from './components/ExamCatalog';
import { ExamWorkspace } from './components/ExamWorkspace';
import { HistoryView } from './components/HistoryView';
import { JsonImporterModal } from './components/JsonImporterModal';
import { AppRoute, Navbar } from './components/Navbar';
import { ResultsDashboard } from './components/ResultsDashboard';
import { INITIAL_MOCK_EXAM } from './data/initialExam';
import { SIMULADO_ANTERIORES_02 } from './data/simuladoAnteriores02';
import { SIMULADO_ANTERIORES_03 } from './data/simuladoAnteriores03';
import { SIMULADO_PARTE_1 } from './data/simuladoParte1';
import { SIMULADO_COMPLETO_2026, SIMULADO_PARTE_2 } from './data/simuladoParte2';
import { CompletedExamResult, ExamProgress, MockExam } from './types/exam';
import { calculateExamResult } from './utils/scoring';
import {
  loadActiveProgress,
  loadCustomExams,
  loadExamHistory,
  loadTheme,
  saveActiveProgress,
  saveCustomExams,
  saveExamHistory,
  saveTheme,
} from './utils/storage';

type ViewMode =
  | { kind: 'catalog' }
  | { kind: 'history' }
  | { kind: 'exam' }
  | { kind: 'results'; result: CompletedExamResult };

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [customExams, setCustomExams] = useState<MockExam[]>(() => loadCustomExams());
  const [activeProgress, setActiveProgress] = useState<ExamProgress | null>(() =>
    loadActiveProgress()
  );
  const [history, setHistory] = useState<CompletedExamResult[]>(() => loadExamHistory());
  const [view, setView] = useState<ViewMode>({ kind: 'catalog' });
  const [importerOpen, setImporterOpen] = useState(false);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  // Persist active progress automatically
  useEffect(() => {
    saveActiveProgress(activeProgress);
  }, [activeProgress]);

  const allExams = useMemo(
    () => [
      SIMULADO_COMPLETO_2026,
      SIMULADO_PARTE_1,
      SIMULADO_PARTE_2,
      SIMULADO_ANTERIORES_02,
      SIMULADO_ANTERIORES_03,
      INITIAL_MOCK_EXAM,
      ...customExams,
    ],
    [customExams]
  );

  const activeExam = useMemo(() => {
    if (!activeProgress) return undefined;
    return allExams.find((e) => e.id === activeProgress.examId);
  }, [activeProgress, allExams]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleStartExam = useCallback((exam: MockExam) => {
    const now = new Date().toISOString();
    const freshProgress: ExamProgress = {
      examId: exam.id,
      answers: {},
      eliminated: {},
      markedForReview: [],
      currentQuestionIndex: 0,
      remainingSeconds: exam.tempoMinutos * 60,
      essayText: '',
      isPaused: false,
      startedAt: now,
      lastUpdatedAt: now,
    };
    setActiveProgress(freshProgress);
    setView({ kind: 'exam' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleResumeExam = useCallback(() => {
    if (!activeProgress || !activeExam) return;
    setView({ kind: 'exam' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeProgress, activeExam]);

  const handleDiscardProgress = useCallback(() => {
    setActiveProgress(null);
  }, []);

  const handleUpdateProgress = useCallback(
    (updater: (prev: ExamProgress) => ExamProgress) => {
      setActiveProgress((prev) => {
        if (!prev) return prev;
        return updater(prev);
      });
    },
    []
  );

  const handleSaveAndExit = useCallback(() => {
    setActiveProgress((prev) =>
      prev ? { ...prev, isPaused: true, lastUpdatedAt: new Date().toISOString() } : prev
    );
    setView({ kind: 'catalog' });
  }, []);

  const handleFinishExam = useCallback(() => {
    if (!activeProgress || !activeExam) return;

    const result = calculateExamResult({
      exam: activeExam,
      answers: activeProgress.answers,
      markedForReview: activeProgress.markedForReview,
      essayText: activeProgress.essayText,
      remainingSeconds: activeProgress.remainingSeconds,
    });

    const nextHistory = [result, ...history];
    setHistory(nextHistory);
    saveExamHistory(nextHistory);
    setActiveProgress(null);
    setView({ kind: 'results', result });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeProgress, activeExam, history]);

  const handleImportExam = useCallback(
    (exam: MockExam) => {
      const next = [exam, ...customExams];
      setCustomExams(next);
      saveCustomExams(next);
    },
    [customExams]
  );

  const handleDeleteCustomExam = useCallback(
    (examId: string) => {
      const next = customExams.filter((e) => e.id !== examId);
      setCustomExams(next);
      saveCustomExams(next);
      if (activeProgress?.examId === examId) {
        setActiveProgress(null);
      }
    },
    [customExams, activeProgress]
  );

  const handleDeleteAttempt = useCallback(
    (attemptId: string) => {
      const next = history.filter((item) => item.attemptId !== attemptId);
      setHistory(next);
      saveExamHistory(next);
    },
    [history]
  );

  const handleNavigate = useCallback((route: AppRoute) => {
    setView({ kind: route });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRetakeExam = useCallback(
    (examId: string) => {
      const found = allExams.find((e) => e.id === examId) ?? INITIAL_MOCK_EXAM;
      handleStartExam(found);
    },
    [allExams, handleStartExam]
  );

  if (view.kind === 'exam' && activeProgress && activeExam) {
    return (
      <ExamWorkspace
        exam={activeExam}
        progress={activeProgress}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onUpdateProgress={handleUpdateProgress}
        onSaveAndExit={handleSaveAndExit}
        onFinishExam={handleFinishExam}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        activeRoute={view.kind === 'history' ? 'history' : 'catalog'}
        onNavigate={handleNavigate}
        onOpenImporter={() => setImporterOpen(true)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        hasActiveProgress={Boolean(activeProgress && activeExam)}
        onResumeActiveExam={handleResumeExam}
        onStartDefaultExam={() => handleStartExam(SIMULADO_COMPLETO_2026)}
      />

      {view.kind === 'catalog' && (
        <ExamCatalog
          exams={allExams}
          activeProgress={activeProgress}
          history={history}
          onStartExam={handleStartExam}
          onResumeExam={handleResumeExam}
          onDiscardProgress={handleDiscardProgress}
          onDeleteCustomExam={handleDeleteCustomExam}
          onOpenImporter={() => setImporterOpen(true)}
          onOpenHistory={() => handleNavigate('history')}
        />
      )}

      {view.kind === 'history' && (
        <HistoryView
          history={history}
          onInspectResult={(result) => {
            setView({ kind: 'results', result });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onDeleteAttempt={handleDeleteAttempt}
          onGoToCatalog={() => handleNavigate('catalog')}
        />
      )}

      {view.kind === 'results' && (
        <ResultsDashboard
          result={view.result}
          onBackToCatalog={() => handleNavigate('catalog')}
          onRetakeExam={handleRetakeExam}
        />
      )}

      <JsonImporterModal
        isOpen={importerOpen}
        onClose={() => setImporterOpen(false)}
        onImportExam={handleImportExam}
      />
    </div>
  );
}
