import { TextareaHTMLAttributes } from "react";

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export default function FormTextarea({ label, error, className, ...props }: FormTextareaProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-slate-100">{label}</label>
      <textarea
        className={`rounded-lg border border-white/20 bg-slate-900/50 px-4 py-3 text-slate-100 placeholder-slate-400 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 resize-none ${
          error ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" : ""
        } ${className || ""}`}
        rows={6}
        {...props}
      />
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}
