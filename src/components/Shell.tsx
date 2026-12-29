import type { ReactNode } from "react";
import { PAGES } from "../content/pages";
import { chant } from "../content/sound";
import type { Site } from "../content/site";
import { ui } from "../content/ui";
import { href, type Lang } from "../lib/i18n";
import { DhalMark } from "./Dhal";
import { SoundToggle } from "./SoundToggle";
import { Icon, type IconName } from "./Icon";

/** Where the quick actions go. Until a fact is supplied they lead to the
 *  "How to reach" section, which says plainly that it is missing. */
export function actionLinks(site: Site, lang: Lang) {
  const visit = href(lang, "#visit");
  return {
    call: site.phone ? `tel:${site.phone.replace(/[^+\d]/g, "")}` : visit,
    directions: site.mapsUrl ?? visit,
    whatsapp: site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` : visit,
    donate: href(lang, "donate"),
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
    { name: "donate", label: t.donate },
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
          <SoundToggle on={t.soundOn} off={t.soundOff} chant={chant} />
          <a href={links.donate} className="btn hidden bg-gold text-brown hover:bg-cream lg:inline-flex">
            {t.donate}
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

      <footer className="bg-brown pb-28 pt-12 text-cream lg:pb-12">
        <div className="wrap">
          <p className="font-display text-2xl text-gold">{site.name[lang]}</p>
          <p className="mt-2">
            {t.trustName}: {site.trust.name?.[lang] ?? t.missing}
            <br />
            {t.regNo}: {site.trust.registrationNumber ?? t.missing}
          </p>
          <h2 className="mt-6 text-xl text-gold">{t.social}</h2>
          <ul className="flex flex-wrap gap-x-10">
            {site.social.map(({ name, handle, url }) => (
              <li key={name.en} className="flex min-h-12 items-center gap-2">
                {name[lang]}:{" "}
                {url ? (
                  <a href={url} className="flex min-h-12 items-center font-bold underline underline-offset-4">
                    {handle ?? name[lang]}
                  </a>
                ) : (
                  <span>{handle ?? t.missing}</span>
                )}
              </li>
            ))}
          </ul>
          <nav aria-label={t.footerNav} className="mt-6 border-t border-gold/50 pt-4">
            <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-5">
              {PAGES.map((p) => (
                <li key={p.slug}>
                  <a href={href(lang, p.slug)} className="flex min-h-12 items-center leading-snug underline-offset-4 hover:underline">
                    {p.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>

      <nav
        aria-label={t.quickNav}
        className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-gold bg-cream pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="grid grid-cols-4">
          {bar.map(({ name, label }) => (
            <li key={name}>
              <a
                href={links[name]}
                className={`flex min-h-16 flex-col items-center justify-center text-sm font-bold leading-snug min-[22.5rem]:text-base ${
                  name === "donate" ? "bg-sindoor text-cream" : "text-sindoor"
                }`}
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
