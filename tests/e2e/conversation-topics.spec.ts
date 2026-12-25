import { expect, test } from "@playwright/test";

test("Công sở: lọc theo nhóm và làm quiz trong bài, đáp án hiện giải thích", async ({ page }) => {
  await page.goto("/conversation?group=basic");
  await expect(page.getByRole("link", { name: /Giới thiệu bản thân ngày đầu đi làm/ }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Cơ bản công sở/ })).toHaveAttribute("aria-current", "true");

  await page.goto("/conversation/c-self-intro");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Giới thiệu bản thân");
  await page.getByRole("tab", { name: "Kiểm tra" }).click();
  await page.getByRole("button", { name: /はじめまして。○○と申します。/ }).click();
  await expect(page.getByText("Đúng.").first()).toBeVisible();
});
