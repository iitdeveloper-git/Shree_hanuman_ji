import type { ReactNode } from "react";
import { PAGES } from "../content/pages";
import { chant } from "../content/sound";
import type { Site } from "../content/site";
import { ui } from "../content/ui";
import { href, type Lang } from "../lib/i18n";
import { DhalMark } from "./Dhal";
import { SoundToggle } from "./SoundToggle";
import { Icon, type IconName } from "./Icon";

export const telLink = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;

/** Where the quick actions go. Until a fact is supplied they lead to the
 *  "How to reach" section, which says plainly that it is missing. */
export function actionLinks(site: Site, lang: Lang) {
  const visit = href(lang, "#visit");
  return {
    call: site.phones ? telLink(site.phones[0]) : visit,
    directions: site.mapsUrl ?? visit,
    whatsapp: site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` : visit,
  };
}

/** Header, footer and sticky mobile bar around every page. */
export function Shell({
  lang,
  slug,
  site,
  children,
}: {
  lang: Lang;
  slug: string;
  site: Site;
  children: ReactNode;
}) {
  const t = ui[lang];
  const other: Lang = lang === "hi" ? "en" : "hi";
  const links = actionLinks(site, lang);
  const bar: { name: IconName; label: string }[] = [
    { name: "call", label: t.call },
    { name: "directions", label: t.directions },
    { name: "whatsapp", label: t.whatsapp },
  ];
  const contact: { name: IconName; value: string | null | undefined; url: string }[] = [
    { name: "directions", value: site.address?.[lang], url: links.directions },
    ...(site.phones ?? [null]).map((phone) => ({
      name: "call" as const,
      value: phone,
      url: phone ? telLink(phone) : links.call,
    })),
    { name: "whatsapp", value: site.whatsapp, url: links.whatsapp },
  ];

  return (
    <>
      <a
        href="#main"
        className="btn absolute left-4 top-2 z-50 -translate-y-24 bg-gold text-brown focus:translate-y-0"
      >
        {t.skip}
      </a>

      {site.isSample && (
        <aside className="bg-sand px-5 py-1 text-center text-sm font-bold leading-snug text-brown sm:text-lg">{t.sample}</aside>
      )}

      <header className="sticky top-0 z-40 border-b border-gold/40 bg-brown text-cream">
        <div className="wrap flex min-h-16 items-center py-1.5 sm:gap-2 xl:gap-3">
          <a href={href(lang)} className="flex min-h-12 min-w-0 items-center gap-2 sm:gap-3">
            <DhalMark className="size-10 max-[22.99rem]:hidden sm:size-12" />
            <span className="max-w-48 text-balance font-display text-[0.9375rem] leading-snug text-gold sm:max-w-none sm:text-lg">
              {site.name[lang]}
            </span>
          </a>
          <nav aria-label={t.mainNav} className="ms-auto hidden xl:block">
            <ul className="flex">
              {PAGES.filter((p) => p.inHeader).map((p) => (
                <li key={p.slug}>
                  <a
                    href={href(lang, p.slug)}
                    aria-current={p.slug === slug ? "page" : undefined}
                    className="flex min-h-12 items-center whitespace-nowrap px-2 underline-offset-8 hover:underline aria-[current]:font-bold"
                  >
                    {p.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={href(other, slug)}
            hrefLang={other}
            lang={other}
            className="ms-auto flex min-h-12 min-w-12 items-center justify-center px-2 font-bold text-cream underline underline-offset-4 xl:ms-0"
          >
            {other === "en" ? "English" : "हिंदी"}
          </a>
          <button
            type="button"
            popoverTarget="menu"
            aria-label={t.menu}
            className="grid size-12 shrink-0 cursor-pointer place-items-center text-gold xl:hidden"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-8" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <SoundToggle on={t.soundOn} off={t.soundOff} chant={chant} />
        </div>
      </header>

      <nav id="menu" popover="auto" aria-label={t.mainNav} className="menu bg-cream text-brown">
        <div className="flex justify-end p-3">
          <button
            type="button"
            popoverTarget="menu"
            popoverTargetAction="hide"
            className="btn cursor-pointer bg-sindoor text-cream"
          >
            {t.closeMenu}
          </button>
        </div>
        <ul className="px-6 pb-10">
          {PAGES.map((p) => (
            <li key={p.slug} className="border-b border-brown/20">
              <a
                href={href(lang, p.slug)}
                aria-current={p.slug === slug ? "page" : undefined}
                className="flex min-h-13 items-center text-xl aria-[current]:font-bold aria-[current]:text-sindoor"
              >
                {p.label[lang]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>

      <footer className="relative isolate bg-brown pb-24 text-cream lg:pb-6">
        <div className="studs" />
        <div className="absolute left-1/2 top-2.5 flex -translate-x-1/2 -translate-y-1/2">
          <DhalMark className="size-24 lg:size-28" />
        </div>
        <div className="wrap pt-15 lg:pt-19">
          <div className="text-center">
            <p className="text-balance font-display text-3xl leading-snug text-gold lg:text-4xl">{site.name[lang]}</p>
            <p className="mt-2 leading-relaxed">
              {t.trustName}: {site.trust.name?.[lang] ?? t.missing}
              <span className="mx-3 hidden text-gold sm:inline" aria-hidden="true">•</span>
              <br className="sm:hidden" />
              {t.regNo}: {site.trust.registrationNumber ?? t.missing}
            </p>
          </div>

          <div className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
            <nav aria-label={t.footerNav} className="md:max-lg:col-span-2">
              <h2 className="footer-title">{t.footerNav}</h2>
              <ul className="grid grid-cols-2 gap-x-6">
                {PAGES.filter((p) => p.group === "main").map((p) => (
                  <li key={p.slug}>
                    <a
                      href={href(lang, p.slug)}
                      aria-current={p.slug === slug ? "page" : undefined}
                      className="footer-link aria-[current]:font-bold"
                    >
                      {p.label[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="footer-title">{t.contactTitle}</h2>
              <ul>
                {contact.map(({ name, value, url }) => (
                  <li key={name + value}>
                    <a href={url} className="footer-link">
                      <span className="shrink-0">
                        <Icon name={name} />
                      </span>
                      {value ?? t.missing}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="footer-title">{t.social}</h2>
              <ul>
                {site.social.map(({ name, handle, url }) => (
                  <li key={name.en} className="flex min-h-12 flex-wrap items-center gap-x-2">
                    {name[lang]}:
                    {url ? (
                      <a href={url} className="footer-link font-bold">{handle ?? name[lang]}</a>
                    ) : (
                      <span>{handle ?? t.missing}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ul className="mt-8 flex flex-wrap justify-center gap-x-8 border-t border-gold/60 pt-3">
            {PAGES.filter((p) => p.group === "policy").map((p) => (
              <li key={p.slug}>
                <a href={href(lang, p.slug)} className="footer-link">{p.label[lang]}</a>
              </li>
            ))}
          </ul>
        </div>
        <p lang="hi" className="footer-mantra">श्री हनुमते नमः</p>
      </footer>

      <nav
        aria-label={t.quickNav}
        className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-gold bg-cream pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="grid grid-cols-3">
          {bar.map(({ name, label }) => (
            <li key={name}>
              <a
                href={links[name]}
                className="flex min-h-16 flex-col items-center justify-center text-sm font-bold leading-snug min-[22.5rem]:text-base text-sindoor"
              >
                <Icon name={name} />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
