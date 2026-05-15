'use client';

import Link from 'next/link';
import { Bell, Search, ChevronDown } from 'lucide-react';
import ThemeToggle from '@/components/common/ThemeToggle';
import useTheme from '@/hooks/useTheme';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header suppressHydrationWarning className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-slate-200 bg-white px-6 py-5 shadow-panel dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center gap-4">
        <div className="rounded-3xl bg-slate-100 p-3 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
          <Search className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Dashboard</p>
          <h1 className="text-lg font-semibold text-slate-950 dark:text-white">Workspace tools</h1>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <ThemeToggle currentTheme={theme} onToggle={toggleTheme} />
        <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
          <Bell className="h-4 w-4" />
          Alerts
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
