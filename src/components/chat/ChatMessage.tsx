import { MessageCircle, Bot } from 'lucide-react';

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === 'user';

  return (
    <div className={"rounded-3xl border p-5 " + (isUser ? 'border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100' : 'border-brand-200 bg-brand-50 text-slate-950 dark:border-brand-400/30 dark:bg-brand-500/10 dark:text-white')}>
      <div className="flex items-center gap-3 text-sm font-semibold">
        {isUser ? <MessageCircle className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        <span>{isUser ? 'You' : 'AI Assistant'}</span>
      </div>
      <p className="mt-3 whitespace-pre-wrap text-sm leading-7">{content}</p>
    </div>
  );
}
