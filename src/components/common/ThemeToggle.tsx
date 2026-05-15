'use client';

interface ThemeToggleProps {
  currentTheme: string;
  onToggle: () => void;
}

export default function ThemeToggle({ currentTheme, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600"
    >
      {currentTheme === 'dark' ? 'Dark' : 'Light'} mode
    </button>
  );
}
