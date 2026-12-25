/**
 * Kế hoạch học đến ngày thi — thuần hàm. Chia số mục CHƯA XEM cho số ngày còn lại.
 * Mục xem trong hôm nay được tính vào chỉ tiêu hôm nay, để chỉ tiêu không "chạy" theo khi người học đang học.
 */
import { daysBetween } from "../dates";

export interface PlanSlice {
  total: number;
  /** số mục chưa xem */
  remaining: number;
  /** chỉ tiêu mỗi ngày */
  perDay: number;
  doneToday: number;
  /** khóa tiến độ của các mục còn phải học hôm nay */
  todayKeys: string[];
}

/** Số ngày còn học được, tính cả hôm nay; không tính ngày thi. 0 = đã đến hoặc qua ngày thi. */
export function studyDaysLeft(today: string, examDate: string): number {
  return Math.max(0, daysBetween(today, examDate));
}

export function planSlice(keys: string[], seen: Record<string, string>, today: string, daysLeft: number): PlanSlice {
  let doneToday = 0;
  const unseen: string[] = [];
  for (const k of keys) {
    if (!seen[k]) unseen.push(k);
    else if (seen[k] === today) doneToday++;
  }
  const perDay = daysLeft > 0 ? Math.ceil((unseen.length + doneToday) / daysLeft) : 0;
  return { total: keys.length, remaining: unseen.length, perDay, doneToday, todayKeys: unseen.slice(0, Math.max(0, perDay - doneToday)) };
}
