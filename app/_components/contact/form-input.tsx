import { InputHTMLAttributes } from "react";

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function FormInput({ label, error, className, ...props }: FormInputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-slate-100">{label}</label>
      <input
        className={`rounded-lg border border-white/20 bg-slate-900/50 px-4 py-3 text-slate-100 placeholder-slate-400 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 ${
          error ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" : ""
        } ${className || ""}`}
        {...props}
      />
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}
