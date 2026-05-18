import { cn } from "@/utils/cn";
import type { ReactNode } from "react";

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => (
  <div
    className={cn(
      "rounded-3xl border border-white/70 bg-white/80 p-5 shadow-lg backdrop-blur-xl",
      className,
    )}
  >
    {children}
  </div>
);
