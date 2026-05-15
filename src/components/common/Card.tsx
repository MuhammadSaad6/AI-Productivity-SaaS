import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export default function Card({ children, className = '', ...props }: CardProps) {
  return (
    <div className={cn('rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel dark:border-slate-800 dark:bg-slate-950', className)} {...props}>
      {children}
    </div>
  );
}
