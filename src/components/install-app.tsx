"use client";
import * as React from "react";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Sự kiện cài đặt của Chrome/Edge/Android (không có trong lib DOM chuẩn). */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/** Đã chạy như app đã cài (màn hình chính / cửa sổ riêng) thì không cần hiện nút nữa. */
function isInstalled(): boolean {
  if (typeof window === "undefined") return false;
  const standalone = window.matchMedia?.("(display-mode: standalone)").matches;
  const iosStandalone = (navigator as unknown as { standalone?: boolean }).standalone === true;
  return Boolean(standalone || iosStandalone);
}

function isIOS(): boolean {
  if (typeof navigator === "undefined") return false;
  return /iPhone|iPad|iPod/.test(navigator.userAgent) && !/CriOS|FxiOS/.test(navigator.userAgent);
}

/**
 * Nút "Thêm vào màn hình chính" (ghim ra màn hình điện thoại hoặc laptop).
 * - Chrome/Edge/Android/laptop: dùng hộp cài đặt gốc của trình duyệt.
 * - iPhone/iPad (Safari) và các trình duyệt khác: không có hộp cài đặt, nên mở hướng dẫn từng bước.
 * Nút ẩn khi app đã được cài. Mọi nội dung là chữ tiếng Việt, không phụ thuộc hình ảnh.
 */
export function InstallApp({ variant = "default", onDone }: { variant?: "default" | "onInk"; onDone?: () => void }) {
  const [deferred, setDeferred] = React.useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = React.useState(false);
  const [help, setHelp] = React.useState(false);
  const [ios, setIos] = React.useState(false);

  React.useEffect(() => {
    setInstalled(isInstalled());
    setIos(isIOS());
    // Sự kiện có thể đã phát trước khi component mount (script trong layout đã giữ lại).
    const early = (window as unknown as { __ncInstallPrompt?: BeforeInstallPromptEvent }).__ncInstallPrompt;
    if (early) setDeferred(early);
    const onPrompt = (e: Event) => {
      e.preventDefault(); // giữ lại sự kiện để bấm nút mới hiện hộp cài đặt
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed) return null;

  const onClick = async () => {
    onDone?.();
    if (deferred) {
      await deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
      setDeferred(null);
      return;
    }
    setHelp(true);
  };

  return (
    <>
      <Button
        type="button"
        variant={variant === "onInk" ? "ghost" : "outline"}
        size="md"
        onClick={onClick}
        className={cn("h-auto min-h-11 w-full justify-start whitespace-normal text-left", variant === "onInk" && "justify-center border border-white/25 text-ink-foreground hover:bg-white/10")}
      >
        Thêm vào màn hình chính
      </Button>
      <Dialog
        open={help}
        onClose={() => setHelp(false)}
        title="Thêm vào màn hình chính"
        description="Ghim Nihongo Compass như một ứng dụng để mở nhanh, không cần gõ địa chỉ."
        footer={<Button variant="secondary" onClick={() => setHelp(false)}>Đã hiểu</Button>}
      >
        {ios ? (
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
            <li>Mở trang này bằng <strong>Safari</strong> (trình duyệt Chrome trên iPhone không thêm được).</li>
            <li>Bấm nút <strong>Chia sẻ</strong> (ô vuông có mũi tên hướng lên) ở thanh dưới.</li>
            <li>Chọn <strong>Thêm vào Màn hình chính</strong>, rồi bấm <strong>Thêm</strong>.</li>
          </ol>
        ) : (
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
            <li>Trên <strong>Chrome</strong> hoặc <strong>Edge</strong> (máy tính): bấm biểu tượng <strong>Cài đặt</strong> ở cuối thanh địa chỉ, rồi chọn <strong>Cài đặt</strong>.</li>
            <li>Trên <strong>Chrome</strong> (Android): mở menu ⋮ và chọn <strong>Thêm vào màn hình chính</strong> hoặc <strong>Cài đặt ứng dụng</strong>.</li>
            <li>Trình duyệt khác có thể không hỗ trợ; khi đó bạn vẫn dùng app bình thường trên trình duyệt.</li>
          </ol>
        )}
      </Dialog>
    </>
  );
}
