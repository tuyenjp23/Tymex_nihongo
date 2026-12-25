import Link from "next/link";
import { ensureModule, getVisible } from "@/lib/content";
import { PageHeader } from "@/components/ui/card";
import { chipClass, FilterBar } from "@/components/ui/chip";
import { SpeakingTrainer } from "@/components/speaking/SpeakingTrainer";
import { CONVERSATION_GROUPS, CONVERSATION_GROUP_LABELS, type ConversationGroup } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata = { title: "Luyện nói" };

export default async function SpeakingPage({ searchParams }: { searchParams: Promise<{ c?: string; group?: string }> }) {
  const { c: cParam, group: groupParam } = await searchParams;
  await ensureModule("conversation");
  const items = await getVisible("conversations");
  const group = (CONVERSATION_GROUPS as readonly string[]).includes(groupParam ?? "") ? (groupParam as ConversationGroup) : null;
  const list = items.filter((x) => !group || x.group === group);
  const selected = items.find((x) => x.id === cParam) ?? list[0] ?? null;
  const qs = (g: string | null, c?: string) => {
    const p = new URLSearchParams();
    if (g) p.set("group", g);
    if (c) p.set("c", c);
    return `/speaking${p.size ? `?${p}` : ""}`;
  };

  return (
    <>
      <PageHeader
        title="Luyện nói"
        titleJa="話す練習"
        description="Chọn một hội thoại, nghe mẫu, nói theo và xem máy chấm độ giống chữ. Điểm không đánh giá ngữ điệu."
      />
      <FilterBar label="Nhóm" className="mb-[var(--gap)]">
        <Link href={qs(null)} aria-current={!group ? "true" : undefined} className={chipClass(!group)}>Tất cả</Link>
        {CONVERSATION_GROUPS.map((g) => (
          <Link key={g} href={qs(g)} aria-current={group === g ? "true" : undefined} className={chipClass(group === g)}>
            {CONVERSATION_GROUP_LABELS[g]}
          </Link>
        ))}
      </FilterBar>

      <div className="grid gap-[var(--gap)] md:grid-cols-[18rem_1fr]">
        <nav aria-label="Chọn hội thoại để luyện nói" className={cn("max-h-[70vh] overflow-y-auto rounded-[var(--radius)] border border-border bg-card p-2", cParam && "order-2 md:order-none")}>
          <ul className="space-y-1">
            {list.map((x) => (
              <li key={x.id}>
                <Link
                  href={qs(group, x.id)}
                  aria-current={selected?.id === x.id ? "true" : undefined}
                  className={cn("block rounded-md px-3 py-2 text-sm hover:bg-muted", selected?.id === x.id && "bg-muted font-semibold")}
                >
                  {x.title}
                  <span className="block text-xs text-muted-foreground">{x.level_hint} · {x.lines.length} câu</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Trên điện thoại, khi đã chọn bài thì khung luyện nói nằm trên danh sách để không phải cuộn tìm. */}
        <div className="min-w-0">
          {selected ? (
            <>
              <h2 className="mb-3 text-lg font-bold">{selected.title}</h2>
              <SpeakingTrainer
                key={selected.id}
                setId={selected.id}
                lines={selected.lines.map((l) => ({ speaker: l.speaker, ja: l.ja, vi: l.vi }))}
              />
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Chưa có hội thoại nào trong nhóm này.</p>
          )}
        </div>
      </div>
    </>
  );
}
