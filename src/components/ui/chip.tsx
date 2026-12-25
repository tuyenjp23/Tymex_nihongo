import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Chip: nút lọc dạng viên thuốc. Dùng `aria-pressed` để báo trạng thái bật/tắt cho trình đọc màn hình.
 * Viền và chữ đủ tương phản ở cả hai chế độ; có focus ring rõ khi dùng bàn phím.
 */
/** Lớp CSS của chip; dùng chung cho nút (Chip) và liên kết (Link) để giao diện khớp nhau. */
export function chipClass(selected = false, className?: string) {
  return cn(
    "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]",
    selected
      ? "border-transparent bg-primary text-primary-foreground shadow-[var(--shadow-sm)]"
      : "border-border bg-card text-foreground hover:bg-muted",
    className,
  );
}

/**
 * Chip: nút lọc dạng viên thuốc. Dùng `aria-pressed` để báo trạng thái bật/tắt cho trình đọc màn hình.
 */
export function Chip({
  selected = false,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return <button type="button" aria-pressed={selected} className={chipClass(selected, className)} {...props} />;
}

/**
 * FilterBar: nhóm chip có nhãn cho một tiêu chí lọc (ví dụ "Cấp độ" hoặc "Nhóm").
 * Dùng role="group" để trình đọc màn hình đọc được tên nhóm.
 */
export function FilterBar({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className="mr-1 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}
