import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function Input({ hasError = false, className = "", ...props }: InputProps) {
  return (
    <input
      className={`h-11 w-full rounded-xl border bg-slate-900 px-4 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
        hasError
          ? "border-rose-500 focus:border-rose-400 focus:ring-rose-400/40"
          : "border-slate-700 focus:border-cyan-400 focus:ring-cyan-400/40"
      } ${className}`}
      {...props}
    />
  );
}
