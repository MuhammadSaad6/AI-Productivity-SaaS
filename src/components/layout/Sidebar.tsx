'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Menu, Home, MessageSquare, FileText, CheckCircle2, Code2, Image, Clock, Settings2 } from 'lucide-react';
import { useSidebarStore } from '@/store/sidebarStore';
import { navigationItems } from '@/constants/navigation';

export default function Sidebar() {
  const { isOpen, toggle } = useSidebarStore();

  return (
    <div className="relative">
      <button onClick={toggle} className="absolute left-full top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-lg transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 sm:hidden">
        <Menu className="h-5 w-5" />
      </button>
      <motion.aside
        suppressHydrationWarning
        initial={{ x: -320 }}
        animate={{ x: isOpen ? 0 : -320 }}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
        className="fixed inset-y-0 left-0 z-30 w-[280px] translate-x-0 overflow-y-auto border-r border-slate-200 bg-white p-6 shadow-panel dark:border-slate-800 dark:bg-slate-950 sm:static sm:translate-x-0"
      >
        <div className="mb-10 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-3xl bg-brand-600 text-white shadow-glow">
            <Home className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">AI Productivity</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">SaaS workspace</p>
          </div>
        </div>
        <nav className="space-y-1">
          {navigationItems.map((item) => (
            <Link key={item.label} href={item.href} className="group flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white">
              <item.icon className="h-4 w-4 transition group-hover:text-brand-600" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </motion.aside>
      {isOpen ? <div suppressHydrationWarning className="fixed inset-0 z-20 bg-slate-950/40 sm:hidden" onClick={toggle} /> : null}
    </div>
  );
}
