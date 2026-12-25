import * as React from "react";
import { cn } from "@/lib/utils";

/** Stat: một ô số liệu (nhãn nhỏ + giá trị lớn). Dùng cho dải thống kê trên trang chủ và trang tiến độ. */
export function Stat({
  label,
  value,
  hint,
  className,
}: {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-[var(--radius)] border border-border bg-card p-4 shadow-[var(--shadow-sm)]", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{value}</p>
      {hint ? <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
