/** Địa chỉ công khai của site (cho sitemap, robots, Open Graph). Đặt NEXT_PUBLIC_SITE_URL khi dùng tên miền riêng. */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}
