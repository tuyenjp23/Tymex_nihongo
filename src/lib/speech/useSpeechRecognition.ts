"use client";
import * as React from "react";

/**
 * Hook nhận giọng nói (Web Speech API, ja-JP). Bọc SpeechRecognition || webkitSpeechRecognition
 * để giao diện không phụ thuộc trình duyệt cụ thể và dễ mock khi test.
 * Chrome/Edge hỗ trợ; Firefox và Safari cũ thì `supported` = false.
 * Lưu ý: trình duyệt có thể gửi âm thanh tới máy chủ của nó để nhận dạng.
 */

export type SpeechErrorCode = "not-allowed" | "no-speech" | "audio-capture" | "network" | "other";

/** Thông báo tiếng Việt cho từng lỗi (không để lỗi kỹ thuật lộ ra người học). */
export const SPEECH_ERROR_TEXT: Record<SpeechErrorCode, string> = {
  "not-allowed": "Trình duyệt chưa được cấp quyền dùng micro. Hãy cho phép micro trong cài đặt trang.",
  "no-speech": "Không nghe thấy tiếng nói. Hãy thử lại và nói gần micro hơn.",
  "audio-capture": "Không tìm thấy micro. Hãy kiểm tra thiết bị ghi âm.",
  network: "Lỗi mạng khi nhận dạng giọng nói. Hãy kiểm tra kết nối rồi thử lại.",
  other: "Có lỗi khi nhận dạng giọng nói. Hãy thử lại.",
};

export function mapSpeechError(code: string): SpeechErrorCode {
  if (code === "not-allowed" || code === "service-not-allowed") return "not-allowed";
  if (code === "no-speech") return "no-speech";
  if (code === "audio-capture") return "audio-capture";
  if (code === "network") return "network";
  return "other";
}

/** Tối thiểu những gì hook dùng từ SpeechRecognition (để kiểu an toàn không cần lib DOM đầy đủ). */
interface RecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((e: { resultIndex: number; results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}
type RecognitionCtor = new () => RecognitionLike;

export function getRecognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export interface SpeechRecognitionState {
  supported: boolean;
  listening: boolean;
  /** Chữ đang nghe (kết quả tạm thời + chốt) */
  transcript: string;
  /** Kết quả đã chốt của lần nói gần nhất */
  final: string;
  error: string | null;
  start: () => void;
  stop: () => void;
}

export function useSpeechRecognition(): SpeechRecognitionState {
  const [supported, setSupported] = React.useState(false);
  const [listening, setListening] = React.useState(false);
  const [transcript, setTranscript] = React.useState("");
  const [final, setFinal] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const recRef = React.useRef<RecognitionLike | null>(null);

  React.useEffect(() => {
    setSupported(getRecognitionCtor() !== null);
    return () => recRef.current?.stop();
  }, []);

  const start = React.useCallback(() => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) return;
    setError(null);
    setTranscript("");
    setFinal("");
    const rec = new Ctor();
    rec.lang = "ja-JP";
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      let interim = "";
      let done = "";
      for (let i = 0; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) done += r[0].transcript;
        else interim += r[0].transcript;
      }
      setTranscript(done + interim);
      if (done) setFinal(done);
    };
    rec.onerror = (e) => setError(SPEECH_ERROR_TEXT[mapSpeechError(e.error)]);
    rec.onend = () => {
      setListening(false);
      if (recRef.current === rec) recRef.current = null;
    };
    recRef.current = rec;
    setListening(true);
    rec.start();
  }, []);

  const stop = React.useCallback(() => {
    recRef.current?.stop();
    setListening(false);
  }, []);

  return { supported, listening, transcript, final, error, start, stop };
}
