import { ensureModule, getVisible } from "@/lib/content";
import Link from "next/link";
import { PageHeader } from "@/components/ui/card";
import { chipClass, FilterBar } from "@/components/ui/chip";
import { Explorer, type ExplorerRow } from "@/components/content/explorer";
import { buildSearchIndex } from "@/lib/search";
import { CONVERSATION_CATEGORY_LABELS, CONVERSATION_GROUPS, CONVERSATION_GROUP_LABELS } from "@/lib/types";
import { POLITENESS_LABELS } from "@/lib/schemas";

export const metadata = { title: "Giao tiếp thực tế" };

export default async function ConversationPage({ searchParams }: { searchParams: Promise<{ level?: string; group?: string }> }) {
  const { level, group: groupParam } = await searchParams;
  const initialLevel = ["N5", "N4", "N3", "N2", "N1"].includes(level ?? "") ? (level as string) : "";
  await ensureModule("conversation");
  const items = await getVisible("conversations");
  // Lọc theo 7 nhóm công sở; hội thoại chưa gán nhóm vẫn hiện khi không lọc.
  const initialGroup = (CONVERSATION_GROUPS as readonly string[]).includes(groupParam ?? "") ? (groupParam as string) : "";
  const topicsOf = (group: string) => new Set(items.filter((c) => c.group === group && c.topic).map((c) => c.topic));
  const rows: ExplorerRow[] = items.map((c) => ({
    id: c.id,
    href: `/conversation/${c.id}`,
    level: c.level_hint,
    group: c.group ?? "",
    title: c.title,
    subtitle: c.goal,
    meta: c.topic_title ?? CONVERSATION_CATEGORY_LABELS[c.category],
    status: c.status,
    index: buildSearchIndex([c.title, c.context, c.goal, c.topic_title ?? "", CONVERSATION_CATEGORY_LABELS[c.category], POLITENESS_LABELS[c.politeness], ...c.lines.flatMap((l) => [l.ja, l.vi]), ...c.tags]),
  }));
  const groups = CONVERSATION_GROUPS.filter((g) => items.some((c) => c.group === g)).map((g) => ({ value: g, label: CONVERSATION_GROUP_LABELS[g] }));
  const qsFor = (group: string) => {
    const qs = new URLSearchParams();
    if (initialLevel) qs.set("level", initialLevel);
    if (group) qs.set("group", group);
    return qs.size ? `/conversation?${qs}` : "/conversation";
  };
  return (
    <>
      <PageHeader
        title="Giao tiếp thực tế"
        titleJa="会話"
        description="Hội thoại công sở theo nhóm và chủ đề: nghe, lặp lại, nhập vai, làm quiz. Mỗi bài khoảng 5–10 phút. Cấp độ là độ khó ngôn ngữ gợi ý."
      />
      <nav aria-label="Chọn nhóm hội thoại" className="mb-[var(--gap)]">
        <FilterBar label="Nhóm">
          <Link href={qsFor("")} aria-current={!initialGroup ? "true" : undefined} className={chipClass(!initialGroup)}>Tất cả</Link>
          {groups.map((g) => {
            const active = initialGroup === g.value;
            const n = topicsOf(g.value).size;
            return (
              <Link key={g.value} href={qsFor(active ? "" : g.value)} aria-current={active ? "true" : undefined} className={chipClass(active)}>
                {g.label}
                <span className="text-xs opacity-80">· {n} chủ đề</span>
              </Link>
            );
          })}
        </FilterBar>
      </nav>
      <Explorer key={`${initialGroup}|${initialLevel}`} initialLevel={initialLevel} initialGroup={initialGroup} rows={rows} groupLabel="Nhóm" groups={groups} searchPlaceholder="Tìm tình huống, câu nói, tiếng Việt…" />
    </>
  );
}
