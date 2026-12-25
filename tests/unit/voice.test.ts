import { describe, expect, it } from "vitest";
import { japaneseVoices, parseVoicePrefs, pickVoice } from "@/lib/speech/voice";

const v = (name: string, lang: string) => ({ name, lang, voiceURI: name });
const voices = [v("Microsoft David", "en-US"), v("Basic JP", "ja-JP"), v("Google 日本語", "ja_JP"), v("Microsoft Nanami Online (Natural)", "ja-JP")];

describe("chọn giọng đọc", () => {
  it("chỉ lấy giọng tiếng Nhật, giọng tốt đứng đầu", () => {
    expect(japaneseVoices(voices).map((x) => x.name)).toEqual(["Microsoft Nanami Online (Natural)", "Google 日本語", "Basic JP"]);
  });

  it("dùng giọng đã chọn; giọng không còn thì lấy giọng tốt nhất; không có giọng Nhật thì null", () => {
    expect(pickVoice(voices, "Basic JP")?.name).toBe("Basic JP");
    expect(pickVoice(voices, "không còn")?.name).toContain("Natural");
    expect(pickVoice([v("David", "en-US")], "")).toBeNull();
  });

  it("dữ liệu lưu hỏng hoặc tốc độ lạ → mặc định", () => {
    expect(parseVoicePrefs("{bad")).toEqual({ uri: "", speed: 1 });
    expect(parseVoicePrefs('{"uri":"x","speed":9}')).toEqual({ uri: "x", speed: 1 });
    expect(parseVoicePrefs('{"speed":0.8}').speed).toBe(0.8);
  });
});
