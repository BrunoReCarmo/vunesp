import {
  Clock,
  Download,
  FileText,
  Play,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { CompletedExamResult, ExamProgress, MockExam } from '../types/exam';
import { formatTime } from '../utils/scoring';

interface ExamCatalogProps {
  exams: MockExam[];
  activeProgress: ExamProgress | null;
  history: CompletedExamResult[];
  onStartExam: (exam: MockExam) => void;
  onResumeExam: () => void;
  onDiscardProgress: () => void;
  onDeleteCustomExam: (examId: string) => void;
  onOpenImporter: () => void;
  onOpenHistory: () => void;
}

export function ExamCatalog({
  exams,
  activeProgress,
  history,
  onStartExam,
  onResumeExam,
  onDiscardProgress,
  onDeleteCustomExam,
  onOpenImporter,
  onOpenHistory,
}: ExamCatalogProps) {
  const activeExam = activeProgress
    ? exams.find((e) => e.id === activeProgress.examId)
    : undefined;

  const latestAttempt = history[0];
  const bestScore =
    history.length > 0
      ? Math.max(...history.map((h) => h.notaGeralEdital))
      : null;

  function handleExportExam(exam: MockExam) {
    const cleanCopy = {
      id: exam.id,
      titulo: exam.titulo,
      descricao: exam.descricao,
      tempoMinutos: exam.tempoMinutos,
      questoes: exam.questoes,
      redacao: exam.redacao,
    };
    const blob = new Blob([JSON.stringify(cleanCopy, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${exam.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Overview */}
      <section className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
          Tribunal de Justiça de São Paulo · Banca Vunesp · Edital TJSP2607
        </p>
        <div className="mt-2 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
              Treinamento de Simulados para Escrevente Técnico Judiciário
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Ambiente completo de prova com cronômetro de 5h00min, eliminação visual de
              alternativas, folha definitiva de redação com 30 linhas e apuração fiel aos
              critérios eliminatórios e classificatórios do edital.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenImporter}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Upload className="h-4 w-4" />
              Importar Simulado JSON
            </button>
          </div>
        </div>

        {/* Edital structure strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Bloco I · Eliminatório
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              16 questões
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Língua Portuguesa · Mínimo 8 acertos (50%)
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Bloco II · Eliminatório
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              30 questões
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Conhecimentos em Direito · Mínimo 15 acertos (50%)
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Bloco III · Classificatório
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              24 questões
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Informática (9), RLM (7), Matemática (4), Atualidades/PCD (4)
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Duração e Dissertativa
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              5h00min · 30 linhas
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Nota Geral: (Acertos / 70) × 10 + Redação Vunesp
            </p>
          </div>
        </div>
      </section>

      {/* Active In-Progress Exam Banner */}
      {activeProgress && activeExam && (
        <section className="mt-8 rounded-xl border border-blue-200 bg-blue-50/70 p-5 dark:border-blue-900/70 dark:bg-blue-950/30">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">
                Prova em andamento salva localmente
              </p>
              <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {activeExam.titulo}
              </h2>
              <p className="mt-1 text-sm tabular-nums text-slate-600 dark:text-slate-300">
                {Object.keys(activeProgress.answers).length} de {activeExam.questoes.length}{' '}
                respondidas · Tempo restante: {formatTime(activeProgress.remainingSeconds)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onDiscardProgress}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-4 w-4" />
                Descartar
              </button>
              <button
                type="button"
                onClick={onResumeExam}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Play className="h-4 w-4" />
                Continuar Simulado
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Quick History Summary Strip */}
      {history.length > 0 && latestAttempt && (
        <section className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <div>
              <span className="text-slate-500 dark:text-slate-400">Simulados concluídos: </span>
              <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {history.length}
              </span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Última nota: </span>
              <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {latestAttempt.notaGeralEdital.toFixed(2).replace('.', ',')} / 10
              </span>
            </div>
            {bestScore !== null && (
              <div>
                <span className="text-slate-500 dark:text-slate-400">Melhor nota: </span>
                <span className="font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {bestScore.toFixed(2).replace('.', ',')} / 10
                </span>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onOpenHistory}
            className="cursor-pointer whitespace-nowrap text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            Ver evolução completa →
          </button>
        </section>
      )}

      {/* Available Mock Exams List */}
      <section className="mt-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Simulados Disponíveis
          </h2>
          <span className="text-sm tabular-nums text-slate-500 dark:text-slate-400">
            {exams.length} {exams.length === 1 ? 'caderno' : 'cadernos'}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {exams.map((exam) => {
            const b1 = exam.questoes.filter((q) => q.bloco === 'I').length;
            const b2 = exam.questoes.filter((q) => q.bloco === 'II').length;
            const b3 = exam.questoes.filter((q) => q.bloco === 'III').length;
            const isCurrentlyInProgress = activeProgress?.examId === exam.id;

            return (
              <article
                key={exam.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{exam.isBuiltIn ? 'Caderno Oficial Integrado' : 'Simulado Importado'}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{exam.questoes.length} questões</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{exam.tempoMinutos} min</span>
                    {exam.redacao && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Com Redação</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">
                    {exam.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {exam.descricao}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-100 pt-3.5 text-xs tabular-nums text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    <span>Bloco I: {b1}q</span>
                    <span>Bloco II: {b2}q</span>
                    <span>Bloco III: {b3}q</span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleExportExam(exam)}
                      title="Exportar caderno em JSON"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <Download className="h-3.5 w-3.5" />
                      JSON
                    </button>
                    {!exam.isBuiltIn && (
                      <button
                        type="button"
                        onClick={() => onDeleteCustomExam(exam.id)}
                        title="Excluir simulado importado"
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-700 transition-colors hover:bg-red-50 dark:border-red-900/60 dark:text-red-400 dark:hover:bg-red-950/40"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Excluir
                      </button>
                    )}
                  </div>

                  {isCurrentlyInProgress ? (
                    <button
                      type="button"
                      onClick={onResumeExam}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      <Play className="h-4 w-4" />
                      Retomar Prova
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onStartExam(exam)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                    >
                      <FileText className="h-4 w-4" />
                      Iniciar Simulado
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Subtle footer note */}
      <footer className="mt-14 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <p className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5" />
            Progresso, histórico e simulados importados são armazenados localmente no navegador.
          </p>
          <p>Referência oficial: Edital TJSP2607 · Banca Vunesp</p>
        </div>
      </footer>
    </main>
  );
}
