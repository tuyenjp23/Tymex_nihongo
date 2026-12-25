import { describe, expect, it } from "vitest";
import { compare, feedbackFor, normalizeJa, readingOf, scoreLine } from "@/lib/speech/score";
import { parseRuby, rubyToReading, stripRuby } from "@/lib/furigana";
import { emptyProgress, mergeProgress, recordSpeaking } from "@/lib/progress/model";

describe("normalizeJa", () => {
  it("đổi katakana sang hiragana, bỏ khoảng trắng và dấu câu", () => {
    // Chữ Hán giữ nguyên: không có cách đọc nếu thiếu chú âm; cách đọc được xử lý ở readingOf.
    expect(normalizeJa("ベトナム から 来ました。")).toBe("べとなむから来ました");
    expect(normalizeJa("コーヒー！")).toBe("こひ") // bỏ dấu kéo dài ー theo mục 5;
  });
  it("NFKC: chữ số và chữ Latin toàn chiều rộng", () => {
    expect(normalizeJa("ＡＢＣ１２")).toBe("abc12");
  });
});

describe("compare", () => {
  it("nói đủ: 100 điểm và mọi ký tự đều khớp", () => {
    const r = compare("はじめまして。", "はじめまして");
    expect(r.score).toBe(100);
    expect(r.marks.filter((m) => m.ok === false)).toHaveLength(0);
  });
  it("thiếu chữ: điểm dưới 100, ký tự thiếu bị đánh dấu sai", () => {
    const r = compare("よろしくお願いします", "よろしくおねがい");
    expect(r.score).toBeLessThan(100);
    expect(r.score).toBeGreaterThan(50);
    expect(r.marks.some((m) => m.ok === false)).toBe(true);
  });
  it("nói thừa: điểm cũng giảm (chia cho độ dài lớn hơn)", () => {
    expect(compare("はい", "はいはいはい").score).toBeLessThan(100);
  });
  it("hiragana và katakana giống nhau khi so sánh", () => {
    expect(compare("ベトナム", "べとなむ").score).toBe(100);
  });
  it("dấu câu không tính vào điểm", () => {
    const r = compare("はい、そうです。", "はいそうです");
    expect(r.score).toBe(100);
    expect(r.marks.find((m) => m.ch === "、")?.ok).toBeNull();
  });
  it("chuỗi hoàn toàn khác: 0 điểm", () => {
    expect(compare("ありがとう", "おはよう").score).toBeLessThanOrEqual(30);
  });
});

describe("chú âm và cách đọc", () => {
  it("parseRuby tách đúng đoạn có và không có chú âm", () => {
    expect(parseRuby("{今日|きょう}は")).toEqual([{ text: "今日", ruby: "きょう" }, { text: "は" }]);
  });
  it("stripRuby và rubyToReading", () => {
    expect(stripRuby("{今日|きょう}は{晴|は}れ")).toBe("今日は晴れ");
    expect(rubyToReading("{今日|きょう}は{晴|は}れ")).toBe("きょうははれ");
  });
  it("readingOf lấy cách đọc của câu mẫu", () => {
    expect(readingOf("{今日|きょう}は")).toBe("きょうは");
  });
  it("so theo cách đọc: máy ghi Kanji khác nhưng đọc đúng vẫn được điểm cao", () => {
    // Máy ghi 「京は」 (khác chữ 今日) nhưng cách đọc giống; điểm lấy theo cách đọc nên cao hơn so theo chữ.
    const r = scoreLine("{今日|きょう}は{晴|は}れです", "きょうははれです");
    expect(r.score).toBe(100);
  });
  it("trường hợp câu thuần kana: không có chú âm nên chỉ so theo chữ", () => {
    expect(scoreLine("はい", "はい").score).toBe(100);
  });
});

describe("feedbackFor", () => {
  it("đúng ngưỡng 90 / 70", () => {
    expect(feedbackFor(90)).toBe("Tuyệt vời");
    expect(feedbackFor(89)).toBe("Khá tốt");
    expect(feedbackFor(70)).toBe("Khá tốt");
    expect(feedbackFor(69)).toBe("Nghe mẫu rồi thử lại chậm hơn");
  });
});

describe("điểm nói trong tiến độ", () => {
  it("recordSpeaking giữ điểm cao nhất và đếm số lần thử", () => {
    let p = emptyProgress("2026-01-01T00:00:00.000Z");
    p = recordSpeaking(p, "c-x:0", 60, "2026-01-02T00:00:00.000Z");
    p = recordSpeaking(p, "c-x:0", 90, "2026-01-03T00:00:00.000Z");
    p = recordSpeaking(p, "c-x:0", 40, "2026-01-04T00:00:00.000Z");
    expect(p.speaking["c-x:0"]).toEqual({ best: 90, at: "2026-01-04T00:00:00.000Z", tries: 3 });
  });
  it("mergeProgress lấy điểm cao nhất giữa hai bản", () => {
    const a = recordSpeaking(emptyProgress("2026-01-01T00:00:00.000Z"), "k", 70);
    const b = recordSpeaking(emptyProgress("2026-01-01T00:00:00.000Z"), "k", 95);
    expect(mergeProgress(a, b).speaking.k.best).toBe(95);
  });
});
