import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
}

export default function EmptyState({ title, description, icon: Icon }: EmptyStateProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-6 py-14 text-center text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
      {Icon ? <Icon className="h-8 w-8 text-brand-600 dark:text-brand-300" /> : null}
      <div>
        <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{title}</h2>
        <p className="mt-2 text-sm leading-6">{description}</p>
      </div>
    </div>
  );
}
