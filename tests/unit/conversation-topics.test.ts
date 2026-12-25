import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { CONVERSATION_GROUPS } from "@/lib/types";
import { ConversationSchema } from "@/lib/schemas";

// Đọc seed đã dựng (content/seed/conversations.json) để kiểm tra đúng dữ liệu người học sẽ thấy.
const seed = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "content", "seed", "conversations.json"), "utf8"),
) as Array<Record<string, unknown>>;

describe("nhóm và chủ đề hội thoại", () => {
  it("có ít nhất 60 chủ đề, mỗi chủ đề 2–3 hội thoại cùng nhóm", () => {
    const byTopic = new Map<string, Array<Record<string, unknown>>>();
    for (const c of seed) {
      if (typeof c.topic !== "string") continue;
      byTopic.set(c.topic, [...(byTopic.get(c.topic) ?? []), c]);
    }
    expect(byTopic.size).toBeGreaterThanOrEqual(60);
    for (const [topic, members] of byTopic) {
      expect(members.length, topic).toBeGreaterThanOrEqual(2);
      expect(members.length, topic).toBeLessThanOrEqual(3);
      expect(new Set(members.map((m) => m.group)).size, topic).toBe(1);
      expect(CONVERSATION_GROUPS as readonly unknown[]).toContain(members[0].group);
    }
  });

  it("mọi hội thoại đều qua schema và có thời lượng 5–10 phút", () => {
    for (const c of seed) {
      const parsed = ConversationSchema.safeParse(c);
      expect(parsed.success, String(c.id)).toBe(true);
      const minutes = c.minutes as number;
      expect(minutes, String(c.id)).toBeGreaterThanOrEqual(5);
      expect(minutes, String(c.id)).toBeLessThanOrEqual(10);
    }
  });

  it("12 hội thoại mẫu bắt buộc có quiz 3–5 câu, đáp án đúng nằm trong lựa chọn", () => {
    const withQuiz = seed.filter((c) => Array.isArray(c.quiz));
    expect(withQuiz.length).toBe(12);
    for (const c of withQuiz) {
      const quiz = c.quiz as Array<{ options: unknown[]; answer: number }>;
      expect(quiz.length, String(c.id)).toBeGreaterThanOrEqual(3);
      expect(quiz.length, String(c.id)).toBeLessThanOrEqual(5);
      for (const q of quiz) expect(q.answer).toBeLessThan(q.options.length);
    }
  });
});
