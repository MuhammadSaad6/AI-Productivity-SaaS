'use client';

import { useId, useMemo, useState } from 'react';
import { Copy, Sparkles } from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import TextArea from '@/components/forms/TextArea';
import Loader from '@/components/common/Loader';
import EmptyState from '@/components/common/EmptyState';
import PageHeader from '@/components/dashboard/PageHeader';
import { generateSummary } from '@/services/groq';
import { HistoryItem } from '@/types/history';
import useLocalStorage from '@/hooks/useLocalStorage';

export default function SummarizerPage() {
  const itemId = useId();
  const [content, setContent] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('ai-productivity-history', []);

  const characterCount = useMemo(() => content.length, [content]);

  const handleSummarize = async () => {
    if (!content.trim()) return;
    setError('');
    setIsLoading(true);

    try {
      const result = await generateSummary(content.trim());
      setSummary(result);
      setHistory([
        ...history,
        {
          id: `${itemId}-${Date.now()}`,
          tool: 'Summarizer',
          prompt: content.trim(),
          response: result,
          createdAt: new Date().toISOString()
        }
      ]);
    } catch (error) {
      setError('Unable to summarize text at this time. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <PageHeader title="Summarizer" description="Paste long text and generate a concise summary instantly." />
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <Card>
          <TextArea label="Source text" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Paste your article, notes, or document here..." rows={12} />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">{characterCount} characters</p>
            <Button onClick={handleSummarize} disabled={!content.trim() || isLoading} icon={Sparkles}>
              Generate summary
            </Button>
          </div>
          {error ? <p className="mt-4 rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-700/30 dark:bg-red-900/20 dark:text-red-200">{error}</p> : null}
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-600 dark:text-brand-300">Summary</p>
              <h2 className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">Instant recap</h2>
            </div>
            <Button variant="secondary" onClick={() => navigator.clipboard.writeText(summary)} disabled={!summary || isLoading} icon={Copy}>
              Copy
            </Button>
          </div>
          <div className="mt-6 min-h-[260px] rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            {isLoading ? <Loader label="Writing summary..." /> : summary ? <p>{summary}</p> : <EmptyState title="No summary yet" description="Generate a summary to see the result here." />}
          </div>
        </Card>
      </div>
    </div>
  );
}
