"use client";
import * as React from "react";
import { Ja } from "@/components/ja";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface QuizItem {
  question_vi: string;
  options: { ja: string; vi: string }[];
  answer: number;
  explanation_vi: string;
}

/**
 * Quiz 3–5 câu cho một hội thoại: chọn đáp án, xem giải thích ngay, cuối cùng có tổng điểm.
 * Không lưu tiến độ ở đây (tiến độ chung do trang tiến độ quản lý); làm lại bằng nút "Làm lại".
 */
export function ConversationQuiz({ items }: { items: QuizItem[] }) {
  const [picked, setPicked] = React.useState<(number | null)[]>(() => items.map(() => null));
  const done = picked.every((p) => p !== null);
  const score = picked.filter((p, i) => p === items[i].answer).length;

  return (
    <section aria-label="Kiểm tra hiểu bài" className="space-y-5">
      <p className="text-sm text-muted-foreground">
        {items.length} câu. Chọn đáp án để xem giải thích. Câu hỏi do AI soạn, chưa được giáo viên rà soát.
      </p>
      <ol className="space-y-5">
        {items.map((q, qi) => {
          const chosen = picked[qi];
          return (
            <li key={qi} className="rounded-[var(--radius)] border border-border bg-card p-4">
              <p className="font-medium">
                {qi + 1}. {q.question_vi}
              </p>
              <ul className="mt-3 grid gap-2">
                {q.options.map((o, oi) => {
                  const isAnswer = oi === q.answer;
                  const isChosen = chosen === oi;
                  return (
                    <li key={oi}>
                      <button
                        type="button"
                        disabled={chosen !== null}
                        aria-pressed={isChosen}
                        onClick={() => setPicked((p) => p.map((v, i) => (i === qi ? oi : v)))}
                        className={cn(
                          "nc-touch flex w-full items-start gap-3 rounded-lg border px-3 py-2 text-left transition-colors disabled:cursor-default",
                          chosen === null && "border-border hover:bg-muted",
                          chosen !== null && isAnswer && "border-success bg-[color-mix(in_oklab,var(--success)_14%,var(--card))]",
                          chosen !== null && isChosen && !isAnswer && "border-danger bg-[color-mix(in_oklab,var(--danger)_12%,var(--card))]",
                          chosen !== null && !isChosen && !isAnswer && "border-border opacity-70",
                        )}
                      >
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-border text-xs font-semibold">
                          {String.fromCharCode(65 + oi)}
                        </span>
                        <span className="min-w-0">
                          <Ja text={o.ja} as="span" className="block" />
                          <span className="block text-sm text-muted-foreground">{o.vi}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {chosen !== null ? (
                <p className="mt-3 text-sm">
                  <strong className={chosen === q.answer ? "text-success" : "text-danger"}>
                    {chosen === q.answer ? "Đúng. " : "Chưa đúng. "}
                  </strong>
                  {q.explanation_vi}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
      {done ? (
        <div role="status" className="flex flex-wrap items-center gap-3 rounded-[var(--radius)] bg-muted p-4">
          <p className="font-semibold">Kết quả: {score}/{items.length} câu đúng</p>
          <Button variant="secondary" size="sm" onClick={() => setPicked(items.map(() => null))}>Làm lại</Button>
        </div>
      ) : null}
    </section>
  );
}
