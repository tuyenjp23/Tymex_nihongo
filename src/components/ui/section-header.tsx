import * as React from "react";
import { cn } from "@/lib/utils";

/** SectionHeader: tiêu đề mục có dòng mô tả và vùng hành động bên phải (tùy chọn). Thẻ tiêu đề là h2 để giữ cấu trúc heading. */
export function SectionHeader({
  title,
  description,
  actions,
  className,
  id,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("mb-4 flex flex-wrap items-end justify-between gap-3", className)}>
      <div className="min-w-0">
        <h2 id={id} className="text-lg font-bold text-foreground md:text-xl">{title}</h2>
        {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  );
}
