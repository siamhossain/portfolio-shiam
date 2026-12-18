import type { MetadataRoute } from "next";
import { navItems } from "@/dashboard/nav";
import { siteUrl } from "@/lib/site";

// Required for the static export (output: "export").
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return navItems.map((item) => ({
    url: new URL(item.href, siteUrl).toString(),
    priority: item.href === "/" ? 1 : 0.7,
  }));
}
