import type { Metadata, Viewport } from "next";
import { Noto_Sans, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { getContentSettings, getTheme } from "@/lib/settings";
import { themeToCss } from "@/lib/theme";
import { displayInitScript } from "@/lib/display";
import { siteUrl } from "@/lib/site-url";
import { ToastProvider } from "@/components/ui/toast";
import { ServiceWorkerRegister } from "@/components/sw-register";

// Theme và menu có thể đổi trong /admin, NHƯNG admin actions đã gọi revalidatePath("/", "layout")
// mỗi khi lưu → dùng ISR (revalidate đặt ở (site)/layout.tsx) thay cho force-dynamic:
// trang học viên được cache ở CDN, còn thay đổi từ admin vẫn làm mới cache ngay khi lưu.
// Khu /admin và /account tự khai force-dynamic ở segment của chúng để luôn động.

// Font được tải lúc build và tự lưu cùng ứng dụng (không gọi CDN lúc chạy). Noto Sans có dấu tiếng Việt; Noto Sans JP cho Kanji/Kana.
const notoVi = Noto_Sans({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "700"], variable: "--font-noto-vi", display: "swap" });
const notoJp = Noto_Sans_JP({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-noto-jp", display: "swap", preload: false });

export async function generateMetadata(): Promise<Metadata> {
  const theme = await getTheme();
  return {
    title: { default: `${theme.appName} — ${theme.appNameJa || "học tiếng Nhật"}`, template: `%s · ${theme.appName}` },
    description: theme.tagline,
    metadataBase: new URL(siteUrl()),
    openGraph: { type: "website", locale: "vi_VN", siteName: theme.appName, title: theme.appName, description: theme.tagline, images: ["/icons/icon-512.png"] },
    applicationName: theme.appName,
    manifest: "/manifest.webmanifest",
    icons: { icon: theme.faviconUrl ?? "/icons/icon.svg", apple: "/icons/icon-192.png" },
    appleWebApp: { capable: true, title: theme.appName, statusBarStyle: "default" },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdf3ea" },
    { media: "(prefers-color-scheme: dark)", color: "#161126" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [theme, content] = await Promise.all([getTheme(), getContentSettings()]);
  return (
    <html lang="vi" suppressHydrationWarning className={`${notoVi.variable} ${notoJp.variable}`}>
      <head>
        {/* CSS này do themeToCss sinh ra từ cài đặt đã qua Zod (chỉ màu hex/số/enum) — không chứa dữ liệu tự do. */}
        <style id="nc-theme" dangerouslySetInnerHTML={{ __html: themeToCss(theme) }} />
        <script dangerouslySetInnerHTML={{ __html: displayInitScript(content.defaultFurigana) }} />
        {/* Bắt sự kiện cài đặt sớm: Chrome có thể phát beforeinstallprompt trước khi React gắn xong. Script nhỏ, không có dữ liệu người dùng. */}
        <script dangerouslySetInnerHTML={{ __html: "window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__ncInstallPrompt=e;});" }} />
      </head>
      <body>
        <ToastProvider>{children}</ToastProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
