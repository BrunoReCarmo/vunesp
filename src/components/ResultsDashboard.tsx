import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock,
  FileEdit,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { AlternativeKey, CompletedExamResult } from '../types/exam';
import { formatTime } from '../utils/scoring';

interface ResultsDashboardProps {
  result: CompletedExamResult;
  onBackToCatalog: () => void;
  onRetakeExam: (examId: string) => void;
}

type ReviewFilter = 'todas' | 'erradas' | 'acertadas' | 'marcadas';

const ALTERNATIVE_KEYS: AlternativeKey[] = ['A', 'B', 'C', 'D', 'E'];

export function ResultsDashboard({
  result,
  onBackToCatalog,
  onRetakeExam,
}: ResultsDashboardProps) {
  const [filter, setFilter] = useState<ReviewFilter>('todas');
  const [viewTab, setViewTab] = useState<'resumo' | 'revisao' | 'redacao'>('resumo');

  const isPartialExam = result.totalQuestoesPresentes < result.totalQuestoesEdital;

  const filterCounts = useMemo(() => {
    let erradas = 0;
    let acertadas = 0;
    let marcadas = 0;

    for (const q of result.questionsSnapshot) {
      const selected = result.answers[q.id];
      if (selected === q.gabarito) acertadas += 1;
      else if (selected && selected !== q.gabarito) erradas += 1;

      if (result.markedForReview.includes(q.id)) marcadas += 1;
    }

    return {
      todas: result.questionsSnapshot.length,
      erradas,
      acertadas,
      marcadas,
    };
  }, [result]);

  const filteredQuestions = useMemo(() => {
    return result.questionsSnapshot.filter((q) => {
      const selected = result.answers[q.id];
      if (filter === 'acertadas') return selected === q.gabarito;
      if (filter === 'erradas') return Boolean(selected && selected !== q.gabarito);
      if (filter === 'marcadas') return result.markedForReview.includes(q.id);
      return true;
    });
  }, [filter, result]);

  const formattedDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(result.completedAt));
    } catch {
      return result.completedAt;
    }
  }, [result.completedAt]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Action & Title Row */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center dark:border-slate-800">
        <div>
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar aos Simulados
          </button>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            Boletim de Desempenho · Edital TJSP2607
          </h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{result.examTitle}</span>
            <span aria-hidden="true">·</span>
            <span>Finalizado em {formattedDate}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="h-3.5 w-3.5" />
              Tempo utilizado: {formatTime(result.durationSecondsSpent)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onRetakeExam(result.examId)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 sm:self-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-4 w-4" />
          Refazer Simulado
        </button>
      </div>

      {/* Section View Switcher */}
      <div className="mt-6 flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-fit dark:bg-slate-900">
        <button
          type="button"
          onClick={() => setViewTab('resumo')}
          className={`cursor-pointer whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            viewTab === 'resumo'
              ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
          }`}
        >
          Desempenho e Blocos
        </button>
        <button
          type="button"
          onClick={() => setViewTab('revisao')}
          className={`cursor-pointer whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            viewTab === 'revisao'
              ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
          }`}
        >
          Revisão Comentada ({result.totalQuestoesPresentes})
        </button>
        <button
          type="button"
          onClick={() => setViewTab('redacao')}
          className={`cursor-pointer whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            viewTab === 'redacao'
              ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
          }`}
        >
          Redação ({result.essayLineCount} linhas)
        </button>
      </div>

      {viewTab === 'resumo' && (
        <div className="mt-6 space-y-8">
          {/* Top KPI Row */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Nota Geral */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Nota Geral Oficial (Total de acertos / 70) × 10
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-mono text-4xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {result.notaGeralEdital.toFixed(2).replace('.', ',')}
                </span>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  / 10,00
                </span>
              </div>
              {isPartialExam && (
                <p className="mt-2 text-xs tabular-nums text-blue-700 dark:text-blue-400">
                  Aproveitamento na amostra ({result.totalQuestoesPresentes} questões):{' '}
                  <strong>{result.notaProporcionalPresentes.toFixed(2).replace('.', ',')} / 10</strong>
                </p>
              )}
            </div>

            {/* Resumo de Acertos */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Balanço de Questões
              </p>
              <div className="mt-3 grid grid-cols-3 gap-3 tabular-nums">
                <div>
                  <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                    {result.totalAcertos}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Acertos</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-700 dark:text-red-400">
                    {result.totalErros}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Erros</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-700 dark:text-slate-300">
                    {result.totalEmBranco}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Em branco</p>
                </div>
              </div>
            </div>

            {/* Situação Eliminatória */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Situação pelos Critérios Eliminatórios
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                {result.aprovadoGeral ? (
                  <>
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    <span className="text-base font-bold text-emerald-800 dark:text-emerald-300">
                      HABILITADO NOS BLOCOS I E II
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-6 w-6 shrink-0 text-red-700 dark:text-red-400" />
                    <span className="text-base font-bold text-red-800 dark:text-red-300">
                      ELIMINADO NO EDITAL
                    </span>
                  </>
                )}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {isPartialExam
                  ? 'Caderno parcial avaliado com os mínimos absolutos oficiais (8 no Bloco I e 15 no Bloco II).'
                  : 'Exige mínimo de 50% no Bloco I (8/16) e 50% no Bloco II (15/30).'}
              </p>
            </div>
          </section>

          {/* Blocks Breakdown */}
          <section>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Apuração por Blocos (Edital TJSP2607)
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {result.blocos.map((bloco) => {
                const isApproved = bloco.status === 'APROVADO NO BLOCO';
                const isEliminated = bloco.status === 'ELIMINADO NO BLOCO';

                return (
                  <div
                    key={bloco.bloco}
                    className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {bloco.natureza}
                        </p>
                        <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
                          {bloco.nome}
                        </h3>
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between tabular-nums">
                      <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                        {bloco.acertos}
                        <span className="ml-1 text-sm font-normal text-slate-500 dark:text-slate-400">
                          / {bloco.questoesEdital} do edital
                        </span>
                      </p>
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {bloco.percentualEdital.toFixed(1)}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isApproved
                            ? 'bg-emerald-600 dark:bg-emerald-500'
                            : isEliminated
                              ? 'bg-red-600 dark:bg-red-500'
                              : 'bg-blue-600 dark:bg-blue-500'
                        }`}
                        style={{ width: `${Math.min(100, bloco.percentualEdital)}%` }}
                      />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                      <div className="flex items-center gap-1.5 text-xs font-bold">
                        {isApproved && (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                            <span className="text-emerald-800 dark:text-emerald-300">
                              APROVADO NO BLOCO
                            </span>
                          </>
                        )}
                        {isEliminated && (
                          <>
                            <XCircle className="h-4 w-4 text-red-700 dark:text-red-400" />
                            <span className="text-red-800 dark:text-red-300">
                              ELIMINADO NO BLOCO
                            </span>
                          </>
                        )}
                        {bloco.status === 'CLASSIFICATÓRIO' && (
                          <>
                            <MinusCircle className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                            <span className="text-blue-800 dark:text-blue-300">
                              APENAS CLASSIFICATÓRIO
                            </span>
                          </>
                        )}
                      </div>

                      <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                        {bloco.minimoExigido !== null
                          ? `Mínimo: ${bloco.minimoExigido} acertos`
                          : 'Sem mínimo eliminatório'}
                      </span>
                    </div>

                    {bloco.questoesPresentes < bloco.questoesEdital && (
                      <p className="mt-2 text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                        Neste caderno parcial: {bloco.acertos}/{bloco.questoesPresentes} questões (
                        {bloco.percentualPresentes.toFixed(0)}%)
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Discipline Performance */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Desempenho por Disciplina
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Distribuição oficial das 11 matérias do concurso de Escrevente TJ-SP
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewTab('revisao')}
                className="cursor-pointer self-start text-sm font-semibold text-blue-700 hover:underline sm:self-auto dark:text-blue-400"
              >
                Abrir Revisão Comentada →
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
              {result.disciplinas.map((item) => {
                const hasQuestions = item.questoesPresentes > 0;
                const pct = item.percentualPresentes;

                return (
                  <div key={item.disciplina} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <div className="min-w-0">
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {item.disciplina}
                        </span>
                        <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                          Bloco {item.bloco}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                        {hasQuestions ? (
                          <>
                            {item.acertos}/{item.questoesPresentes} ({pct.toFixed(0)}%)
                          </>
                        ) : (
                          <span className="text-slate-400 dark:text-slate-500">
                            0/0 neste caderno (Edital: {item.questoesEdital}q)
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full ${
                          !hasQuestions
                            ? 'bg-transparent'
                            : pct >= 70
                              ? 'bg-emerald-600 dark:bg-emerald-500'
                              : pct >= 50
                                ? 'bg-blue-600 dark:bg-blue-500'
                                : 'bg-amber-600 dark:bg-amber-500'
                        }`}
                        style={{ width: `${hasQuestions ? pct : 0}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {viewTab === 'revisao' && (
        <div className="mt-6 space-y-6">
          {/* Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
              {(
                [
                  { id: 'todas', label: `Todas (${filterCounts.todas})` },
                  { id: 'erradas', label: `Erradas (${filterCounts.erradas})` },
                  { id: 'acertadas', label: `Acertadas (${filterCounts.acertadas})` },
                  { id: 'marcadas', label: `Marcadas (${filterCounts.marcadas})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    filter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                Nenhuma questão corresponde ao filtro selecionado.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredQuestions.map((q) => {
                const userAnswer = result.answers[q.id];
                const isCorrect = userAnswer === q.gabarito;
                const isBlank = !userAnswer;
                const isMarked = result.markedForReview.includes(q.id);

                return (
                  <article
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-semibold text-blue-700 dark:text-blue-400">
                            Bloco {q.bloco}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{q.disciplina}</span>
                          <span aria-hidden="true">·</span>
                          <span>{q.assunto}</span>
                          {q.anoReferencia && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{q.anoReferencia}</span>
                            </>
                          )}
                        </div>
                        <h3 className="mt-1 text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                          Questão {String(q.id).padStart(2, '0')}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                        {isMarked && (
                          <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400">
                            <Bookmark className="h-3.5 w-3.5 fill-current" />
                            Marcada
                          </span>
                        )}
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" />
                            Acertou ({q.gabarito})
                          </span>
                        ) : isBlank ? (
                          <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                            <MinusCircle className="h-4 w-4" />
                            Em branco · Gabarito: {q.gabarito}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-red-700 dark:text-red-400">
                            <XCircle className="h-4 w-4" />
                            Errou (Marcou {userAnswer} · Gabarito: {q.gabarito})
                          </span>
                        )}
                      </div>
                    </div>

                    {q.textoBase && (
                      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                        <p className="font-serif text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          {q.textoBase}
                        </p>
                      </div>
                    )}

                    <p className="mt-4 text-[15px] font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                      {q.enunciado}
                    </p>

                    <div className="mt-4 space-y-2">
                      {ALTERNATIVE_KEYS.map((letter) => {
                        const isOfficial = q.gabarito === letter;
                        const isUserChoice = userAnswer === letter;

                        let rowClass =
                          'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                        if (isOfficial) {
                          rowClass =
                            'border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-100';
                        } else if (isUserChoice && !isOfficial) {
                          rowClass =
                            'border-red-300 bg-red-50/70 text-red-950 dark:border-red-800 dark:bg-red-950/30 dark:text-red-100';
                        }

                        return (
                          <div
                            key={letter}
                            className={`flex items-start justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-sm ${rowClass}`}
                          >
                            <div className="flex items-start gap-3">
                              <span className="mt-0.5 font-mono text-xs font-bold">
                                {letter})
                              </span>
                              <span className="leading-relaxed">{q.alternativas[letter]}</span>
                            </div>

                            <div className="shrink-0 text-xs font-semibold">
                              {isOfficial && isUserChoice && (
                                <span className="text-emerald-700 dark:text-emerald-400">
                                  Sua resposta · Gabarito
                                </span>
                              )}
                              {isOfficial && !isUserChoice && (
                                <span className="text-emerald-700 dark:text-emerald-400">
                                  Gabarito Oficial
                                </span>
                              )}
                              {!isOfficial && isUserChoice && (
                                <span className="text-red-700 dark:text-red-400">
                                  Sua resposta
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Explanatory Commentary */}
                    <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        Comentário Explicativo
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {q.comentario}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {viewTab === 'redacao' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <FileEdit className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Texto Redigido
                </h2>
              </div>
              <span className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                {result.essayLineCount} / 30 linhas estimadas
              </span>
            </div>

            {result.essayText.trim() ? (
              <div className="mt-4 whitespace-pre-wrap font-serif text-[15px] leading-relaxed text-slate-800 dark:text-slate-200">
                {result.essayText}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                Nenhum texto foi redigido na aba de Redação durante este simulado.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Autoavaliação Vunesp
            </h3>
            {result.essayPromptSnapshot ? (
              <div className="mt-3 space-y-3">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {result.essayPromptSnapshot.titulo}
                </p>
                <ul className="space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {result.essayPromptSnapshot.criteriosAvaliacao.map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                        {idx + 1}.
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Verifique adequação ao tema, coerência argumentativa, coesão e norma-padrão da
                língua portuguesa (15 a 30 linhas).
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
