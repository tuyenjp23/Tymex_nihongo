"use client";
import { useProgress } from "@/lib/progress/store";
import { mostWrong, skillTotals, weeklyStats } from "@/lib/jlpt/stats";
import { SKILL_LABELS, type ExamSkill } from "@/config/jlpt";
import { formatDateVi, todayString } from "@/lib/dates";
import { Card, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Ja } from "@/components/ja";

/** `stems`: id câu hỏi → đề bài, để hiện "câu hay sai". */
export function StatsPanel({ stems }: { stems: Record<string, string> }) {
  const p = useProgress();
  if (!p) return null;
  const skills = skillTotals(p.quizzes);
  const weeks = weeklyStats(p.quizzes, todayString());
  const wrong = mostWrong(p.wrong).filter((w) => stems[w.id]);
  const summary = weeks.filter((w) => w.percent !== null).map((w) => `tuần đến ${formatDateVi(w.end)}: ${w.percent}%`).join("; ");

  return (
    <Card>
      <CardTitle>Thống kê luyện đề</CardTitle>
      {p.quizzes.length === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground">Chưa có bài làm nào. Làm một bài để xem điểm theo kỹ năng và biểu đồ theo tuần.</p>
      ) : (
        <div className="mt-3 space-y-4">
          <div className="space-y-2">
            {Object.entries(skills).map(([sk, v]) => (
              <div key={sk}>
                <div className="flex justify-between text-sm"><span>{SKILL_LABELS[sk as ExamSkill] ?? sk}</span><span className="tabular-nums">{v.correct}/{v.total}</span></div>
                <Progress value={v.correct} max={Math.max(v.total, 1)} label={`Tỉ lệ đúng ${SKILL_LABELS[sk as ExamSkill] ?? sk}`} />
              </div>
            ))}
          </div>
          <figure>
            <figcaption className="mb-1 text-sm font-semibold">Tỉ lệ đúng 8 tuần gần đây</figcaption>
            <svg viewBox="0 0 320 120" className="w-full max-w-md" role="img" aria-label={summary || "Chưa có dữ liệu"}>
              <line x1="0" y1="100" x2="320" y2="100" stroke="var(--border)" />
              {weeks.map((w, i) => (
                <g key={w.end}>
                  {w.percent !== null ? (
                    <>
                      <rect x={i * 40 + 8} y={100 - w.percent * 0.82} width="24" height={Math.max(2, w.percent * 0.82)} rx="3" fill="var(--primary)" />
                      <text x={i * 40 + 20} y={95 - w.percent * 0.82} textAnchor="middle" fontSize="10" fill="currentColor">{w.percent}%</text>
                    </>
                  ) : null}
                  <text x={i * 40 + 20} y="114" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.7">{w.end.slice(8)}/{w.end.slice(5, 7)}</text>
                </g>
              ))}
            </svg>
          </figure>
          {wrong.length > 0 ? (
            <div>
              <h3 className="text-sm font-semibold">Câu hay sai</h3>
              <ol className="mt-1 space-y-1.5">
                {wrong.map((w) => (
                  <li key={w.id} className="flex items-start justify-between gap-3 text-sm">
                    <Ja text={stems[w.id]} className="min-w-0" />
                    <span className="shrink-0 text-muted-foreground">sai {w.count} lần{w.resolved ? " · đã khắc phục" : ""}</span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
          <p className="text-xs text-muted-foreground">Đây là tỉ lệ đúng thô trên câu hỏi của app, không phải điểm JLPT dự đoán.</p>
        </div>
      )}
    </Card>
  );
}
