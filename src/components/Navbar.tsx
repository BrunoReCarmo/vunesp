import { Moon, Sun } from 'lucide-react';

export type AppRoute = 'catalog' | 'history';

interface NavbarProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenImporter: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  hasActiveProgress: boolean;
  onResumeActiveExam: () => void;
  onStartDefaultExam: () => void;
}

export function Navbar({
  activeRoute,
  onNavigate,
  onOpenImporter,
  theme,
  onToggleTheme,
  hasActiveProgress,
  onResumeActiveExam,
  onStartDefaultExam,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          className="cursor-pointer whitespace-nowrap shrink-0 text-left text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-slate-100 dark:hover:text-blue-400"
        >
          Simulados TJ-SP
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className={`cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors ${
              activeRoute === 'catalog'
                ? 'border-b-2 border-blue-700 text-slate-900 dark:border-blue-400 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Simulados
          </button>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className={`cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors ${
              activeRoute === 'history'
                ? 'border-b-2 border-blue-700 text-slate-900 dark:border-blue-400 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Histórico
          </button>
          <button
            type="button"
            onClick={onOpenImporter}
            className="cursor-pointer whitespace-nowrap shrink-0 py-1 text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            Importar JSON
          </button>
        </nav>

        {/* Zone 3: Theme toggle + 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {hasActiveProgress ? (
            <button
              type="button"
              onClick={onResumeActiveExam}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Retomar Prova
            </button>
          ) : (
            <button
              type="button"
              onClick={onStartDefaultExam}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Iniciar Simulado
            </button>
          )}
        </div>
      </div>

      {/* Mobile navigation row */}
      <div className="flex items-center gap-5 border-t border-slate-100 px-4 py-2 text-sm font-medium md:hidden dark:border-slate-800/80">
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          className={`cursor-pointer whitespace-nowrap shrink-0 py-1 ${
            activeRoute === 'catalog'
              ? 'text-blue-700 font-semibold dark:text-blue-400'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Simulados
        </button>
        <button
          type="button"
          onClick={() => onNavigate('history')}
          className={`cursor-pointer whitespace-nowrap shrink-0 py-1 ${
            activeRoute === 'history'
              ? 'text-blue-700 font-semibold dark:text-blue-400'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Histórico
        </button>
        <button
          type="button"
          onClick={onOpenImporter}
          className="cursor-pointer whitespace-nowrap shrink-0 py-1 text-slate-600 dark:text-slate-400"
        >
          Importar JSON
        </button>
      </div>
    </header>
  );
}
