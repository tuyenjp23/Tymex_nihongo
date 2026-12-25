import { expect, test } from "@playwright/test";
import { readProgress } from "./helpers";

test("trung tâm JLPT: tab theo kỹ năng và lập kế hoạch học", async ({ page }) => {
  await page.goto("/jlpt");
  await page.getByRole("tab", { name: "Đề thi thử" }).click();
  await expect(page.getByRole("link", { name: "Thi thử N1" })).toBeVisible();

  const date = new Date(Date.now() + 40 * 86400000).toISOString().slice(0, 10);
  await page.getByLabel("Cấp thi").selectOption("N5");
  await page.getByLabel("Ngày thi").fill(date);
  await page.getByRole("button", { name: "Lập kế hoạch" }).click();
  await expect(page.getByRole("heading", { name: "Hôm nay cần học" })).toBeVisible();
  await expect(page.getByText(/Từ vựng: \d+ mục/)).toBeVisible();
  expect((await readProgress(page)).plan.level).toBe("N5");
});

test("thi thử: đánh dấu, quay lại đổi đáp án, hỏi lại trước khi nộp, thống kê cập nhật", async ({ page }) => {
  await page.goto("/quiz?level=N4&kind=mock");
  await page.getByLabel("Số câu").selectOption("5");
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  const options = page.getByRole("list", { name: "Phương án trả lời" }).getByRole("button");
  await page.getByRole("button", { name: "Đánh dấu xem lại" }).click();
  await options.first().click();
  await page.getByRole("button", { name: "Câu tiếp" }).click();
  await page.getByRole("button", { name: "Câu trước" }).click();
  await options.nth(1).click();
  await expect(options.nth(1)).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "Câu 5, chưa trả lời" }).click();
  await page.getByRole("button", { name: "Bỏ trống & nộp bài" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("4 câu chưa trả lời, 1 câu đang đánh dấu");
  await dialog.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByText("★ Bạn đã đánh dấu câu này")).toBeVisible();

  await page.goto("/jlpt");
  await expect(page.getByText("Tỉ lệ đúng 8 tuần gần đây")).toBeVisible();
});
