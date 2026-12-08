import { useMemo, useState } from 'react';
import { CheckCircle2, Eye, FileText, Trash2, TrendingUp, XCircle } from 'lucide-react';
import { CompletedExamResult } from '../types/exam';
import { formatTime } from '../utils/scoring';

interface HistoryViewProps {
  history: CompletedExamResult[];
  onInspectResult: (result: CompletedExamResult) => void;
  onDeleteAttempt: (attemptId: string) => void;
  onGoToCatalog: () => void;
}

export function HistoryView({
  history,
  onInspectResult,
  onDeleteAttempt,
  onGoToCatalog,
}: HistoryViewProps) {
  const [chartMetric, setChartMetric] = useState<'edital' | 'proporcional'>('edital');

  const chronological = useMemo(() => [...history].reverse(), [history]);

  const stats = useMemo(() => {
    if (history.length === 0) {
      return { avg: 0, best: 0, passCount: 0 };
    }
    const sum = history.reduce((acc, item) => acc + item.notaGeralEdital, 0);
    const best = Math.max(...history.map((item) => item.notaGeralEdital));
    const passCount = history.filter((item) => item.aprovadoGeral).length;
    return {
      avg: sum / history.length,
      best,
      passCount,
    };
  }, [history]);

  if (history.length === 0) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <TrendingUp className="mx-auto h-10 w-10 text-slate-400 dark:text-slate-500" />
          <h1 className="mt-4 text-xl font-bold text-slate-900 dark:text-slate-100">
            Nenhum simulado concluído ainda
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Finalize um simulado para registrar sua nota, acompanhar a evolução por blocos e
            acessar a revisão comentada das questões a qualquer momento.
          </p>
          <button
            type="button"
            onClick={onGoToCatalog}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <FileText className="h-4 w-4" />
            Explorar Simulados
          </button>
        </div>
      </main>
    );
  }

  // SVG Chart dimensions
  const svgWidth = 760;
  const svgHeight = 220;
  const padLeft = 42;
  const padRight = 24;
  const padTop = 20;
  const padBottom = 34;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;

  const points = chronological.map((item, idx) => {
    const value =
      chartMetric === 'edital' ? item.notaGeralEdital : item.notaProporcionalPresentes;
    const x =
      chronological.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (chronological.length - 1)) * plotW;
    const y = padTop + plotH - (Math.min(10, Math.max(0, value)) / 10) * plotH;
    return { x, y, value, item, index: idx + 1 };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
          Histórico e Evolução de Desempenho
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          Registro local de todas as tentativas concluídas, notas oficiais e boletins comentados.
        </p>
      </div>

      {/* Summary KPIs */}
      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Simulados concluídos
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {history.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Média geral (Edital /70)
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {stats.avg.toFixed(2).replace('.', ',')}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Melhor nota obtida
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
            {stats.best.toFixed(2).replace('.', ',')}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Aprovações nos Blocos I e II
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {stats.passCount} / {history.length}
          </p>
        </div>
      </section>

      {/* Evolution Chart */}
      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Curva de Evolução (0 a 10)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Comparação cronológica das suas notas em simulados
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 text-xs dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setChartMetric('edital')}
              className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 font-semibold transition-colors ${
                chartMetric === 'edital'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Nota Edital (/70)
            </button>
            <button
              type="button"
              onClick={() => setChartMetric('proporcional')}
              className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 font-semibold transition-colors ${
                chartMetric === 'proporcional'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Aproveitamento da amostra
            </button>
          </div>
        </div>

        <div className="mt-5 w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="h-56 w-full min-w-[520px]"
            role="img"
            aria-label="Gráfico de evolução de notas nos simulados"
          >
            {[0, 2.5, 5, 7.5, 10].map((tick) => {
              const y = padTop + plotH - (tick / 10) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={svgWidth - padRight}
                    y2={y}
                    className="stroke-slate-200 dark:stroke-slate-800"
                    strokeWidth="1"
                    strokeDasharray={tick === 5 ? '4 4' : undefined}
                  />
                  <text
                    x={padLeft - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-slate-400 font-mono text-[11px] dark:fill-slate-500"
                  >
                    {tick.toFixed(1)}
                  </text>
                </g>
              );
            })}

            {points.length > 1 && (
              <polyline
                fill="none"
                points={polylinePoints}
                className="stroke-blue-600 dark:stroke-blue-400"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {points.map((p) => (
              <g key={p.item.attemptId}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="5"
                  className="fill-blue-700 stroke-white dark:fill-blue-400 dark:stroke-slate-900"
                  strokeWidth="2"
                />
                <text
                  x={p.x}
                  y={p.y - 10}
                  textAnchor="middle"
                  className="fill-slate-800 font-mono text-[11px] font-semibold dark:fill-slate-200"
                >
                  {p.value.toFixed(2)}
                </text>
                <text
                  x={p.x}
                  y={svgHeight - 10}
                  textAnchor="middle"
                  className="fill-slate-500 font-mono text-[11px] dark:fill-slate-400"
                >
                  #{p.index}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </section>

      {/* Attempts List */}
      <section className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Tentativas Registradas
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-400">
                <th className="px-6 py-3">Simulado</th>
                <th className="px-4 py-3">Blocos (I · II · III)</th>
                <th className="px-4 py-3">Situação</th>
                <th className="px-4 py-3 text-right">Nota Edital</th>
                <th className="px-4 py-3 text-right">Duração</th>
                <th className="px-6 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {history.map((attempt) => {
                const b1 = attempt.blocos.find((b) => b.bloco === 'I');
                const b2 = attempt.blocos.find((b) => b.bloco === 'II');
                const b3 = attempt.blocos.find((b) => b.bloco === 'III');

                const dateStr = new Intl.DateTimeFormat('pt-BR', {
                  dateStyle: 'short',
                  timeStyle: 'short',
                }).format(new Date(attempt.completedAt));

                return (
                  <tr
                    key={attempt.attemptId}
                    className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        {attempt.examTitle}
                      </p>
                      <p className="mt-0.5 text-xs tabular-nums text-slate-500 dark:text-slate-400">
                        {dateStr} · {attempt.totalAcertos}/{attempt.totalQuestoesPresentes} acertos
                      </p>
                    </td>
                    <td className="px-4 py-4 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                      {b1?.acertos ?? 0} · {b2?.acertos ?? 0} · {b3?.acertos ?? 0}
                    </td>
                    <td className="px-4 py-4">
                      {attempt.aprovadoGeral ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Habilitado
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 dark:text-red-400">
                          <XCircle className="h-3.5 w-3.5" />
                          Eliminado
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-right font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      {attempt.notaGeralEdital.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="px-4 py-4 text-right font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
                      {formatTime(attempt.durationSecondsSpent)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onInspectResult(attempt)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Revisar
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteAttempt(attempt.attemptId)}
                          title="Remover do histórico"
                          aria-label="Remover tentativa do histórico"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 dark:border-slate-700 dark:text-slate-400 dark:hover:border-red-900/60 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
