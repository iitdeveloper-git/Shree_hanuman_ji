export const LANGS = ["hi", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const isLang = (value: string): value is Lang =>
  (LANGS as readonly string[]).includes(value);

/** Public URL for a page. `slug` is "" for the homepage. */
export function href(lang: Lang, slug = ""): string {
  if (lang === "hi") return `/${slug}`;
  return slug && !slug.startsWith("#") ? `/en/${slug}` : `/en${slug}`;
}

export const SITE_URL = process.env.SITE_URL ?? "http://localhost:3000";

/** Search engines stay blocked until the trust approves the site. */
export const IS_LIVE = process.env.SITE_LIVE === "1";
