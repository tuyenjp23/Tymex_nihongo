"use client";
import * as React from "react";
import Link from "next/link";
import { useProgress, progressStore } from "@/lib/progress/store";
import { setStudyPlan } from "@/lib/progress/model";
import { useItemLevels } from "@/lib/use-item-levels";
import { planSlice, studyDaysLeft } from "@/lib/jlpt/plan";
import { formatDateVi, todayString } from "@/lib/dates";
import { LEVELS, type Level } from "@/lib/types";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/form";

const GROUPS = [
  { type: "vocabulary", label: "Từ vựng" },
  { type: "kanji", label: "Kanji" },
  { type: "grammar", label: "Ngữ pháp" },
] as const;
/** Số mục liệt kê mỗi nhóm; phần còn lại chỉ đếm để trang không dài vô tận khi ngày thi sát. */
const SHOW = 12;

type Labels = Record<string, { label: string; meaning: string }>;

export function StudyPlan() {
  const p = useProgress();
  const levels = useItemLevels();
  const [level, setLevel] = React.useState<Level>("N5");
  const [date, setDate] = React.useState("");
  const [editing, setEditing] = React.useState(false);
  const [labels, setLabels] = React.useState<Labels>({});
  const plan = p?.plan ?? null;
  const today = todayString();
  const daysLeft = plan ? studyDaysLeft(today, plan.examDate) : 0;

  const slices = React.useMemo(() => {
    if (!p || !plan || !levels || levels === "error") return null;
    return GROUPS.map((g) => {
      const keys: string[] = [];
      for (const [k, l] of levels) if (l === plan.level && k.startsWith(`${g.type}:`)) keys.push(k);
      return { ...g, ...planSlice(keys, p.seen, today, daysLeft) };
    });
  }, [p, plan, levels, today, daysLeft]);

  const wanted = (slices ?? []).flatMap((s) => s.todayKeys.slice(0, SHOW)).join(",");
  React.useEffect(() => {
    if (!wanted) return;
    let live = true;
    fetch(`/api/item-labels?keys=${encodeURIComponent(wanted)}`)
      .then((r) => (r.ok ? (r.json() as Promise<Labels>) : {}))
      .then((body) => live && setLabels((prev) => ({ ...prev, ...body })))
      .catch(() => {}); // không tải được nhãn thì vẫn còn số đếm và link tới danh sách
    return () => {
      live = false;
    };
  }, [wanted]);

  if (!p) return null;
  const showForm = !plan || editing;

  return (
    <Card>
      <CardTitle>Kế hoạch học</CardTitle>
      {showForm ? (
        <form
          className="mt-3 flex flex-wrap items-end gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!date || date <= today) return;
            progressStore.update((cur) => setStudyPlan(cur, { level, examDate: date }));
            setEditing(false);
          }}
        >
          <div>
            <Label htmlFor="plan-level">Cấp thi</Label>
            <Select id="plan-level" value={level} onChange={(e) => setLevel(e.target.value as Level)}>
              {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
            </Select>
          </div>
          <div>
            <Label htmlFor="plan-date">Ngày thi</Label>
            <Input id="plan-date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} required />
          </div>
          <Button type="submit" disabled={!date || date <= today}>Lập kế hoạch</Button>
          {plan ? <Button type="button" variant="ghost" onClick={() => setEditing(false)}>Hủy</Button> : null}
          <p className="basis-full text-xs text-muted-foreground">Chọn một ngày sau hôm nay. Lịch thi chính thức xem tại jlpt.jp.</p>
        </form>
      ) : (
        <>
          <p className="mt-2 text-sm">
            <strong>{plan.level}</strong> · ngày thi {formatDateVi(plan.examDate)} · {daysLeft > 0 ? `còn ${daysLeft} ngày` : "đã đến ngày thi"}
          </p>
          {levels === "error" ? <p className="mt-2 text-sm text-danger">Không tải được danh sách mục học. Hãy tải lại trang.</p> : null}
          {daysLeft > 0 && slices ? (
            <div className="mt-3 space-y-3">
              <h3 className="text-sm font-semibold">Hôm nay cần học</h3>
              {slices.map((s) => (
                <div key={s.type}>
                  <p className="text-sm">
                    <span className="font-medium">{s.label}:</span>{" "}
                    {s.total === 0 ? "chưa có dữ liệu" : s.todayKeys.length > 0 ? `${s.todayKeys.length} mục (còn ${s.remaining}/${s.total})` : s.remaining === 0 ? "đã xem hết" : "đã đủ hôm nay"}
                  </p>
                  {s.todayKeys.length > 0 ? (
                    <ul className="mt-1 flex flex-wrap gap-1.5">
                      {s.todayKeys.slice(0, SHOW).map((k) => (
                        <li key={k}>
                          <Link lang="ja" title={labels[k]?.meaning} href={`/${s.type}/${encodeURIComponent(k.slice(s.type.length + 1))}`} className="nc-touch inline-flex min-h-9 items-center rounded-lg border border-border px-2.5 text-sm hover:bg-muted">
                            {labels[k]?.label ?? "…"}
                          </Link>
                        </li>
                      ))}
                      {s.todayKeys.length > SHOW ? <li className="self-center text-xs text-muted-foreground">+{s.todayKeys.length - SHOW} mục nữa</li> : null}
                    </ul>
                  ) : null}
                </div>
              ))}
              <p className="text-xs text-muted-foreground">Danh sách lấy từ dữ liệu của app, không phải danh sách chuẩn của JLPT.</p>
            </div>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => { setLevel(plan.level as Level); setDate(plan.examDate); setEditing(true); }}>Đổi kế hoạch</Button>
          </div>
        </>
      )}
    </Card>
  );
}
