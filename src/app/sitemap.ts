import type { MetadataRoute } from "next";
import { PAGES } from "@/content/pages";
import { href, LANGS, SITE_URL } from "@/lib/i18n";

const abs = (path: string) => new URL(path, SITE_URL).href;

/** Every page in both languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((p) =>
    LANGS.map((lang) => ({
      url: abs(href(lang, p.slug)),
      alternates: {
        languages: { hi: abs(href("hi", p.slug)), en: abs(href("en", p.slug)) },
      },
    })),
  );
}
