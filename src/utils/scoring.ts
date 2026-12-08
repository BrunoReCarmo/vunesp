import {
  AlternativeKey,
  BlockEvaluation,
  CompletedExamResult,
  Discipline,
  DisciplinePerformance,
  EDITAL_BLOCK_RULES,
  ExamBlock,
  MockExam,
  OFFICIAL_DISCIPLINES,
  Question,
} from '../types/exam';

const VALID_BLOCKS: ExamBlock[] = ['I', 'II', 'III'];
const VALID_ALTERNATIVES: AlternativeKey[] = ['A', 'B', 'C', 'D', 'E'];
const VALID_DISCIPLINES: Discipline[] = OFFICIAL_DISCIPLINES.map((d) => d.disciplina);

export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return [hours, minutes, seconds]
    .map((unit) => String(unit).padStart(2, '0'))
    .join(':');
}

export function estimateVunespEssayLines(text: string, charsPerLine = 78): number {
  if (!text.trim()) return 0;
  const paragraphs = text.split('\n');
  let lines = 0;
  for (const paragraph of paragraphs) {
    if (paragraph.length === 0) {
      lines += 1;
    } else {
      lines += Math.ceil(paragraph.length / charsPerLine);
    }
  }
  return lines;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function calculateExamResult(params: {
  exam: MockExam;
  answers: Record<number, AlternativeKey>;
  markedForReview: number[];
  essayText: string;
  remainingSeconds: number;
}): CompletedExamResult {
  const { exam, answers, markedForReview, essayText, remainingSeconds } = params;
  const totalSecondsConfigured = exam.tempoMinutos * 60;
  const durationSecondsSpent = Math.max(0, totalSecondsConfigured - remainingSeconds);

  let totalAcertos = 0;
  let totalErros = 0;
  let totalEmBranco = 0;

  for (const q of exam.questoes) {
    const selected = answers[q.id];
    if (!selected) {
      totalEmBranco += 1;
    } else if (selected === q.gabarito) {
      totalAcertos += 1;
    } else {
      totalErros += 1;
    }
  }

  const totalQuestoesEdital = 70;
  const totalQuestoesPresentes = exam.questoes.length;
  const notaGeralEdital = Number(((totalAcertos / totalQuestoesEdital) * 10).toFixed(2));
  const notaProporcionalPresentes =
    totalQuestoesPresentes > 0
      ? Number(((totalAcertos / totalQuestoesPresentes) * 10).toFixed(2))
      : 0;

  const blocos: BlockEvaluation[] = (['I', 'II', 'III'] as ExamBlock[]).map((blocoKey) => {
    const rule = EDITAL_BLOCK_RULES[blocoKey];
    const blockQuestions = exam.questoes.filter((q) => q.bloco === blocoKey);
    const acertos = blockQuestions.filter((q) => answers[q.id] === q.gabarito).length;
    const questoesPresentes = blockQuestions.length;

    let status: BlockEvaluation['status'] = 'CLASSIFICATÓRIO';
    if (rule.minimoAcertos !== null) {
      status = acertos >= rule.minimoAcertos ? 'APROVADO NO BLOCO' : 'ELIMINADO NO BLOCO';
    }

    return {
      bloco: blocoKey,
      nome: rule.nome,
      natureza: rule.natureza,
      questoesEdital: rule.questoesEdital,
      questoesPresentes,
      acertos,
      minimoExigido: rule.minimoAcertos,
      status,
      percentualEdital: Number(((acertos / rule.questoesEdital) * 100).toFixed(1)),
      percentualPresentes:
        questoesPresentes > 0
          ? Number(((acertos / questoesPresentes) * 100).toFixed(1))
          : 0,
    };
  });

  const blocoI = blocos.find((b) => b.bloco === 'I');
  const blocoII = blocos.find((b) => b.bloco === 'II');
  const aprovadoGeral =
    blocoI?.status === 'APROVADO NO BLOCO' && blocoII?.status === 'APROVADO NO BLOCO';

  const disciplinas: DisciplinePerformance[] = OFFICIAL_DISCIPLINES.map((item) => {
    const qs = exam.questoes.filter((q) => q.disciplina === item.disciplina);
    let acertos = 0;
    let erros = 0;
    let emBranco = 0;
    for (const q of qs) {
      const selected = answers[q.id];
      if (!selected) emBranco += 1;
      else if (selected === q.gabarito) acertos += 1;
      else erros += 1;
    }

    return {
      disciplina: item.disciplina,
      bloco: item.bloco,
      questoesEdital: item.questoesEdital,
      questoesPresentes: qs.length,
      acertos,
      erros,
      emBranco,
      percentualPresentes: qs.length > 0 ? Number(((acertos / qs.length) * 100).toFixed(1)) : 0,
    };
  });

  return {
    attemptId: `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    examId: exam.id,
    examTitle: exam.titulo,
    completedAt: new Date().toISOString(),
    durationSecondsSpent,
    totalQuestoesEdital,
    totalQuestoesPresentes,
    totalAcertos,
    totalErros,
    totalEmBranco,
    notaGeralEdital,
    notaProporcionalPresentes,
    aprovadoGeral,
    blocos,
    disciplinas,
    answers: { ...answers },
    markedForReview: [...markedForReview],
    essayText,
    essayLineCount: estimateVunespEssayLines(essayText),
    questionsSnapshot: exam.questoes,
    essayPromptSnapshot: exam.redacao,
  };
}

export interface JsonValidationResult {
  valid: boolean;
  errors: string[];
  exam?: MockExam;
}

export function validateMockExamJson(rawJson: string): JsonValidationResult {
  const errors: string[] = [];
  let parsed: unknown;

  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    return {
      valid: false,
      errors: [
        `JSON inválido: ${err instanceof Error ? err.message : 'verifique vírgulas, aspas e chaves.'}`,
      ],
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      valid: false,
      errors: ['O documento JSON deve ser um objeto representando um MockExam.'],
    };
  }

  const obj = parsed as Record<string, unknown>;

  if (typeof obj.titulo !== 'string' || obj.titulo.trim().length < 3) {
    errors.push('Campo "titulo" é obrigatório e deve ter pelo menos 3 caracteres.');
  }

  const tempoMinutos =
    typeof obj.tempoMinutos === 'number' && obj.tempoMinutos > 0 ? obj.tempoMinutos : 300;

  if (!Array.isArray(obj.questoes) || obj.questoes.length === 0) {
    errors.push('Campo "questoes" é obrigatório e deve conter ao menos 1 questão.');
    return { valid: false, errors };
  }

  const seenIds = new Set<number>();
  const validatedQuestions: Question[] = [];

  obj.questoes.forEach((rawQ, idx) => {
    const label = `Questão #${idx + 1}`;
    if (!rawQ || typeof rawQ !== 'object' || Array.isArray(rawQ)) {
      errors.push(`${label}: deve ser um objeto.`);
      return;
    }

    const q = rawQ as Record<string, unknown>;
    const id = typeof q.id === 'number' && Number.isInteger(q.id) && q.id > 0 ? q.id : idx + 1;
    if (seenIds.has(id)) {
      errors.push(`${label}: id duplicado (${id}). Cada questão precisa de um número único.`);
    }
    seenIds.add(id);

    if (!VALID_BLOCKS.includes(q.bloco as ExamBlock)) {
      errors.push(`${label}: campo "bloco" inválido (use "I", "II" ou "III").`);
    }

    if (!VALID_DISCIPLINES.includes(q.disciplina as Discipline)) {
      errors.push(
        `${label}: disciplina "${String(q.disciplina ?? '')}" inválida. Use uma das 11 disciplinas oficiais do Edital TJSP2607.`
      );
    }

    if (typeof q.assunto !== 'string' || !q.assunto.trim()) {
      errors.push(`${label}: campo "assunto" é obrigatório.`);
    }

    if (typeof q.enunciado !== 'string' || !q.enunciado.trim()) {
      errors.push(`${label}: campo "enunciado" é obrigatório.`);
    }

    const alts = q.alternativas as Record<string, unknown> | undefined;
    if (!alts || typeof alts !== 'object' || Array.isArray(alts)) {
      errors.push(`${label}: campo "alternativas" deve ser um objeto com chaves A, B, C, D e E.`);
    } else {
      for (const letter of VALID_ALTERNATIVES) {
        if (typeof alts[letter] !== 'string' || !(alts[letter] as string).trim()) {
          errors.push(`${label}: alternativa "${letter}" ausente ou vazia.`);
        }
      }
    }

    if (!VALID_ALTERNATIVES.includes(q.gabarito as AlternativeKey)) {
      errors.push(`${label}: campo "gabarito" inválido (use "A", "B", "C", "D" ou "E").`);
    }

    if (typeof q.comentario !== 'string' || !q.comentario.trim()) {
      errors.push(`${label}: campo "comentario" é obrigatório para a revisão comentada.`);
    }

    if (errors.length === 0) {
      validatedQuestions.push({
        id,
        bloco: q.bloco as ExamBlock,
        disciplina: q.disciplina as Discipline,
        assunto: (q.assunto as string).trim(),
        anoReferencia:
          typeof q.anoReferencia === 'string' && q.anoReferencia.trim()
            ? q.anoReferencia.trim()
            : undefined,
        textoBase:
          typeof q.textoBase === 'string' && q.textoBase.trim() ? q.textoBase.trim() : undefined,
        enunciado: (q.enunciado as string).trim(),
        alternativas: {
          A: (alts!.A as string).trim(),
          B: (alts!.B as string).trim(),
          C: (alts!.C as string).trim(),
          D: (alts!.D as string).trim(),
          E: (alts!.E as string).trim(),
        },
        gabarito: q.gabarito as AlternativeKey,
        comentario: (q.comentario as string).trim(),
      });
    }
  });

  let validatedEssay: MockExam['redacao'];
  if (obj.redacao !== undefined && obj.redacao !== null) {
    if (typeof obj.redacao !== 'object' || Array.isArray(obj.redacao)) {
      errors.push('Campo "redacao" deve ser um objeto válido.');
    } else {
      const r = obj.redacao as Record<string, unknown>;
      if (typeof r.titulo !== 'string' || !r.titulo.trim()) {
        errors.push('Redação: campo "titulo" é obrigatório.');
      }
      if (typeof r.proposta !== 'string' || !r.proposta.trim()) {
        errors.push('Redação: campo "proposta" é obrigatório.');
      }
      if (!Array.isArray(r.textosMotivadores) || r.textosMotivadores.length === 0) {
        errors.push('Redação: "textosMotivadores" deve ser um array com pelo menos 1 texto.');
      }
      if (errors.length === 0) {
        validatedEssay = {
          titulo: (r.titulo as string).trim(),
          proposta: (r.proposta as string).trim(),
          textosMotivadores: (r.textosMotivadores as unknown[])
            .filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
            .map((t) => t.trim()),
          criteriosAvaliacao: Array.isArray(r.criteriosAvaliacao)
            ? (r.criteriosAvaliacao as unknown[])
                .filter((c): c is string => typeof c === 'string' && c.trim().length > 0)
                .map((c) => c.trim())
            : [],
        };
      }
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors: errors.slice(0, 12) };
  }

  const normalizedId =
    typeof obj.id === 'string' && obj.id.trim()
      ? `${obj.id.trim()}-${Date.now().toString(36)}`
      : `custom-exam-${Date.now()}`;

  return {
    valid: true,
    errors: [],
    exam: {
      id: normalizedId,
      titulo: (obj.titulo as string).trim(),
      descricao:
        typeof obj.descricao === 'string' && obj.descricao.trim()
          ? obj.descricao.trim()
          : 'Simulado personalizado importado pelo usuário.',
      tempoMinutos,
      questoes: validatedQuestions.sort((a, b) => a.id - b.id),
      redacao: validatedEssay,
      isBuiltIn: false,
      createdAt: new Date().toISOString(),
    },
  };
}
