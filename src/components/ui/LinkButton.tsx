import { Link, type LinkProps } from "react-router-dom";

import { cn } from "@/utils/cn";

type LinkButtonProps = LinkProps & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  className?: string;
};

const variantStyles: Record<NonNullable<LinkButtonProps["variant"]>, string> = {
  primary: "bg-slate-950 text-white hover:bg-slate-800 shadow-glow",
  secondary: "bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50",
  ghost: "bg-transparent text-slate-700 hover:bg-slate-100",
  danger: "bg-rose-600 text-white hover:bg-rose-500",
};

export const LinkButton = ({
  className,
  variant = "primary",
  ...props
}: LinkButtonProps) => (
  <Link
    className={cn(
      "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2",
      variantStyles[variant],
      className,
    )}
    {...props}
  />
);
