import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface SectionHeaderProps {
  title: string;
  actions?: ReactNode;
  className?: string;
}

export function SectionHeader({ title, actions, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-2 flex items-center justify-between", className)}>
      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        {title}
      </span>
      {actions && <div className="flex items-center gap-1">{actions}</div>}
    </div>
  );
}
