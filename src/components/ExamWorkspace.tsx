import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  FileEdit,
  LayoutGrid,
  Moon,
  Pause,
  Play,
  Scissors,
  Sun,
  X,
} from 'lucide-react';
import {
  AlternativeKey,
  EDITAL_BLOCK_RULES,
  ExamBlock,
  ExamProgress,
  MockExam,
} from '../types/exam';
import { countWords, estimateVunespEssayLines, formatTime } from '../utils/scoring';

interface ExamWorkspaceProps {
  exam: MockExam;
  progress: ExamProgress;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onUpdateProgress: (updater: (prev: ExamProgress) => ExamProgress) => void;
  onSaveAndExit: () => void;
  onFinishExam: () => void;
}

const ALTERNATIVE_KEYS: AlternativeKey[] = ['A', 'B', 'C', 'D', 'E'];

export function ExamWorkspace({
  exam,
  progress,
  theme,
  onToggleTheme,
  onUpdateProgress,
  onSaveAndExit,
  onFinishExam,
}: ExamWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<'objetiva' | 'redacao'>('objetiva');
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [showFinishModal, setShowFinishModal] = useState(false);
  const [showFull70Grid, setShowFull70Grid] = useState(exam.questoes.length >= 70);

  const questions = exam.questoes;
  const safeIndex = Math.min(
    Math.max(0, progress.currentQuestionIndex),
    Math.max(0, questions.length - 1)
  );
  const currentQuestion = questions[safeIndex];

  // Countdown timer tick
  useEffect(() => {
    if (progress.isPaused || progress.remainingSeconds <= 0) return;

    const timerId = window.setInterval(() => {
      onUpdateProgress((prev) => {
        if (prev.isPaused || prev.remainingSeconds <= 0) return prev;
        return {
          ...prev,
          remainingSeconds: Math.max(0, prev.remainingSeconds - 1),
          lastUpdatedAt: new Date().toISOString(),
        };
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [progress.isPaused, progress.remainingSeconds, onUpdateProgress]);

  const answeredCount = Object.keys(progress.answers).length;
  const blankCount = Math.max(0, questions.length - answeredCount);
  const markedCount = progress.markedForReview.length;

  const isLowTime = progress.remainingSeconds <= 15 * 60;
  const essayLines = useMemo(
    () => estimateVunespEssayLines(progress.essayText),
    [progress.essayText]
  );
  const essayWords = useMemo(() => countWords(progress.essayText), [progress.essayText]);
  const essayChars = progress.essayText.length;

  const questionsByBlock = useMemo(() => {
    return {
      I: questions.filter((q) => q.bloco === 'I'),
      II: questions.filter((q) => q.bloco === 'II'),
      III: questions.filter((q) => q.bloco === 'III'),
    };
  }, [questions]);

  const official70Slots = useMemo(() => {
    const mapById = new Map<number, number>();
    questions.forEach((q, idx) => mapById.set(q.id, idx));

    const buildRange = (start: number, end: number) =>
      Array.from({ length: end - start + 1 }, (_, i) => {
        const num = start + i;
        return {
          num,
          questionIndex: mapById.get(num),
          question: mapById.has(num) ? questions[mapById.get(num)!] : undefined,
        };
      });

    return {
      I: buildRange(1, 16),
      II: buildRange(17, 46),
      III: buildRange(47, 70),
    };
  }, [questions]);

  function handleSelectAlternative(questionId: number, key: AlternativeKey) {
    onUpdateProgress((prev) => {
      const current = prev.answers[questionId];
      const nextAnswers = { ...prev.answers };
      if (current === key) {
        delete nextAnswers[questionId];
      } else {
        nextAnswers[questionId] = key;
      }

      // If user selects an eliminated alternative, un-eliminate it automatically
      const prevEliminated = prev.eliminated[questionId] ?? [];
      const nextEliminated = {
        ...prev.eliminated,
        [questionId]:
          current !== key
            ? prevEliminated.filter((item) => item !== key)
            : prevEliminated,
      };

      return {
        ...prev,
        answers: nextAnswers,
        eliminated: nextEliminated,
        lastUpdatedAt: new Date().toISOString(),
      };
    });
  }

  function handleToggleEliminate(questionId: number, key: AlternativeKey) {
    onUpdateProgress((prev) => {
      const prevList = prev.eliminated[questionId] ?? [];
      const isEliminated = prevList.includes(key);
      const nextList = isEliminated
        ? prevList.filter((item) => item !== key)
        : [...prevList, key];

      const nextAnswers = { ...prev.answers };
      if (!isEliminated && nextAnswers[questionId] === key) {
        delete nextAnswers[questionId];
      }

      return {
        ...prev,
        answers: nextAnswers,
        eliminated: {
          ...prev.eliminated,
          [questionId]: nextList,
        },
        lastUpdatedAt: new Date().toISOString(),
      };
    });
  }

  function handleToggleReview(questionId: number) {
    onUpdateProgress((prev) => {
      const exists = prev.markedForReview.includes(questionId);
      const nextMarked = exists
        ? prev.markedForReview.filter((id) => id !== questionId)
        : [...prev.markedForReview, questionId];
      return {
        ...prev,
        markedForReview: nextMarked,
        lastUpdatedAt: new Date().toISOString(),
      };
    });
  }

  function handleClearAnswer(questionId: number) {
    onUpdateProgress((prev) => {
      const nextAnswers = { ...prev.answers };
      delete nextAnswers[questionId];
      return {
        ...prev,
        answers: nextAnswers,
        lastUpdatedAt: new Date().toISOString(),
      };
    });
  }

  function handleJumpToQuestion(index: number) {
    onUpdateProgress((prev) => ({
      ...prev,
      currentQuestionIndex: index,
      lastUpdatedAt: new Date().toISOString(),
    }));
    setActiveTab('objetiva');
    setMobileSheetOpen(false);
  }

  function handleTogglePause() {
    onUpdateProgress((prev) => ({
      ...prev,
      isPaused: !prev.isPaused,
      lastUpdatedAt: new Date().toISOString(),
    }));
  }

  function handleEssayChange(value: string) {
    onUpdateProgress((prev) => ({
      ...prev,
      essayText: value,
      lastUpdatedAt: new Date().toISOString(),
    }));
  }

  const renderAnswerGridContent = () => (
    <div className="flex flex-col gap-5">
      {/* Counters */}
      <div className="grid grid-cols-3 gap-2 border-b border-slate-200 pb-4 text-center dark:border-slate-800">
        <div className="rounded-lg bg-slate-100/80 px-2 py-2 dark:bg-slate-800/70">
          <p className="text-base font-bold tabular-nums text-blue-700 dark:text-blue-400">
            {answeredCount}
          </p>
          <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
            Respondidas
          </p>
        </div>
        <div className="rounded-lg bg-slate-100/80 px-2 py-2 dark:bg-slate-800/70">
          <p className="text-base font-bold tabular-nums text-slate-800 dark:text-slate-200">
            {blankCount}
          </p>
          <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
            Em branco
          </p>
        </div>
        <div className="rounded-lg bg-slate-100/80 px-2 py-2 dark:bg-slate-800/70">
          <p className="text-base font-bold tabular-nums text-amber-700 dark:text-amber-400">
            {markedCount}
          </p>
          <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
            Revisão
          </p>
        </div>
      </div>

      {/* Mode switch for partial exams */}
      {questions.length < 70 && (
        <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-100 p-1 text-xs dark:bg-slate-800/80">
          <button
            type="button"
            onClick={() => setShowFull70Grid(false)}
            className={`flex-1 cursor-pointer rounded-md px-2.5 py-1.5 font-medium transition-colors ${
              !showFull70Grid
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Do simulado ({questions.length})
          </button>
          <button
            type="button"
            onClick={() => setShowFull70Grid(true)}
            className={`flex-1 cursor-pointer rounded-md px-2.5 py-1.5 font-medium transition-colors ${
              showFull70Grid
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Grade 1 a 70
          </button>
        </div>
      )}

      {/* Blocks Grid */}
      {(['I', 'II', 'III'] as ExamBlock[]).map((blocoKey) => {
        const rule = EDITAL_BLOCK_RULES[blocoKey];
        const blockQs = questionsByBlock[blocoKey];

        if (!showFull70Grid) {
          return (
            <div key={blocoKey}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {rule.nome}
                </span>
                <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                  {blockQs.length}q
                </span>
              </div>

              {blockQs.length === 0 ? (
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  Nenhuma questão neste bloco.
                </p>
              ) : (
                <div className="grid grid-cols-5 gap-1.5">
                  {blockQs.map((q) => {
                    const idx = questions.findIndex((item) => item.id === q.id);
                    const selected = progress.answers[q.id];
                    const isMarked = progress.markedForReview.includes(q.id);
                    const isCurrent = idx === safeIndex && activeTab === 'objetiva';

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => handleJumpToQuestion(idx)}
                        title={`Questão ${q.id}${selected ? ` · Resposta ${selected}` : ' · Em branco'}${isMarked ? ' · Marcada para revisão' : ''}`}
                        className={`relative flex h-10 cursor-pointer flex-col items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition-colors ${
                          isCurrent
                            ? 'ring-2 ring-blue-600 ring-offset-1 dark:ring-blue-400 dark:ring-offset-slate-900'
                            : ''
                        } ${
                          selected
                            ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-600 dark:bg-blue-600'
                            : isMarked
                              ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-200'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="leading-none">{q.id}</span>
                        {selected && (
                          <span className="mt-0.5 text-[10px] leading-none opacity-90">
                            {selected}
                          </span>
                        )}
                        {isMarked && (
                          <span
                            aria-label="Marcada para revisão"
                            className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-white"
                          >
                            !
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        }

        // Full 1 to 70 Official Vunesp Answer Sheet View
        const slots = official70Slots[blocoKey];
        return (
          <div key={blocoKey}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {rule.nome}
              </span>
              <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                {slots[0].num}–{slots[slots.length - 1].num}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {slots.map((slot) => {
                if (slot.questionIndex === undefined || !slot.question) {
                  return (
                    <div
                      key={slot.num}
                      title={`Posição ${slot.num} não incluída neste simulado parcial`}
                      className="flex h-9 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 text-xs tabular-nums text-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-700"
                    >
                      {slot.num}
                    </div>
                  );
                }

                const q = slot.question;
                const selected = progress.answers[q.id];
                const isMarked = progress.markedForReview.includes(q.id);
                const isCurrent = slot.questionIndex === safeIndex && activeTab === 'objetiva';

                return (
                  <button
                    key={slot.num}
                    type="button"
                    onClick={() => handleJumpToQuestion(slot.questionIndex!)}
                    title={`Questão ${q.id}${selected ? ` · Resposta ${selected}` : ' · Em branco'}${isMarked ? ' · Marcada para revisão' : ''}`}
                    className={`relative flex h-9 cursor-pointer flex-col items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition-colors ${
                      isCurrent
                        ? 'ring-2 ring-blue-600 ring-offset-1 dark:ring-blue-400 dark:ring-offset-slate-900'
                        : ''
                    } ${
                      selected
                        ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-600 dark:bg-blue-600'
                        : isMarked
                          ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="leading-none">{slot.num}</span>
                    {selected && (
                      <span className="text-[9px] leading-none opacity-90">{selected}</span>
                    )}
                    {isMarked && (
                      <span
                        aria-label="Marcada para revisão"
                        className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-white"
                      >
                        !
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Legend */}
      <div className="border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-blue-700 dark:bg-blue-600" />
            <span>Respondida</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900" />
            <span>Em branco</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-white">
              !
            </span>
            <span>Revisão</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded ring-2 ring-blue-600 dark:ring-blue-400" />
            <span>Atual</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Fixed Exam Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Left: Save/Exit & Exam Title */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onSaveAndExit}
              title="Salvar progresso e voltar ao início"
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Salvar e Sair</span>
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
                {exam.titulo}
              </p>
            </div>
          </div>

          {/* Right: Countdown + Pause/Resume + Theme + Finish */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums sm:text-base ${
                isLowTime
                  ? 'border-red-300 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300'
                  : 'border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100'
              }`}
              title="Cronômetro regressivo oficial"
            >
              <Clock className="h-4 w-4 shrink-0" />
              <span>{formatTime(progress.remainingSeconds)}</span>
            </div>

            <button
              type="button"
              onClick={handleTogglePause}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {progress.isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Retomar</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Pausar</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
              className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 sm:inline-flex dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setShowFinishModal(true)}
              className="cursor-pointer whitespace-nowrap rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 sm:px-4 sm:text-sm dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Finalizar Prova
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Sub-toolbar (not sticky on mobile so sticky cap stays minimal) */}
      <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('objetiva')}
              className={`inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === 'objetiva'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              Prova Objetiva ({answeredCount}/{questions.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('redacao')}
              className={`inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === 'redacao'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <FileEdit className="h-4 w-4" />
              Redação ({essayLines}/30 linhas)
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileSheetOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <LayoutGrid className="h-4 w-4" />
              Cartão-Resposta
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-8">
        {progress.isPaused ? (
          <div className="mx-auto my-12 max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
            <Pause className="mx-auto h-10 w-10 text-blue-700 dark:text-blue-400" />
            <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-slate-100">
              Prova Pausada
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              O cronômetro foi interrompido e o conteúdo da prova está oculto para manter o
              treinamento fiel às condições de exame. Seu progresso está salvo.
            </p>
            <p className="mt-4 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              Tempo restante: {formatTime(progress.remainingSeconds)}
            </p>
            <button
              type="button"
              onClick={handleTogglePause}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Play className="h-4 w-4" />
              Retomar Prova
            </button>
          </div>
        ) : activeTab === 'objetiva' && currentQuestion ? (
          <div className="flex items-start gap-8">
            {/* Left / Center: Question Area */}
            <section className="min-w-0 flex-1">
              <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
                {/* Unboxed Metadata & Bookmark Action */}
                <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center dark:border-slate-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-blue-700 dark:text-blue-400">
                        Bloco {currentQuestion.bloco}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{currentQuestion.disciplina}</span>
                      <span aria-hidden="true">·</span>
                      <span>{currentQuestion.assunto}</span>
                      {currentQuestion.anoReferencia && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{currentQuestion.anoReferencia}</span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-1.5 text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      Questão {String(currentQuestion.id).padStart(2, '0')}
                      <span className="ml-2 text-sm font-normal text-slate-500 dark:text-slate-400">
                        ({safeIndex + 1} de {questions.length})
                      </span>
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleReview(currentQuestion.id)}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors sm:self-auto ${
                      progress.markedForReview.includes(currentQuestion.id)
                        ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 ${
                        progress.markedForReview.includes(currentQuestion.id) ? 'fill-current' : ''
                      }`}
                    />
                    {progress.markedForReview.includes(currentQuestion.id)
                      ? 'Marcada para revisão'
                      : 'Marcar para revisão'}
                  </button>
                </div>

                {/* Base Text */}
                {currentQuestion.textoBase && (
                  <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/60">
                    <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Texto de apoio
                    </p>
                    <p className="max-w-[72ch] font-serif text-[16px] leading-[1.75] text-slate-800 dark:text-slate-200 whitespace-pre-line">
                      {currentQuestion.textoBase}
                    </p>
                  </div>
                )}

                {/* Question Enunciado */}
                <div className="mt-6">
                  <p className="max-w-[74ch] text-[16px] font-medium leading-[1.7] text-slate-900 dark:text-slate-100 whitespace-pre-line">
                    {currentQuestion.enunciado}
                  </p>
                </div>

                {/* 5 Alternatives (A-E) */}
                <div className="mt-6 flex flex-col gap-3">
                  {ALTERNATIVE_KEYS.map((letter) => {
                    const isSelected = progress.answers[currentQuestion.id] === letter;
                    const isEliminated = (
                      progress.eliminated[currentQuestion.id] ?? []
                    ).includes(letter);

                    return (
                      <div
                        key={letter}
                        className={`flex items-stretch justify-between gap-2 rounded-xl border transition-colors ${
                          isSelected
                            ? 'border-blue-600 bg-blue-50/70 dark:border-blue-500 dark:bg-blue-950/40'
                            : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectAlternative(currentQuestion.id, letter)}
                          className="flex flex-1 cursor-pointer items-start gap-3.5 px-4 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-blue-600"
                        >
                          <span
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                              isSelected
                                ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-500'
                                : isEliminated
                                  ? 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-600'
                                  : 'border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {isSelected ? <Check className="h-3.5 w-3.5" /> : letter}
                          </span>
                          <span
                            className={`text-[15px] leading-relaxed ${
                              isEliminated
                                ? 'line-through opacity-45 text-slate-500 dark:text-slate-500'
                                : isSelected
                                  ? 'font-medium text-slate-950 dark:text-slate-50'
                                  : 'text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {currentQuestion.alternativas[letter]}
                          </span>
                        </button>

                        <div className="flex items-center pr-2.5">
                          <button
                            type="button"
                            onClick={() => handleToggleEliminate(currentQuestion.id, letter)}
                            title={
                              isEliminated
                                ? `Restaurar alternativa ${letter}`
                                : `Riscar alternativa ${letter}`
                            }
                            aria-label={
                              isEliminated
                                ? `Restaurar alternativa ${letter}`
                                : `Riscar alternativa ${letter}`
                            }
                            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                              isEliminated
                                ? 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-300'
                            }`}
                          >
                            <Scissors className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Navigation */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safeIndex === 0}
                      onClick={() => handleJumpToQuestion(safeIndex - 1)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Anterior
                    </button>

                    {progress.answers[currentQuestion.id] && (
                      <button
                        type="button"
                        onClick={() => handleClearAnswer(currentQuestion.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                      >
                        <Eraser className="h-3.5 w-3.5" />
                        Deixar em branco
                      </button>
                    )}
                  </div>

                  {safeIndex < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => handleJumpToQuestion(safeIndex + 1)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                    >
                      Próxima
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab('redacao')}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      <FileEdit className="h-4 w-4" />
                      Ir para Redação
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* Right Sidebar: Cartão-Resposta (Desktop) */}
            <aside className="hidden w-80 shrink-0 rounded-xl border border-slate-200 bg-white p-5 lg:block xl:w-88 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Cartão-Resposta
                </h3>
                <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                  Edital TJSP2607
                </span>
              </div>
              {renderAnswerGridContent()}
            </aside>
          </div>
        ) : (
          /* Essay Tab */
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Essay Prompt & Motivating Texts */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
              {exam.redacao ? (
                <div>
                  <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                    Proposta Dissertativo-Argumentativa · Padrão Vunesp
                  </p>
                  <h2 className="mt-2 text-xl font-bold leading-snug text-slate-900 dark:text-slate-100">
                    {exam.redacao.titulo}
                  </h2>

                  <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Comando da Proposta
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                      {exam.redacao.proposta}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      Textos Motivadores
                    </h3>
                    {exam.redacao.textosMotivadores.map((texto, index) => (
                      <div
                        key={index}
                        className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0 dark:border-slate-800"
                      >
                        <p className="font-serif text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                          {texto}
                        </p>
                      </div>
                    ))}
                  </div>

                  {exam.redacao.criteriosAvaliacao.length > 0 && (
                    <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        Critérios de Avaliação (Banca Vunesp)
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {exam.redacao.criteriosAvaliacao.map((criterio, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-0.5 font-mono font-semibold text-blue-700 dark:text-blue-400">
                              {idx + 1}.
                            </span>
                            <span>{criterio}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-6">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    Prática Livre de Redação
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Este simulado importado não incluiu uma proposta específica de redação, mas
                    você pode utilizar a folha definitiva de 30 linhas ao lado para treinar sua
                    dissertação.
                  </p>
                </div>
              )}
            </section>

            {/* 30-Line Vunesp Definitive Sheet */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center dark:border-slate-800">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    Folha Definitiva de Redação (30 linhas)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Salvamento automático local durante toda a prova
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-medium tabular-nums">
                  <span
                    className={
                      essayLines > 30
                        ? 'font-semibold text-red-700 dark:text-red-400'
                        : essayLines >= 15
                          ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                          : 'text-slate-600 dark:text-slate-300'
                    }
                  >
                    {essayLines} / 30 linhas estimadas
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {essayWords} palavras
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {essayChars} caracteres
                  </span>
                </div>
              </div>

              {essayLines > 30 && (
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  Atenção: o texto ultrapassou a estimativa de 30 linhas da folha definitiva da
                  Vunesp.
                </div>
              )}

              {/* Ruled Paper Area */}
              <div className="mt-4 flex overflow-hidden rounded-xl border border-slate-200 bg-slate-50/40 dark:border-slate-800 dark:bg-slate-950/50">
                {/* Line numbers gutter (01 to 30) */}
                <div
                  aria-hidden="true"
                  className="select-none border-r border-slate-200 bg-slate-100/70 px-2.5 py-4 text-right font-mono text-xs leading-8 tabular-nums text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500"
                >
                  {Array.from({ length: 30 }, (_, i) => (
                    <div key={i} className="h-8">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                  ))}
                </div>

                <textarea
                  value={progress.essayText}
                  onChange={(e) => handleEssayChange(e.target.value)}
                  placeholder="Redija aqui seu texto dissertativo-argumentativo em norma-padrão..."
                  spellCheck
                  rows={30}
                  className="essay-sheet-lines min-h-[62rem] w-full resize-y bg-transparent px-4 py-4 font-serif text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-600"
                />
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Mobile Drawer for Cartão-Resposta */}
      {mobileSheetOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs lg:hidden">
          <div className="h-full w-full max-w-sm overflow-y-auto bg-white p-5 shadow-xl dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Cartão-Resposta
              </h3>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Fechar cartão-resposta"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderAnswerGridContent()}
          </div>
        </div>
      )}

      {/* Finish Confirmation Modal */}
      {showFinishModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Finalizar e Corrigir Prova?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Confira o resumo do seu cartão-resposta antes de encerrar o cronômetro e gerar o
              boletim de desempenho oficial (Edital TJSP2607):
            </p>

            <div className="mt-4 space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm tabular-nums dark:border-slate-800 dark:bg-slate-950">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Questões respondidas</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {answeredCount} de {questions.length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Questões em branco</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {blankCount}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Marcadas para revisão</span>
                <span className="font-semibold text-amber-700 dark:text-amber-400">
                  {markedCount}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Redação rascunhada</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {essayLines} linhas
                </span>
              </div>
            </div>

            {blankCount > 0 && (
              <p className="mt-3 text-xs font-medium text-amber-700 dark:text-amber-400">
                Você ainda possui {blankCount}{' '}
                {blankCount === 1 ? 'questão em branco' : 'questões em branco'}.
              </p>
            )}

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowFinishModal(false)}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Voltar à prova
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowFinishModal(false);
                  onFinishExam();
                }}
                className="cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                Confirmar e Corrigir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
