'use client';

import { useId, useState } from 'react';
import { Camera, Download, ImagePlus } from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import TextArea from '@/components/forms/TextArea';
import Loader from '@/components/common/Loader';
import EmptyState from '@/components/common/EmptyState';
import PageHeader from '@/components/dashboard/PageHeader';
import { generateImage } from '@/services/huggingface';
import { HistoryItem } from '@/types/history';
import useLocalStorage from '@/hooks/useLocalStorage';

export default function ImageGeneratorPage() {
  const itemId = useId();
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('ai-productivity-history', []);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setError('');
    setIsLoading(true);

    try {
      const result = await generateImage(prompt.trim());
      setImage(result);
      setHistory([
        ...history,
        {
          id: `${itemId}-${Date.now()}`,
          tool: 'Image Generator',
          prompt: prompt.trim(),
          response: 'Generated image',
          createdAt: new Date().toISOString()
        }
      ]);
    } catch (error) {
      setError('Image generation failed. Please try a different prompt.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!image) return;
    const link = document.createElement('a');
    link.download = 'ai-image.png';
    link.href = image;
    link.click();
  };

  return (
    <div className="space-y-8 pb-10">
      <PageHeader title="AI image generator" description="Create visuals from your prompts and keep the result in your local history." />
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <TextArea label="Image prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Describe the scene, mood, or style you want..." rows={8} />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : <p className="text-sm text-slate-500 dark:text-slate-400">Use descriptive prompts for richer artwork.</p>}
            <Button onClick={handleGenerate} disabled={!prompt.trim() || isLoading} icon={ImagePlus}>
              Generate image
            </Button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-600 dark:text-brand-300">Output</p>
              <h2 className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">Generated image</h2>
            </div>
            <Button variant="secondary" onClick={handleDownload} disabled={!image || isLoading} icon={Download}>
              Download
            </Button>
          </div>
          <div className="mt-6 min-h-[320px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
            {isLoading ? (
              <Loader label="Generating image..." />
            ) : image ? (
              <img src={image} alt="Generated AI" className="h-full w-full rounded-3xl object-cover" />
            ) : (
              <EmptyState title="No image yet" description="Generate an image and preview it here." icon={Camera} />
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
