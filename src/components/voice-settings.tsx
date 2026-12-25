"use client";
import * as React from "react";
import { japaneseVoices, readVoicePrefs, saveVoicePrefs, VOICE_SPEEDS, type VoicePrefs } from "@/lib/speech/voice";
import { speakJapanese } from "@/components/content/speak-button";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Label, Select } from "@/components/ui/form";
import { Volume2 } from "@/components/icons";

/** Cài đặt giọng đọc tiếng Nhật (giọng, tốc độ) — áp dụng cho mọi nút nghe và bài nghe. */
export function VoiceSettings() {
  const [open, setOpen] = React.useState(false);
  const [voices, setVoices] = React.useState<SpeechSynthesisVoice[]>([]);
  const [prefs, setPrefs] = React.useState<VoicePrefs>({ uri: "", speed: 1 });
  const id = React.useId();
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;

  React.useEffect(() => {
    if (!open || !("speechSynthesis" in window)) return;
    setPrefs(readVoicePrefs());
    // getVoices() thường rỗng ở lần đầu và được nạp sau qua sự kiện voiceschanged.
    const load = () => setVoices(japaneseVoices(window.speechSynthesis.getVoices()));
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, [open]);

  function update(patch: Partial<VoicePrefs>) {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    saveVoicePrefs(next);
  }

  return (
    <>
      <button
        type="button"
        aria-label="Cài đặt giọng đọc"
        title="Giọng đọc"
        onClick={() => setOpen(true)}
        className="nc-touch grid h-9 w-9 place-items-center rounded-lg border border-border bg-card hover:bg-muted"
      >
        <Volume2 size={16} aria-hidden="true" />
      </button>
      {/* Chỉ dựng khi mở: nút này có ở cả thanh trên và menu điện thoại, tránh hai hộp ẩn trùng nội dung trong trang. */}
      {open ? (
        <Dialog open={open} onClose={() => setOpen(false)} title="Giọng đọc tiếng Nhật" description="Giọng tổng hợp có sẵn trên thiết bị của bạn." footer={<Button variant="secondary" onClick={() => setOpen(false)}>Xong</Button>}>
          {!supported ? (
            <p className="text-sm">Trình duyệt này không hỗ trợ đọc giọng nói.</p>
          ) : (
            <div className="space-y-3">
              <div>
                <Label htmlFor={`${id}-voice`}>Giọng</Label>
                <Select id={`${id}-voice`} value={prefs.uri} onChange={(e) => update({ uri: e.target.value })}>
                  <option value="">Tự chọn (khuyên dùng)</option>
                  {voices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
                </Select>
                {voices.length === 0 ? <p className="mt-1 text-xs text-warning">Thiết bị chưa có giọng tiếng Nhật; hãy cài thêm trong cài đặt ngôn ngữ của hệ điều hành.</p> : null}
              </div>
              <div>
                <Label htmlFor={`${id}-speed`}>Tốc độ</Label>
                <Select id={`${id}-speed`} value={prefs.speed} onChange={(e) => update({ speed: Number(e.target.value) })}>
                  {VOICE_SPEEDS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </Select>
              </div>
              <Button variant="outline" onClick={() => speakJapanese("こんにちは。どうぞよろしくお願いします。")}>Nghe thử</Button>
            </div>
          )}
        </Dialog>
      ) : null}
    </>
  );
}
