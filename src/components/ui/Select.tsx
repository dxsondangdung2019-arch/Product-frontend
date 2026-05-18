import type { SelectHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
};

export const Select = ({
  className,
  label,
  id,
  children,
  ...props
}: SelectProps) => (
  <label
    className="flex w-full flex-col gap-2 text-sm font-medium text-slate-700"
    htmlFor={id}
  >
    {label ? <span>{label}</span> : null}
    <select
      id={id}
      className={cn(
        "w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  </label>
);
