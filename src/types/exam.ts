export type AlternativeKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type ExamBlock = 'I' | 'II' | 'III';

export type Discipline =
  | 'Língua Portuguesa'
  | 'Direito Penal'
  | 'Direito Processual Penal'
  | 'Direito Processual Civil'
  | 'Direito Constitucional'
  | 'Direito Administrativo'
  | 'Normas da Corregedoria'
  | 'Informática'
  | 'Raciocínio Lógico'
  | 'Matemática'
  | 'Atualidades e PCD';

export interface Question {
  id: number;
  bloco: ExamBlock;
  disciplina: Discipline;
  assunto: string;
  anoReferencia?: string;
  textoBase?: string;
  enunciado: string;
  alternativas: {
    A: string;
    B: string;
    C: string;
    D: string;
    E: string;
  };
  gabarito: AlternativeKey;
  comentario: string;
}

export interface EssayPrompt {
  titulo: string;
  textosMotivadores: string[];
  proposta: string;
  criteriosAvaliacao: string[];
}

export interface MockExam {
  id: string;
  titulo: string;
  descricao: string;
  tempoMinutos: number;
  questoes: Question[];
  redacao?: EssayPrompt;
  isBuiltIn?: boolean;
  createdAt?: string;
}

export interface ExamProgress {
  examId: string;
  answers: Record<number, AlternativeKey>;
  eliminated: Record<number, AlternativeKey[]>;
  markedForReview: number[];
  currentQuestionIndex: number;
  remainingSeconds: number;
  essayText: string;
  isPaused: boolean;
  startedAt: string;
  lastUpdatedAt: string;
}

export interface BlockEvaluation {
  bloco: ExamBlock;
  nome: string;
  natureza: 'Eliminatório e Classificatório' | 'Classificatório';
  questoesEdital: number;
  questoesPresentes: number;
  acertos: number;
  minimoExigido: number | null;
  status: 'APROVADO NO BLOCO' | 'ELIMINADO NO BLOCO' | 'CLASSIFICATÓRIO';
  percentualEdital: number;
  percentualPresentes: number;
}

export interface DisciplinePerformance {
  disciplina: Discipline;
  bloco: ExamBlock;
  questoesEdital: number;
  questoesPresentes: number;
  acertos: number;
  erros: number;
  emBranco: number;
  percentualPresentes: number;
}

export interface CompletedExamResult {
  attemptId: string;
  examId: string;
  examTitle: string;
  completedAt: string;
  durationSecondsSpent: number;
  totalQuestoesEdital: number;
  totalQuestoesPresentes: number;
  totalAcertos: number;
  totalErros: number;
  totalEmBranco: number;
  notaGeralEdital: number;
  notaProporcionalPresentes: number;
  aprovadoGeral: boolean;
  blocos: BlockEvaluation[];
  disciplinas: DisciplinePerformance[];
  answers: Record<number, AlternativeKey>;
  markedForReview: number[];
  essayText: string;
  essayLineCount: number;
  questionsSnapshot: Question[];
  essayPromptSnapshot?: EssayPrompt;
}

export const OFFICIAL_DISCIPLINES: ReadonlyArray<{
  disciplina: Discipline;
  bloco: ExamBlock;
  questoesEdital: number;
}> = [
  { disciplina: 'Língua Portuguesa', bloco: 'I', questoesEdital: 16 },
  { disciplina: 'Direito Penal', bloco: 'II', questoesEdital: 4 },
  { disciplina: 'Direito Processual Penal', bloco: 'II', questoesEdital: 5 },
  { disciplina: 'Direito Processual Civil', bloco: 'II', questoesEdital: 6 },
  { disciplina: 'Direito Constitucional', bloco: 'II', questoesEdital: 5 },
  { disciplina: 'Direito Administrativo', bloco: 'II', questoesEdital: 5 },
  { disciplina: 'Normas da Corregedoria', bloco: 'II', questoesEdital: 5 },
  { disciplina: 'Informática', bloco: 'III', questoesEdital: 9 },
  { disciplina: 'Raciocínio Lógico', bloco: 'III', questoesEdital: 7 },
  { disciplina: 'Matemática', bloco: 'III', questoesEdital: 4 },
  { disciplina: 'Atualidades e PCD', bloco: 'III', questoesEdital: 4 },
];

export const EDITAL_BLOCK_RULES = {
  I: {
    nome: 'Bloco I — Língua Portuguesa',
    questoesEdital: 16,
    minimoAcertos: 8,
    natureza: 'Eliminatório e Classificatório' as const,
  },
  II: {
    nome: 'Bloco II — Conhecimentos em Direito',
    questoesEdital: 30,
    minimoAcertos: 15,
    natureza: 'Eliminatório e Classificatório' as const,
  },
  III: {
    nome: 'Bloco III — Conhecimentos Gerais',
    questoesEdital: 24,
    minimoAcertos: null,
    natureza: 'Classificatório' as const,
  },
};
