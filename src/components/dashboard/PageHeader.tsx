interface PageHeaderProps {
  title: string;
  description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-panel dark:border-slate-800 dark:bg-slate-950">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.24em] text-brand-600 dark:text-brand-300">Workspace</p>
        <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">{title}</h1>
        <p className="max-w-2xl text-slate-600 dark:text-slate-400">{description}</p>
      </div>
    </header>
  );
}
