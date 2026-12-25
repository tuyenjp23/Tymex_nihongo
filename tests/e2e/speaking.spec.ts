import { expect, test } from "@playwright/test";

// Giả lập micro: trình duyệt test không có nhận dạng giọng nói thật.
// Khi start(), trả về một kết quả chốt đã định sẵn (cách đọc của câu đầu, nên điểm theo cách đọc = 100).
test("luyện nói: nói theo câu mẫu, máy chấm và hiện điểm", async ({ page }) => {
  await page.addInitScript(() => {
    class FakeRecognition {
      lang = "";
      interimResults = false;
      continuous = false;
      maxAlternatives = 1;
      onresult: ((e: unknown) => void) | null = null;
      onerror: ((e: unknown) => void) | null = null;
      onend: (() => void) | null = null;
      start() {
        setTimeout(() => {
          this.onresult?.({
            resultIndex: 0,
            results: [{ 0: { transcript: "はじめまして。きょうからえいぎょうぶではたらくことになりました。ぐえんみんともうします。" }, isFinal: true }],
          });
          this.onend?.();
        }, 50);
      }
      stop() {
        this.onend?.();
      }
    }
    (window as unknown as { SpeechRecognition: unknown }).SpeechRecognition = FakeRecognition;
  });

  await page.goto("/speaking?c=c-self-intro");
  await expect(page.getByRole("heading", { level: 2, name: "Giới thiệu bản thân ngày đầu đi làm" })).toBeVisible();
  await page.getByRole("button", { name: "Bắt đầu nói" }).click();
  await expect(page.getByText("100/100")).toBeVisible();
  await expect(page.getByText("Tuyệt vời")).toBeVisible();
});
