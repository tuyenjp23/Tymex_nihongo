import { describe, expect, it } from "vitest";
import questions from "../../content/seed/questions.json";
import passages from "../../content/seed/passages.json";
import { planSlice, studyDaysLeft } from "@/lib/jlpt/plan";
import { mostWrong, skillTotals, weeklyStats } from "@/lib/jlpt/stats";
import { emptyProgress, mergeProgress, parseProgress, setStudyPlan } from "@/lib/progress/model";
import { LEVELS } from "@/lib/types";

describe("ngân hàng câu hỏi JLPT", () => {
  it.each(LEVELS)("%s có ít nhất 60 câu và 5 bài đọc", (level) => {
    expect(questions.filter((q) => q.level === level).length).toBeGreaterThanOrEqual(60);
    expect(passages.filter((p) => p.level === level && p.kind === "reading").length).toBeGreaterThanOrEqual(5);
  });

  it("câu hỏi cách đọc không để lộ furigana của từ đang hỏi", () => {
    const leaked = questions.filter((q) => q.topic === "reading" && /「[^」]*\{[^」]*」/.test(q.stem));
    expect(leaked.map((q) => q.id)).toEqual([]);
  });
});

describe("kế hoạch học", () => {
  const keys = ["a", "b", "c", "d", "e"];

  it("chia đều số mục chưa xem cho số ngày còn lại", () => {
    expect(studyDaysLeft("2026-01-01", "2026-01-03")).toBe(2);
    const s = planSlice(keys, {}, "2026-01-01", 2);
    expect(s.perDay).toBe(3);
    expect(s.todayKeys).toEqual(["a", "b", "c"]);
  });

  it("mục đã xem hôm nay được trừ vào chỉ tiêu, chỉ tiêu không chạy", () => {
    const s = planSlice(keys, { a: "2026-01-01", b: "2026-01-01" }, "2026-01-01", 2);
    expect(s.perDay).toBe(3);
    expect(s.todayKeys).toEqual(["c"]);
  });

  it("đến ngày thi thì không còn chỉ tiêu", () => {
    expect(studyDaysLeft("2026-01-03", "2026-01-01")).toBe(0);
    expect(planSlice(keys, {}, "2026-01-03", 0).todayKeys).toEqual([]);
  });

  it("lưu kế hoạch, dữ liệu cũ không có vẫn đọc được, gộp lấy bản mới hơn", () => {
    const old = emptyProgress() as unknown as Record<string, unknown>;
    delete old.plan;
    const parsed = parseProgress(old);
    expect(parsed.ok && parsed.value.plan).toBeNull();
    const a = setStudyPlan(emptyProgress(), { level: "N4", examDate: "2026-07-01" }, "2026-01-01T00:00:00.000Z");
    const b = setStudyPlan(emptyProgress(), { level: "N3", examDate: "2026-12-01" }, "2026-02-01T00:00:00.000Z");
    expect(mergeProgress(a, b).plan?.level).toBe("N3");
    expect(mergeProgress(a, emptyProgress()).plan?.level).toBe("N4");
  });
});

describe("thống kê luyện đề", () => {
  const quiz = (date: string, correct: number, total: number) => ({
    id: date + correct, at: date, date, kind: "mock" as const, level: "N5", skill: "mixed",
    total, correct, percent: (correct / total) * 100, durationSec: 1, bySkill: { grammar: { correct, total } }, questionIds: [],
  });

  it("cộng theo kỹ năng và gom theo tuần", () => {
    const list = [quiz("2026-03-10", 3, 4), quiz("2026-03-09", 1, 4), quiz("2026-03-01", 2, 2)];
    expect(skillTotals(list).grammar).toEqual({ correct: 6, total: 10 });
    const weeks = weeklyStats(list, "2026-03-10", 3);
    expect(weeks.map((w) => w.percent)).toEqual([null, 100, 50]);
  });

  it("câu sai nhiều nhất đứng đầu", () => {
    const w = (count: number) => ({ count, last: "2026-01-01", correctStreak: 0, resolved: false });
    expect(mostWrong({ x: w(1), y: w(3) }, 1)[0].id).toBe("y");
  });
});
