import type { MetadataRoute } from "next";
import { IS_LIVE, SITE_URL } from "@/lib/i18n";

export default function robots(): MetadataRoute.Robots {
  return IS_LIVE
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", SITE_URL).href }
    : { rules: { userAgent: "*", disallow: "/" } };
}
