interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export default function TextArea({ label, className = '', ...props }: TextAreaProps) {
  return (
    <label className="block text-sm font-medium text-slate-900 dark:text-slate-100">
      <span>{label}</span>
      <textarea
        className={"mt-3 w-full rounded-[1.75rem] border border-slate-200 bg-white px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-brand-400 dark:focus:ring-brand-500/10 " + className}
        {...props}
      />
    </label>
  );
}
