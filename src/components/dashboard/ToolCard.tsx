import Link from 'next/link';

interface ToolCardProps {
  title: string;
  description: string;
  href: string;
}

export default function ToolCard({ title, description, href }: ToolCardProps) {
  return (
    <Link href={href} className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-glow dark:border-slate-800 dark:bg-slate-950">
      <div className="text-sm font-semibold text-brand-600">Tool</div>
      <h3 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{description}</p>
      <span className="mt-6 inline-flex text-sm font-semibold text-brand-600 transition group-hover:text-brand-700">Open tool →</span>
    </Link>
  );
}
