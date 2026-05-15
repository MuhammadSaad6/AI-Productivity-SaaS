interface LoaderProps {
  label?: string;
}

export default function Loader({ label = 'Loading...' }: LoaderProps) {
  return (
    <div className="flex items-center justify-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
      <div className="h-3.5 w-3.5 animate-pulse rounded-full bg-brand-600 dark:bg-brand-300" />
      <div className="text-sm font-medium">{label}</div>
    </div>
  );
}
