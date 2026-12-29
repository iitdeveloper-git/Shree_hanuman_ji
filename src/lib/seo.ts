import type { Metadata } from "next";
import { PAGES } from "../content/pages";
import type { Site } from "../content/site";
import { ui } from "../content/ui";
import { href, isLang, SITE_URL, type Lang } from "./i18n";

/** schema.org HinduTemple. Only confirmed facts are included. */
export function templeJsonLd(site: Site, lang: Lang): string {
  const data = {
    "@context": "https://schema.org",
    "@type": "HinduTemple",
    name: site.name[lang],
    alternateName: site.name[lang === "hi" ? "en" : "hi"],
    url: new URL(href(lang), SITE_URL).href,
    telephone: site.phones ?? undefined,
    email: site.email ?? undefined,
    address: site.address?.[lang],
    hasMap: site.mapsUrl ?? undefined,
    sameAs: site.social.flatMap((s) => s.url ?? []),
    image: site.murtiPhoto ? new URL(site.murtiPhoto.src, SITE_URL).href : undefined,
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Title, description and language links for an inner page. */
export function pageMetadata(slug: string, lang: string, description: Record<Lang, string>): Metadata {
  const page = PAGES.find((p) => p.slug === slug);
  if (!page || !isLang(lang)) return {};
  const title = `${page.label[lang]} | ${ui[lang].brand}`;
  return {
    title,
    description: description[lang],
    alternates: { canonical: href(lang, slug), languages: { hi: href("hi", slug), en: href("en", slug), "x-default": href("hi", slug) } },
    openGraph: { title, description: description[lang], url: href(lang, slug), locale: lang === "hi" ? "hi_IN" : "en_IN", type: "website" },
  };
}
