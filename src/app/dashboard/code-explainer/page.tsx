'use client';

import { useId, useMemo, useState } from 'react';
import { Copy, Code2 } from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import Input from '@/components/forms/Input';
import TextArea from '@/components/forms/TextArea';
import Loader from '@/components/common/Loader';
import EmptyState from '@/components/common/EmptyState';
import PageHeader from '@/components/dashboard/PageHeader';
import { explainCode } from '@/services/groq';
import { HistoryItem } from '@/types/history';
import useLocalStorage from '@/hooks/useLocalStorage';

const languages = ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'Go'];

export default function CodeExplainerPage() {
  const itemId = useId();
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('JavaScript');
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('ai-productivity-history', []);

  const handleExplainCode = async () => {
    if (!code.trim()) return;
    setError('');
    setIsLoading(true);

    try {
      const result = await explainCode(code.trim(), language);
      setExplanation(result);
      setHistory([
        ...history,
        {
          id: `${itemId}-${Date.now()}`,
          tool: 'Code Explainer',
          prompt: `${language}: ${code.trim()}`,
          response: result,
          createdAt: new Date().toISOString()
        }
      ]);
    } catch (error) {
      setError('Unable to explain this code right now. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const searchPreview = useMemo(() => ({ __html: explanation.replace(/</g, '&lt;').replace(/>/g, '&gt;') }), [explanation]);

  return (
    <div className="space-y-8 pb-10">
      <PageHeader title="Code explainer" description="Paste a code snippet, choose a language, and get a clear explanation." />
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="grid gap-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900 dark:text-slate-100">Language</label>
              <select value={language} onChange={(e) => setLanguage(e.target.value)} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-brand-400 dark:focus:ring-brand-500/10">
                {languages.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
            <TextArea value={code} onChange={(e) => setCode(e.target.value)} label="Code snippet" placeholder="Paste your code here..." rows={12} />
            <div className="flex flex-wrap items-center justify-between gap-4">
              {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : <p className="text-sm text-slate-500 dark:text-slate-400">Choose a language and get a detailed explanation.</p>}
              <Button onClick={handleExplainCode} disabled={!code.trim() || isLoading} icon={Code2}>
                Explain code
              </Button>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-600 dark:text-brand-300">Explanation</p>
              <h2 className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">Readable breakdown</h2>
            </div>
            <Button variant="secondary" onClick={() => navigator.clipboard.writeText(explanation)} disabled={!explanation || isLoading} icon={Copy}>
              Copy
            </Button>
          </div>
          <div className="mt-6 min-h-[320px] overflow-auto rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            {isLoading ? <Loader label="Explaining code..." /> : explanation ? <pre className="whitespace-pre-wrap font-sans" dangerouslySetInnerHTML={searchPreview} /> : <EmptyState title="No explanation yet" description="Run the tool to see how the code works." />}
          </div>
        </Card>
      </div>
    </div>
  );
}
