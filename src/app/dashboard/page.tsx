import ToolCard from '@/components/dashboard/ToolCard';
import PageHeader from '@/components/dashboard/PageHeader';

const tools = [
  { title: 'AI Chat', description: 'Live chat with AI workflows', href: '/dashboard/chat' },
  { title: 'Summarizer', description: 'Turn long text into concise summaries', href: '/dashboard/summarizer' },
  { title: 'Grammar Fixer', description: 'Improve tone and correctness instantly', href: '/dashboard/grammar' },
  { title: 'Code Explainer', description: 'Get line-by-line code breakdowns', href: '/dashboard/code-explainer' },
  { title: 'Image Generator', description: 'Create imagery from prompts', href: '/dashboard/image-generator' },
  { title: 'History', description: 'Review previous prompts and sessions', href: '/dashboard/history' }
];

export default function DashboardHome() {
  return (
    <div className="space-y-8 pb-10">
      <PageHeader
        title="Welcome back to your AI workspace"
        description="Pick a tool, continue a session, or review your history. Everything is styled for fast decision-making."
      />
      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-panel dark:border-slate-800 dark:bg-slate-950">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-600 dark:text-brand-300">Quick insights</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">Your productivity score</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">A clean, consistent AI workflow with chat, summaries, grammar suggestions, and safe local storage.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Active tools</p>
              <p className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">6</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Saved sessions</p>
              <p className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">Local only</p>
            </div>
          </div>
        </section>
        <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-panel dark:border-slate-800 dark:bg-slate-950">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-600 dark:text-brand-300">Workspace</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">AI workflows for every task</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">Switch between tools quickly and keep your workspace in a single dashboard shell.</p>
        </section>
        <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-panel dark:border-slate-800 dark:bg-slate-950">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-600 dark:text-brand-300">User preferences</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">Dark mode, quick actions, local history</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">Customize your experience and manage prompt history without leaving the browser.</p>
        </section>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.title} title={tool.title} description={tool.description} href={tool.href} />
        ))}
      </div>
    </div>
  );
}
