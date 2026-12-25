"use client";
import * as React from "react";
import { Ja } from "@/components/ja";
import { speakJapanese } from "@/components/content/speak-button";
import { Button } from "@/components/ui/button";
import { Switch as Toggle } from "@/components/ui/switch";

/**
 * Chế độ "nghe và lặp lại" (shadowing): đọc từng câu, người học nói theo.
 * Giọng là giọng tổng hợp của trình duyệt (không phải giọng người thật). Khi bật "Ẩn chữ Nhật",
 * người học tự nói trước rồi mới xem câu gốc, để kiểm tra trí nhớ.
 */
export function Shadowing({ lines }: { lines: { speaker: string; ja: string; vi: string }[] }) {
  const [i, setI] = React.useState(0);
  const [hideJa, setHideJa] = React.useState(false);
  const [showVi, setShowVi] = React.useState(true);
  const [noVoice, setNoVoice] = React.useState(false);
  const line = lines[i];
  const last = lines.length - 1;

  const play = () => {
    // Thiết bị không có giọng đọc: nói rõ thay vì im lặng.
    setNoVoice(!speakJapanese(line.ja, 0.85));
  };

  return (
    <section aria-label="Nghe và lặp lại" className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Bấm <strong>Nghe</strong>, rồi nói theo. Giọng đọc là giọng tổng hợp của trình duyệt, không phải giọng người thật.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm">
          <Toggle checked={hideJa} onChange={setHideJa} label="Ẩn chữ Nhật" />
          Ẩn chữ Nhật (tự nói trước)
        </label>
        <label className="flex items-center gap-2 text-sm">
          <Toggle checked={showVi} onChange={setShowVi} label="Hiện nghĩa tiếng Việt" />
          Hiện nghĩa tiếng Việt
        </label>
      </div>
      <div className="rounded-[var(--radius)] border border-border bg-card p-5" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          {line.speaker} · câu {i + 1}/{lines.length}
        </p>
        <div className="mt-2 min-h-[4.5rem]">
          {hideJa ? (
            <p className="text-sm text-muted-foreground">(Đã ẩn — hãy tự nói câu này, rồi bấm “Hiện”)</p>
          ) : (
            <Ja text={line.ja} romaji as="p" className="text-xl leading-relaxed" />
          )}
          {showVi ? <p className="mt-2 text-sm text-muted-foreground">{line.vi}</p> : null}
        </div>
        {noVoice ? <p role="status" className="mt-3 text-sm text-danger">Thiết bị này không hỗ trợ đọc tiếng Nhật. Hãy tự đọc theo chữ hiển thị.</p> : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="primary" size="sm" onClick={play}>Nghe</Button>
          <Button variant="secondary" size="sm" onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0}>Câu trước</Button>
          <Button variant="secondary" size="sm" onClick={() => setI((n) => Math.min(last, n + 1))} disabled={i === last}>Câu sau</Button>
          {hideJa ? <Button variant="ghost" size="sm" onClick={() => setHideJa(false)}>Hiện</Button> : null}
        </div>
      </div>
    </section>
  );
}
