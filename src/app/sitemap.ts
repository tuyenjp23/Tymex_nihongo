import type { MetadataRoute } from "next";
import { getVisible } from "@/lib/content";
import { isModuleEnabled } from "@/lib/settings";
import { LEVELS } from "@/lib/types";
import { siteUrl } from "@/lib/site-url";

export const revalidate = 3600;

/** Các trang chính + bài hội thoại, bài học, ngữ pháp. Từ vựng/Kanji có thể tới hàng chục nghìn mục nên chỉ liệt kê trang danh sách. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const paths = ["/", "/kana", "/sources"];
  const on = async (id: string) => isModuleEnabled(id);
  if (await on("vocabulary")) paths.push("/vocabulary");
  if (await on("kanji")) paths.push("/kanji");
  if (await on("grammar")) paths.push("/grammar", ...(await getVisible("grammar")).map((g) => `/grammar/${g.id}`));
  if (await on("conversation")) paths.push("/conversation", "/speaking", ...(await getVisible("conversations")).map((c) => `/conversation/${c.id}`));
  if (await on("jlpt")) paths.push("/jlpt", ...LEVELS.map((l) => `/jlpt/${l}`));
  paths.push(...(await getVisible("lessons")).map((l) => `/lessons/${l.id}`));
  return paths.map((p) => ({ url: `${base}${p}` }));
}
