/**
 * Chấm điểm luyện nói: so sánh câu máy nghe được với câu mẫu.
 * Chỉ đo ĐỘ GIỐNG CHỮ/CÁCH ĐỌC, KHÔNG đánh giá ngữ điệu hay phát âm. Logic thuần để test được không cần trình duyệt.
 */
import { rubyToReading, stripRuby } from "@/lib/furigana";

/** Chuẩn hóa để so sánh: NFKC, katakana → hiragana, bỏ khoảng trắng/dấu câu/kéo dài âm, chữ thường. */
export const normalizeJa = (s: string) =>
  s
    .normalize("NFKC")
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s、。，．,.!?！？「」『』ー〜~・]/g, "")
    .toLowerCase();

export type Mark = { ch: string; ok: boolean | null };

/** LCS (dãy con chung dài nhất) trên mảng ký tự. Trả về cờ "khớp" cho từng ký tự của a. */
function lcsHit(a: string[], b: string[]): { hit: boolean[]; len: number } {
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hit = new Array<boolean>(a.length).fill(false);
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      hit[i] = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return { hit, len: dp[0][0] };
}

/**
 * So sánh câu mẫu (target) với câu máy nghe được (heard).
 * score = LCS / độ dài lớn hơn, làm tròn 0–100. marks tô từng ký tự của câu mẫu (ch có dấu câu có ok = null).
 */
export function compare(target: string, heard: string): { score: number; marks: Mark[] } {
  const t = [...normalizeJa(target)];
  const g = [...normalizeJa(heard)];
  const { hit, len } = lcsHit(t, g);
  const score = Math.round((len / Math.max(t.length, g.length, 1)) * 100);
  let k = 0;
  const marks = [...stripRuby(target).normalize("NFKC")].map((ch) =>
    normalizeJa(ch) === "" ? { ch, ok: null } : { ch, ok: hit[k++] },
  );
  return { score, marks };
}

/**
 * Cách đọc hiragana của câu mẫu, lấy từ chú âm {漢字|かな}. Dùng để so sánh khi máy ghi Kanji khác nhưng đọc đúng.
 * Ví dụ: "{今日|きょう}は" → "きょうは".
 */
export const readingOf = (ja: string) => rubyToReading(ja);

/**
 * Điểm cuối cùng: lấy điểm cao hơn giữa so theo chữ (câu mẫu hiển thị) và so theo cách đọc (chú âm).
 * Marks luôn tô theo chữ hiển thị để người học thấy đúng chữ cần nói.
 */
export function scoreLine(ja: string, heard: string): { score: number; marks: Mark[] } {
  const byText = compare(stripRuby(ja), heard);
  const reading = readingOf(ja);
  if (reading === stripRuby(ja)) return byText;
  const byReading = compare(reading, heard).score;
  return byReading > byText.score ? { ...byText, score: byReading } : byText;
}

/** Thông điệp phản hồi theo điểm (đúng mục 5 của tài liệu nâng cấp). */
export function feedbackFor(score: number): string {
  if (score >= 90) return "Tuyệt vời";
  if (score >= 70) return "Khá tốt";
  return "Nghe mẫu rồi thử lại chậm hơn";
}
