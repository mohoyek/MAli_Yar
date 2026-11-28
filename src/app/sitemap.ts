import type { MetadataRoute } from "next";

const SITE_URL = "https://amintaraz.ir";

// تمام ابزارها و بخش‌های عمومی سایت که باید index شوند
const ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap["number"] extends never ? never : "weekly" | "monthly" | "yearly"; lastModified?: string }[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  // ابزارها (به‌صورت حالت state-based در همان مسیر / باز می‌شوند، ولی برای سئو
  // بهتر است anchorها در همان صفحه‌ی اصلی index شوند — اینجا فقط صفحه‌ی اصلی را map می‌کنیم)
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
