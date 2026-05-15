'use client';

import { useState } from 'react';
import { Moon, Sun, Settings2, Trash2 } from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import ThemeToggle from '@/components/common/ThemeToggle';
import useTheme from '@/hooks/useTheme';
import useLocalStorage from '@/hooks/useLocalStorage';
import { HistoryItem } from '@/types/history';

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('ai-productivity-history', []);
  const [message, setMessage] = useState('');

  const clearHistory = () => {
    setHistory([]);
    setMessage('Local history cleared.');
    setTimeout(() => setMessage(''), 2600);
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-8">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-3xl bg-brand-600 text-white shadow-glow">
              <Settings2 className="h-7 w-7" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-600">Settings</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">Workspace preferences</h1>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">Theme</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Switch between light and dark mode for your workspace.</p>
                </div>
                <ThemeToggle currentTheme={theme} onToggle={toggleTheme} />
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />} 
                <span>{theme === 'dark' ? 'Dark mode enabled' : 'Light mode enabled'}</span>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">Local history</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Clear all saved prompts and session data from your browser.</p>
                </div>
                <Button variant="secondary" onClick={clearHistory} icon={Trash2} disabled={!history.length}>
                  Clear history
                </Button>
              </div>
              {message ? <p className="mt-4 rounded-3xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-700/30 dark:bg-green-900/20 dark:text-green-200">{message}</p> : null}
            </div>
          </div>
        </Card>

        <Card className="p-8">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-600">Profile</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">Personal workspace</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">This is a mock profile section for the dashboard. Customize your experience with theme and storage controls.</p>
          <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-2">
              <p className="text-sm text-slate-500 dark:text-slate-400">Name</p>
              <p className="font-semibold text-slate-950 dark:text-white">Alex Rivera</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-slate-500 dark:text-slate-400">Workspace</p>
              <p className="font-semibold text-slate-950 dark:text-white">AI Productivity SaaS</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-slate-500 dark:text-slate-400">Plan</p>
              <p className="font-semibold text-slate-950 dark:text-white">Starter</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
