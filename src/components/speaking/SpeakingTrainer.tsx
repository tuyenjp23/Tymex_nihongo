"use client";
import * as React from "react";
import { Ja } from "@/components/ja";
import { speakJapanese } from "@/components/content/speak-button";
import { Button } from "@/components/ui/button";
import { Switch as Toggle } from "@/components/ui/switch";
import { Icon } from "@/components/icons";
import { useSpeechRecognition } from "@/lib/speech/useSpeechRecognition";
import { feedbackFor, scoreLine, type Mark } from "@/lib/speech/score";
import { progressStore, useProgress } from "@/lib/progress/store";
import { recordSpeaking } from "@/lib/progress/model";
import { cn } from "@/lib/utils";

export interface SpeakingLine {
  speaker: string;
  ja: string;
  vi: string;
}

/**
 * Luyện nói một bộ câu: nghe mẫu → nói theo (micro) → chấm theo chữ và cách đọc → lưu điểm cao nhất.
 * Điểm chỉ phản ánh độ giống chữ, KHÔNG đánh giá ngữ điệu. Giọng mẫu là giọng tổng hợp của trình duyệt.
 */
export function SpeakingTrainer({ setId, lines }: { setId: string; lines: SpeakingLine[] }) {
  const [i, setI] = React.useState(0);
  const [hidden, setHidden] = React.useState(false);
  const [shadowing, setShadowing] = React.useState(true);
  const [result, setResult] = React.useState<{ score: number; marks: Mark[] } | null>(null);
  const [selfOk, setSelfOk] = React.useState(false);
  const speech = useSpeechRecognition();
  const progress = useProgress();
  const line = lines[i];
  const key = `${setId}:${i}`;
  const best = progress?.speaking[key]?.best;

  // Mỗi lần nói xong (có kết quả chốt) thì chấm và lưu điểm.
  React.useEffect(() => {
    if (!speech.final || !line) return;
    const r = scoreLine(line.ja, speech.final);
    setResult(r);
    progressStore.update((p) => recordSpeaking(p, key, r.score));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chỉ chấm khi có kết quả chốt mới
  }, [speech.final]);

  const go = (next: number) => {
    setI(next);
    setResult(null);
    setSelfOk(false);
    if (shadowing && lines[next]) speakJapanese(lines[next].ja, 0.9);
  };

  const hasLine = lines.length > 0 && !!line;

  return (
    <section aria-label="Luyện nói" className="space-y-5">
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm">
          <Toggle checked={hidden} onChange={setHidden} label="Ẩn câu" />
          Ẩn câu (tự nhớ)
        </label>
        <label className="flex items-center gap-2 text-sm">
          <Toggle checked={shadowing} onChange={setShadowing} label="Chế độ shadowing" />
          Shadowing: tự đọc mẫu khi chuyển câu
        </label>
      </div>

      {hasLine ? (
        <div className="rounded-[var(--radius)] border border-border bg-card p-5" aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            {line.speaker} · câu {i + 1}/{lines.length}
          </p>
          <div className="mt-2 min-h-[4.5rem]">
            {hidden && !result ? (
              <p className="text-sm text-muted-foreground">Đã ẩn câu. Hãy tự nói, rồi bấm micro để kiểm tra.</p>
            ) : (
              <Ja text={line.ja} romaji as="p" className="text-xl leading-relaxed" />
            )}
            <p className="mt-2 text-sm text-muted-foreground">{line.vi}</p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button variant="primary" size="sm" onClick={() => speakJapanese(line.ja, 0.9)}>Nghe mẫu</Button>
            <Button variant="secondary" size="sm" onClick={() => speakJapanese(line.ja, 0.6)}>Nghe chậm</Button>
            <Button variant="secondary" size="sm" onClick={() => go(Math.max(0, i - 1))} disabled={i === 0}>Câu trước</Button>
            <Button variant="secondary" size="sm" onClick={() => go(Math.min(lines.length - 1, i + 1))} disabled={i === lines.length - 1}>Câu sau</Button>
          </div>

          <div className="mt-5 flex flex-col items-start gap-3">
            {speech.supported ? (
              <button
                type="button"
                onClick={() => (speech.listening ? speech.stop() : speech.start())}
                aria-pressed={speech.listening}
                aria-label={speech.listening ? "Dừng ghi âm" : "Bắt đầu nói"}
                className={cn(
                  "nc-touch grid h-[76px] w-[76px] place-items-center rounded-full text-white shadow-[var(--shadow-md)] transition-transform",
                  "bg-[linear-gradient(135deg,var(--primary),var(--accent))]",
                  speech.listening && "motion-safe:animate-pulse",
                )}
              >
                <Icon name="mic" size={30} />
              </button>
            ) : (
              <div className="space-y-2">
                <p role="status" className="text-sm text-muted-foreground">
                  Trình duyệt này không hỗ trợ nhận giọng nói (hãy dùng Chrome hoặc Edge). Bạn vẫn có thể nghe mẫu và tự đánh giá.
                </p>
                <Button variant="outline" size="sm" onClick={() => setSelfOk(true)}>Tôi đã nói được</Button>
                {selfOk ? <p role="status" className="text-sm">Đã ghi nhận tự đánh giá. Điểm tự đánh giá không được lưu.</p> : null}
              </div>
            )}
            {speech.listening ? <p role="status" className="text-sm text-muted-foreground">Đang nghe… hãy nói câu trên.</p> : null}
            {speech.transcript && !result ? <p className="text-sm">Máy nghe: <span lang="ja">{speech.transcript}</span></p> : null}
            {speech.error ? <p role="alert" className="text-sm text-danger">{speech.error}</p> : null}
          </div>

          {result ? (
            <div className="mt-5 space-y-2 border-t border-border pt-4" role="status">
              <p className="font-semibold">
                {result.score}/100 · {feedbackFor(result.score)}
                {best !== undefined ? <span className="ml-2 text-sm font-normal text-muted-foreground">(cao nhất: {Math.max(best, result.score)})</span> : null}
              </p>
              <p lang="ja" className="text-lg leading-loose">
                {result.marks.map((m, n) => (
                  <span key={n} className={cn(m.ok === true && "text-success", m.ok === false && "text-danger underline")}>{m.ch}</span>
                ))}
              </p>
              <p className="text-sm text-muted-foreground">Máy nghe được: <span lang="ja">{speech.final}</span></p>
              <p className="text-xs text-muted-foreground">
                Điểm chỉ đo độ giống chữ và cách đọc, không đánh giá ngữ điệu hay phát âm.
              </p>
            </div>
          ) : null}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Bộ câu này chưa có câu nào.</p>
      )}

      <p className="text-xs text-muted-foreground">
        Nhận giọng nói cần Chrome hoặc Edge, và trang phải chạy trên HTTPS hoặc localhost. Trình duyệt có thể gửi âm thanh tới máy chủ của nó để nhận dạng.
        Giọng mẫu là giọng tổng hợp của trình duyệt. Nội dung câu do AI soạn, chưa được người bản ngữ rà soát.
      </p>
    </section>
  );
}
