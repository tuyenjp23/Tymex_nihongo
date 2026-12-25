/** Thống kê luyện thi từ lịch sử bài làm — thuần hàm. Chỉ là tỉ lệ đúng thô, không quy đổi điểm JLPT. */
import { addDays } from "../dates";
import type { Progress } from "../progress/model";

export interface Tally {
  correct: number;
  total: number;
}

export function skillTotals(quizzes: Progress["quizzes"]): Record<string, Tally> {
  const out: Record<string, Tally> = {};
  for (const q of quizzes) {
    for (const [skill, v] of Object.entries(q.bySkill)) {
      const t = (out[skill] ??= { correct: 0, total: 0 });
      t.correct += v.correct;
      t.total += v.total;
    }
  }
  return out;
}

export interface WeekStat extends Tally {
  start: string;
  end: string;
  /** null = tuần không làm bài */
  percent: number | null;
}

/** `weeks` khối 7 ngày liên tiếp, khối cuối kết thúc ở `today` (cũ → mới). */
export function weeklyStats(quizzes: Progress["quizzes"], today: string, weeks = 8): WeekStat[] {
  return Array.from({ length: weeks }, (_, i) => {
    const end = addDays(today, -7 * (weeks - 1 - i));
    const start = addDays(end, -6);
    let correct = 0;
    let total = 0;
    for (const q of quizzes) {
      if (q.date >= start && q.date <= end) {
        correct += q.correct;
        total += q.total;
      }
    }
    return { start, end, correct, total, percent: total === 0 ? null : Math.round((correct / total) * 100) };
  });
}

/** Câu sai nhiều lần nhất (kể cả câu đã khắc phục), kèm số lần sai. */
export function mostWrong(wrong: Progress["wrong"], limit = 5): { id: string; count: number; resolved: boolean }[] {
  return Object.entries(wrong)
    .sort((a, b) => b[1].count - a[1].count || (a[1].last < b[1].last ? 1 : -1))
    .slice(0, limit)
    .map(([id, w]) => ({ id, count: w.count, resolved: w.resolved }));
}
