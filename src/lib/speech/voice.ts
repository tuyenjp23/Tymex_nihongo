/**
 * Chọn giọng đọc tiếng Nhật và tốc độ đọc (lưu trong localStorage của người học).
 * Giọng có sẵn tùy thiết bị/trình duyệt, nên chỉ ưu tiên theo tên, không giả định giọng nào luôn có.
 */
export const VOICE_KEY = "nc.voice.v1";

export const VOICE_SPEEDS = [
  { value: 0.8, label: "Chậm" },
  { value: 1, label: "Bình thường" },
  { value: 1.2, label: "Nhanh" },
] as const;

export interface VoicePrefs {
  /** voiceURI đã chọn; "" = tự chọn giọng tốt nhất có sẵn */
  uri: string;
  speed: number;
}

export interface VoiceLike {
  name: string;
  lang: string;
  voiceURI: string;
}

/** Tên gợi ý giọng chất lượng cao hơn (Edge "Natural/Online", Chrome "Google", Apple Kyoko/O-ren). */
const PREFERRED = [/natural/i, /online/i, /google/i, /enhanced|premium/i, /kyoko|o-ren|otoya/i];

const rank = (v: VoiceLike) => {
  const i = PREFERRED.findIndex((re) => re.test(v.name));
  return i === -1 ? PREFERRED.length : i;
};

/** Giọng tiếng Nhật, giọng nên dùng đứng đầu. */
export function japaneseVoices<T extends VoiceLike>(voices: T[]): T[] {
  return voices.filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith("ja")).sort((a, b) => rank(a) - rank(b));
}

/** Giọng người học chọn; nếu thiết bị không còn giọng đó thì lấy giọng tốt nhất. */
export function pickVoice<T extends VoiceLike>(voices: T[], uri: string): T | null {
  const ja = japaneseVoices(voices);
  return ja.find((v) => v.voiceURI === uri) ?? ja[0] ?? null;
}

export function parseVoicePrefs(raw: string | null): VoicePrefs {
  let p: Partial<VoicePrefs> = {};
  try {
    p = JSON.parse(raw || "{}") ?? {};
  } catch {
    p = {};
  }
  return {
    uri: typeof p.uri === "string" ? p.uri : "",
    speed: VOICE_SPEEDS.some((s) => s.value === p.speed) ? (p.speed as number) : 1,
  };
}

export function readVoicePrefs(): VoicePrefs {
  try {
    return parseVoicePrefs(window.localStorage.getItem(VOICE_KEY));
  } catch {
    return parseVoicePrefs(null);
  }
}

export function saveVoicePrefs(p: VoicePrefs): void {
  try {
    window.localStorage.setItem(VOICE_KEY, JSON.stringify(p));
  } catch {
    /* chế độ riêng tư: bỏ qua */
  }
}
