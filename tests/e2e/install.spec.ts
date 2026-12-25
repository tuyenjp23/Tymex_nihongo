import { expect, test, type Page } from "@playwright/test";

// Nút "Thêm vào màn hình chính": trình duyệt test không phát sự kiện beforeinstallprompt, nên giả lập nó.
const INSTALL = { name: "Thêm vào màn hình chính", exact: true } as const;

/** Trên điện thoại nút nằm trong menu "Thêm"; trên máy tính nằm ở thanh bên. Không điều hướng lại trang. */
async function openInstallButton(page: Page, project: string) {
  if (project === "mobile") await page.getByRole("button", { name: "Thêm" }).click();
  return page.getByRole("button", INSTALL);
}

test("cài app: có hộp cài đặt của trình duyệt thì bấm sẽ gọi prompt", async ({ page }, testInfo) => {
  await page.goto("/");
  // Đợi trang tải xong như người dùng thật; sự kiện đến sớm vẫn được script trong layout giữ lại.
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    const e = new Event("beforeinstallprompt", { cancelable: true }) as Event & { prompt?: () => Promise<void>; userChoice?: Promise<unknown> };
    e.prompt = () => {
      (window as unknown as { __prompted?: boolean }).__prompted = true;
      return Promise.resolve();
    };
    e.userChoice = Promise.resolve({ outcome: "accepted" });
    window.dispatchEvent(e);
  });
  const install = await openInstallButton(page, testInfo.project.name);
  await expect(install).toBeVisible();
  await install.click();
  await expect.poll(() => page.evaluate(() => (window as unknown as { __prompted?: boolean }).__prompted)).toBe(true);
});

test("cài app: không có hộp cài đặt (iPhone, Firefox…) thì hiện hướng dẫn từng bước", async ({ page }, testInfo) => {
  await page.goto("/");
  const install = await openInstallButton(page, testInfo.project.name);
  await expect(install).toBeVisible();
  await install.click();
  const dialog = page.getByRole("dialog", { name: "Thêm vào màn hình chính" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("listitem").first()).toBeVisible();
  // Nội dung hướng dẫn không được tràn khung (điện thoại không mất chữ).
  const overflow = await dialog.evaluate((el) => el.scrollWidth - el.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
