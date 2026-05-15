'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Send, Trash2, Copy } from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import Input from '@/components/forms/Input';
import TextArea from '@/components/forms/TextArea';
import ChatMessage from '@/components/chat/ChatMessage';
import Loader from '@/components/common/Loader';
import EmptyState from '@/components/common/EmptyState';
import useChat from '@/hooks/useChat';
import { generateChatResponse } from '@/services/groq';
import useLocalStorage from '@/hooks/useLocalStorage';
import { HistoryItem } from '@/types/history';

export default function ChatPage() {
  const messageId = useId();
  const { messages, addMessage, clearMessages } = useChat();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('ai-productivity-history', []);
  const scrollTarget = useRef<HTMLDivElement | null>(null);

  const hasMessages = messages.length > 0;

  useEffect(() => {
    scrollTarget.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async () => {
    if (!input.trim()) return;
    setError('');
    const prompt = input.trim();
    addMessage({ role: 'user', content: prompt });
    setInput('');
    setIsLoading(true);

    try {
      const response = await generateChatResponse(prompt);
      addMessage({ role: 'assistant', content: response });
      setHistory([
        ...history,
        {
          id: `${messageId}-${Date.now()}`,
          tool: 'AI Chat',
          prompt,
          response,
          createdAt: new Date().toISOString()
        }
      ]);
    } catch (catchError) {
      setError('The AI service is currently unavailable. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    clearMessages();
    setError('');
  };

  const copiedState = useMemo(() => messages.filter((message) => message.role === 'assistant').length > 0, [messages]);

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-panel dark:border-slate-800 dark:bg-slate-950 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-brand-600 dark:text-brand-300">AI Chat</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Talk to AI and save your best responses.</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={handleClear} icon={Trash2}>
            Clear chat
          </Button>
          <Button variant="secondary" disabled={!copiedState} onClick={() => navigator.clipboard.writeText(messages.filter((message) => message.role === 'assistant').map((message) => message.content).join('\n\n'))} icon={Copy}>
            Copy responses
          </Button>
        </div>
      </div>

      <Card className="min-h-[420px] overflow-hidden p-0">
        <div className="space-y-4 p-6">
          {error ? <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-700/30 dark:bg-red-900/20 dark:text-red-200">{error}</div> : null}
          {hasMessages ? (
            <div className="space-y-4">
              {messages.map((message, index) => (
                <ChatMessage key={`${message.role}-${index}`} role={message.role} content={message.content} />
              ))}
              <div ref={scrollTarget} />
            </div>
          ) : (
            <EmptyState title="Your AI chat is ready" description="Send a message to begin a smart conversation with the assistant." />
          )}
          {isLoading && <Loader label="AI is thinking..." />}
        </div>
      </Card>

      <div className="grid gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel dark:border-slate-800 dark:bg-slate-950 md:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4">
          <TextArea value={input} onChange={(e) => setInput(e.target.value)} label="Send a prompt" placeholder="Ask the AI about your next idea..." rows={5} />
          <div className="flex flex-wrap gap-3">
            <Button onClick={handleSubmit} icon={Send} disabled={!input.trim() || isLoading}>
              Send message
            </Button>
            <p className="text-sm text-slate-500 dark:text-slate-400">Responses are saved locally for review in History.</p>
          </div>
        </div>
        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <p className="font-semibold text-slate-950 dark:text-white">Chat tips</p>
          <ul className="mt-3 space-y-2 list-disc pl-5">
            <li>Ask follow-up questions for deeper answers.</li>
            <li>Request summaries, bullets, or explanations.</li>
            <li>Use descriptive prompts to get higher-quality text.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
