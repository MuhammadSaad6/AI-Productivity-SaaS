import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import Button from '@/components/common/Button';

export default function SiteNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl shadow-sm shadow-slate-200/30 dark:border-slate-800/80 dark:bg-slate-950/95 dark:shadow-slate-950/20">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 sm:px-8 lg:px-12">
        <Link href="/" className="inline-flex items-center gap-3 text-sm font-semibold text-slate-950 transition hover:text-brand-600 dark:text-white dark:hover:text-brand-300">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-brand">SaaS</span>
          <span className="hidden sm:inline-block">AI Productivity</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
          <Link href="#features" className="transition hover:text-brand-600">Features</Link>
          <Link href="/dashboard" className="transition hover:text-brand-600">Workspace</Link>
          <Link href="#testimonials" className="transition hover:text-brand-600">Testimonials</Link>
          <Link href="#footer" className="transition hover:text-brand-600">Contact</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" className="hidden sm:inline-flex" icon={Sparkles}>
            Explore
          </Button>
          <Link href="/dashboard">
            <Button variant="primary" icon={ArrowRight}>
              Launch workspace
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
