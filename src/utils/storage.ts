import { CompletedExamResult, ExamProgress, MockExam } from '../types/exam';

const KEYS = {
  CUSTOM_EXAMS: 'tjsp2607_custom_exams_v1',
  ACTIVE_PROGRESS: 'tjsp2607_active_progress_v1',
  HISTORY: 'tjsp2607_exam_history_v1',
  THEME: 'tjsp2607_theme_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function loadCustomExams(): MockExam[] {
  return safeRead<MockExam[]>(KEYS.CUSTOM_EXAMS, []);
}

export function saveCustomExams(exams: MockExam[]): void {
  safeWrite(KEYS.CUSTOM_EXAMS, exams);
}

export function loadActiveProgress(): ExamProgress | null {
  return safeRead<ExamProgress | null>(KEYS.ACTIVE_PROGRESS, null);
}

export function saveActiveProgress(progress: ExamProgress | null): void {
  if (progress === null) {
    try {
      window.localStorage.removeItem(KEYS.ACTIVE_PROGRESS);
    } catch {
      // Ignore
    }
    return;
  }
  safeWrite(KEYS.ACTIVE_PROGRESS, progress);
}

export function loadExamHistory(): CompletedExamResult[] {
  return safeRead<CompletedExamResult[]>(KEYS.HISTORY, []);
}

export function saveExamHistory(history: CompletedExamResult[]): void {
  safeWrite(KEYS.HISTORY, history);
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const saved = window.localStorage.getItem(KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore
  }
  return 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    window.localStorage.setItem(KEYS.THEME, theme);
  } catch {
    // Ignore
  }
}
