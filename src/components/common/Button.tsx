import type { ButtonHTMLAttributes } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: LucideIcon;
}

export default function Button({ variant = 'primary', icon: Icon, className = '', children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
        variant === 'primary' && 'bg-brand-600 text-white hover:bg-brand-700 focus-visible:outline-brand-500',
        variant === 'secondary' && 'border border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600',
        variant === 'ghost' && 'bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',
        props.disabled && 'cursor-not-allowed opacity-60',
        className
      )}
      {...props}
    >
      {Icon ? <Icon className={cn('mr-2 h-4 w-4', children ? 'inline-block' : '')} /> : null}
      {children}
    </button>
  );
}
