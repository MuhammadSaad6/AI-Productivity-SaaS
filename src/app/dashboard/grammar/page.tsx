'use client';

import { useId, useState } from 'react';
import { Copy, CheckCircle2 } from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import TextArea from '@/components/forms/TextArea';
import Loader from '@/components/common/Loader';
import EmptyState from '@/components/common/EmptyState';
import PageHeader from '@/components/dashboard/PageHeader';
import { fixGrammar } from '@/services/groq';
import { HistoryItem } from '@/types/history';
import useLocalStorage from '@/hooks/useLocalStorage';

export default function GrammarPage() {
  const itemId = useId();
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('ai-productivity-history', []);

  const handleFixGrammar = async () => {
    if (!input.trim()) return;
    setError('');
    setIsLoading(true);

    try {
      const result = await fixGrammar(input.trim());
      setOutput(result);
      setHistory([
        ...history,
        {
          id: `${itemId}-${Date.now()}`,
          tool: 'Grammar Fixer',
          prompt: input.trim(),
          response: result,
          createdAt: new Date().toISOString()
        }
      ]);
    } catch (error) {
      setError('Unable to correct text right now. Please refresh or try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <PageHeader title="Grammar fixer" description="Polish your copy with a smarter rewrite and grammar improvements." />
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <TextArea label="Original text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Paste your sentence, paragraph, or email copy here..." rows={10} />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : <p className="text-sm text-slate-500 dark:text-slate-400">Improve tone and clarity in one click.</p>}
            <Button onClick={handleFixGrammar} disabled={!input.trim() || isLoading} icon={CheckCircle2}>
              Fix grammar
            </Button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-600 dark:text-brand-300">Updated result</p>
              <h2 className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">Refined copy</h2>
            </div>
            <Button variant="secondary" onClick={() => navigator.clipboard.writeText(output)} disabled={!output || isLoading} icon={Copy}>
              Copy
            </Button>
          </div>
          <div className="mt-6 min-h-[320px] rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            {isLoading ? <Loader label="Improving text..." /> : output ? <p>{output}</p> : <EmptyState title="No output yet" description="Run the grammar fixer to see the improved result." />}
          </div>
        </Card>
      </div>
    </div>
  );
}
