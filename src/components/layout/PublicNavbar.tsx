'use client';

import Link from 'next/link';
import { Menu, X, Zap } from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from '@/components/common/ThemeToggle';
import useTheme from '@/hooks/useTheme';

export default function PublicNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header suppressHydrationWarning className="sticky top-0 z-50 border-b border-slate-200/50 bg-white/80 backdrop-blur-md dark:border-slate-800/50 dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-950 transition hover:text-brand-600 dark:text-white dark:hover:text-brand-300">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Zap className="h-5 w-5" />
          </div>
          <span className="hidden sm:inline">AI Productivity</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden flex-1 items-center justify-center gap-8 md:flex">
          <Link href="#features" className="text-sm text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
            Features
          </Link>
          <Link href="#pricing" className="text-sm text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
            Pricing
          </Link>
          <Link href="#" className="text-sm text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
            Docs
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle currentTheme={theme} onToggle={toggleTheme} />
          
          <Link href="/dashboard" className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700">
            Launch App
          </Link>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 md:hidden">
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 md:hidden">
          <div className="flex flex-col gap-4 px-6 py-4 sm:px-8">
            <Link href="#features" className="text-sm text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              Features
            </Link>
            <Link href="#pricing" className="text-sm text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              Pricing
            </Link>
            <Link href="#" className="text-sm text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              Docs
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
