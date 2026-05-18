import type { InputHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  helperText?: string;
};

export const Input = ({
  className,
  label,
  helperText,
  id,
  ...props
}: InputProps) => (
  <label
    className="flex w-full flex-col gap-2 text-sm font-medium text-slate-700"
    htmlFor={id}
  >
    {label ? <span>{label}</span> : null}
    <input
      id={id}
      className={cn(
        "w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100",
        className,
      )}
      {...props}
    />
    {helperText ? (
      <span className="text-xs font-normal text-slate-500">{helperText}</span>
    ) : null}
  </label>
);
