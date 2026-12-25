import { expect, test } from "@playwright/test";

test("trang không tồn tại trả mã 404", async ({ page }) => {
  for (const path of ["/khong-co-trang-nay", "/conversation/khong-co", "/jlpt/N9", "/lessons/khong-co"]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(404);
    await expect(page.getByRole("heading", { name: "Không tìm thấy trang này" })).toBeVisible();
  }
});

test("sitemap và robots có đường dẫn chính, chặn khu quản trị", async ({ request }) => {
  const map = await (await request.get("/sitemap.xml")).text();
  expect(map).toContain("/jlpt/N1");
  expect(map).toContain("/conversation/c-self-intro");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /admin");
});

test("cài đặt giọng đọc được lưu lại", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Cài đặt giọng đọc" }).first().click();
  await page.getByLabel("Tốc độ").selectOption("0.8");
  await page.getByRole("button", { name: "Xong" }).click();
  const saved = await page.evaluate(() => localStorage.getItem("nc.voice.v1"));
  expect(saved).toContain("0.8");
});

test("header cho phép micro của chính trang để luyện nói chạy được", async ({ request }) => {
  const res = await request.get("/speaking");
  expect(res.headers()["permissions-policy"]).toContain("microphone=(self)");
});
