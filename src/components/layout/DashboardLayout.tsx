'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useSidebarStore } from '@/store/sidebarStore';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { isOpen } = useSidebarStore();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 p-6 sm:pl-[310px] xl:p-10">
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <Navbar />
            <div suppressHydrationWarning className={isOpen ? 'transition duration-300' : ''}>{children}</div>
          </motion.main>
        </div>
      </div>
    </div>
  );
}
