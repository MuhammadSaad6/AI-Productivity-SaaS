'use client';

import { useMemo, useState } from 'react';
import { Trash2, Search, FileText } from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import EmptyState from '@/components/common/EmptyState';
import PageHeader from '@/components/dashboard/PageHeader';
import useLocalStorage from '@/hooks/useLocalStorage';
import { HistoryItem } from '@/types/history';

export default function HistoryPage() {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('ai-productivity-history', []);

  const filteredHistory = useMemo(
    () => history.filter((item) => item.prompt.toLowerCase().includes(query.toLowerCase()) || item.tool.toLowerCase().includes(query.toLowerCase())),
    [history, query]
  );

  const handleDelete = (id: string) => setHistory(history.filter((item) => item.id !== id));
  const handleClear = () => setHistory([]);

  return (
    <div className="space-y-8 pb-10">
      <PageHeader title="History" description="Review previous prompts and remove any entries you no longer need." />
      <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
          <Search className="h-5 w-5 text-slate-500 dark:text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search history"
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
        <Button variant="secondary" onClick={handleClear} icon={Trash2} disabled={!history.length}>
          Clear history
        </Button>
      </Card>

      {filteredHistory.length === 0 ? (
        <EmptyState title="No history found" description="Use the AI tools to generate new entries and they will appear here." icon={FileText} />
      ) : (
        <div className="grid gap-4">
          {filteredHistory.map((item) => (
            <Card key={item.id} className="group flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.22em] text-brand-600 dark:text-brand-300">
                  <span>{item.tool}</span>
                  <span className="inline-flex h-1.5 w-1.5 rounded-full bg-brand-600" />
                  <span>{new Date(item.createdAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}</span>
                </div>
                <h2 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">{item.prompt}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{item.response}</p>
              </div>
              <Button variant="ghost" onClick={() => handleDelete(item.id)} icon={Trash2}>
                Remove
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
