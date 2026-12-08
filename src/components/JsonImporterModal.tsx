import { ChangeEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, FileJson, Upload, X } from 'lucide-react';
import { JSON_TEMPLATE_EXAMPLE } from '../data/initialExam';
import { MockExam } from '../types/exam';
import { validateMockExamJson } from '../utils/scoring';

interface JsonImporterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportExam: (exam: MockExam) => void;
}

export function JsonImporterModal({
  isOpen,
  onClose,
  onImportExam,
}: JsonImporterModalProps) {
  const [rawJson, setRawJson] = useState('');
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [validatedExam, setValidatedExam] = useState<MockExam | null>(null);
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  if (!isOpen) return null;

  function handleValidate(input: string) {
    const result = validateMockExamJson(input);
    if (result.valid && result.exam) {
      setValidationErrors([]);
      setValidatedExam(result.exam);
    } else {
      setValidatedExam(null);
      setValidationErrors(result.errors);
    }
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      setRawJson(text);
      handleValidate(text);
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  }

  function handleLoadTemplate() {
    const formatted = JSON.stringify(JSON_TEMPLATE_EXAMPLE, null, 2);
    setRawJson(formatted);
    handleValidate(formatted);
  }

  async function handleCopyTemplate() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(JSON_TEMPLATE_EXAMPLE, null, 2));
      setCopiedTemplate(true);
      window.setTimeout(() => setCopiedTemplate(false), 2000);
    } catch {
      // Fallback if clipboard API blocked
      handleLoadTemplate();
    }
  }

  function handleConfirmImport() {
    if (!validatedExam) return;
    onImportExam(validatedExam);
    setRawJson('');
    setValidationErrors([]);
    setValidatedExam(null);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Importar Simulado via JSON
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Cole a estrutura JSON ou envie um arquivo .json seguindo o schema oficial TJSP2607
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar importador"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* File upload & template helpers */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
              <Upload className="h-4 w-4" />
              Selecionar arquivo .json
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleLoadTemplate}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <FileJson className="h-3.5 w-3.5" />
                Carregar exemplo
              </button>
              <button
                type="button"
                onClick={handleCopyTemplate}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Copy className="h-3.5 w-3.5" />
                {copiedTemplate ? 'Modelo copiado!' : 'Copiar modelo'}
              </button>
            </div>
          </div>

          {/* JSON Textarea */}
          <div>
            <label
              htmlFor="json-importer-textarea"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Conteúdo JSON (MockExam)
            </label>
            <textarea
              id="json-importer-textarea"
              value={rawJson}
              onChange={(e) => {
                const nextVal = e.target.value;
                setRawJson(nextVal);
                setValidatedExam(null);
                setValidationErrors([]);
              }}
              rows={11}
              placeholder='{"titulo": "Simulado TJ-SP 02", "tempoMinutos": 300, "questoes": [ ... ]}'
              className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 font-mono text-xs leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-600"
            />
          </div>

          {/* Validation Errors */}
          {validationErrors.length > 0 && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900/60 dark:bg-red-950/40">
              <div className="flex items-center gap-2 text-sm font-bold text-red-800 dark:text-red-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                Estrutura inválida — corrija os pontos abaixo:
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-red-700 dark:text-red-300">
                {validationErrors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Validated Preview */}
          {validatedExam && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                JSON validado com sucesso!
              </div>
              <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {validatedExam.titulo}
              </p>
              <p className="mt-1 text-xs tabular-nums text-slate-700 dark:text-slate-300">
                {validatedExam.questoes.length} questões · {validatedExam.tempoMinutos} min · Bloco I:{' '}
                {validatedExam.questoes.filter((q) => q.bloco === 'I').length} · Bloco II:{' '}
                {validatedExam.questoes.filter((q) => q.bloco === 'II').length} · Bloco III:{' '}
                {validatedExam.questoes.filter((q) => q.bloco === 'III').length} · Redação:{' '}
                {validatedExam.redacao ? 'Inclusa' : 'Não inclusa'}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Cancelar
          </button>

          {!validatedExam ? (
            <button
              type="button"
              disabled={!rawJson.trim()}
              onClick={() => handleValidate(rawJson)}
              className="cursor-pointer rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
            >
              Validar Estrutura
            </button>
          ) : (
            <button
              type="button"
              onClick={handleConfirmImport}
              className="cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Salvar Simulado
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
