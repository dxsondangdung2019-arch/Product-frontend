import { cn } from "@/utils/cn";
import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  tone?: "slate" | "sky" | "emerald" | "amber" | "rose";
  className?: string;
};

const toneStyles: Record<NonNullable<BadgeProps["tone"]>, string> = {
  slate: "bg-slate-100 text-slate-700",
  sky: "bg-sky-100 text-sky-700",
  emerald: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
  rose: "bg-rose-100 text-rose-700",
};

export const Badge = ({ children, tone = "slate", className }: BadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
      toneStyles[tone],
      className,
    )}
  >
    {children}
  </span>
);
