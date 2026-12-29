import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { DaysLeft } from "@/components/DaysLeft";
import { DhalMark, DhalPhoto, HeroRim, TalwarDivider } from "@/components/Dhal";
import { Icon } from "@/components/Icon";
import { Intro } from "@/components/Intro";
import { Missing } from "@/components/Missing";
import { PersonOutline, PhotoCredits, PhotoPending, SectionPhoto, Visit } from "@/components/parts";
import { actionLinks, Shell } from "@/components/Shell";
import { TodayTimings } from "@/components/TodayTimings";
import { getSite } from "@/content/site";
import { ui } from "@/content/ui";
import { href, isLang } from "@/lib/i18n";
import { formatFestivalDate, upcoming } from "@/lib/schedule";
import { templeJsonLd } from "@/lib/seo";

/** Rebuilt hourly, so a festival that has passed gives way to the next one. */
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const site = await getSite();
  const title = site.name[lang];
  const description = ui[lang].metaDescription;
  return {
    title,
    description,
    alternates: {
      canonical: href(lang),
      languages: { hi: "/", en: "/en", "x-default": "/" },
    },
    openGraph: { title, description, url: href(lang), locale: lang === "hi" ? "hi_IN" : "en_IN", type: "website" },
  };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const site = await getSite();
  const t = ui[lang];
  const links = actionLinks(site, lang);
  const missing = <Missing lang={lang} />;

  const photos = [
    site.murtiPhoto,
    site.historyPhoto,
    site.bhandara.photo,
    ...site.sevas.map((s) => s.photo),
    ...(site.festivals ?? []).map((f) => f.photo),
    ...(site.gallery ?? []),
  ];
  const [festival] = upcoming(site.festivals, new Date());

  return (
    <>
    <Intro lang={lang} />
    <Shell lang={lang} slug="" site={site}>
      {!site.isSample && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: templeJsonLd(site, lang) }}
        />
      )}

      {/* Hero: the photo has its own space; no text or button sits over it. */}
      <section className="hero relative isolate overflow-hidden bg-sindoor text-cream lg:min-h-[min(calc(100svh-6.5rem),54rem)]">
        <div className="relative pt-3 lg:static lg:h-0 lg:pt-0">
          <div className="hero-dhal">
            <div
              className="hero-photo"
              style={{
                "--focus": site.murtiPhoto?.focus ?? "50% 30%",
                "--focus-mobile": site.murtiPhoto?.focusMobile ?? site.murtiPhoto?.focus ?? "50% 30%",
              } as CSSProperties}
            >
              {site.murtiPhoto ? (
                <Image
                  src={site.murtiPhoto.src}
                  alt={site.murtiPhoto.alt[lang]}
                  fill
                  preload
                  sizes="(min-width: 1024px) 60vw, 88vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-x-0 bottom-[18%] text-center text-brown lg:bottom-1/2 lg:right-[20%]">
                  <PhotoPending label={t.murtiPhoto} missing={missing} />
                </div>
              )}
            </div>
            <HeroRim />
          </div>
        </div>
        <div className="wrap relative pb-6 pt-3 lg:flex lg:min-h-[inherit] lg:flex-col lg:justify-center lg:py-12">
          <div className="lg:w-[25rem] xl:w-[29rem]">
            <h1 className="text-center text-[clamp(1.75rem,1.1rem+3.200vw,4.250rem)] leading-tight lg:text-start">
              {site.name[lang]}
            </h1>
            <div className="mt-3 rounded-3xl bg-cream p-5 text-brown lg:mt-7 lg:p-7">
              <TodayTimings timings={site.timings} lang={lang} />
              {/* On phones the bottom bar always shows these two actions. */}
              <div className="mt-3 hidden grid-cols-2 gap-3 lg:grid">
                <a href={links.directions} className="btn border-2 border-sindoor px-3 text-sindoor hover:bg-sand">
                  <Icon name="directions" />
                  {t.directionsLong}
                </a>
                <a href={links.donate} className="btn bg-gold px-3 text-brown hover:bg-sand">
                  <Icon name="donate" />
                  {t.donate}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <aside aria-label={t.notice} className="relative bg-gold">
        <p className="wrap py-3">
          <strong>{t.notice}:</strong> {site.notice?.[lang] ?? missing}
        </p>
      </aside>

      <section className="grid lg:grid-cols-2">
        <div className="drift relative grid min-h-[60svh] place-items-center overflow-hidden text-center bg-sand lg:min-h-[46rem]">
          <SectionPhoto photo={site.historyPhoto} lang={lang} sizes="(min-width: 1024px) 50vw, 100vw">
            <PhotoPending label={t.templePhoto} missing={missing} />
          </SectionPhoto>
        </div>
        <div className="flex items-center px-5 py-16 lg:px-16 xl:px-24">
          <div className="rise max-w-xl">
            <h2 className="title text-sindoor">{t.historyTitle}</h2>
            <p className="mt-4 text-xl leading-relaxed">{site.shortHistory?.[lang] ?? missing}</p>
            <a href={href(lang, "about")} className="more mt-4 text-sindoor">{t.historyMore}</a>
          </div>
        </div>
      </section>

      {/* The daily bhandara gets a full-width photo of its own. */}
      <section className="relative isolate flex min-h-[85svh] items-end overflow-hidden bg-brown text-cream">
        <div className="drift absolute inset-0 -z-10">
          <SectionPhoto photo={site.bhandara.photo} lang={lang} sizes="100vw" />
          <div className="veil" />
        </div>
        <div className="wrap veil-text pb-14 pt-40 lg:pb-20">
          <div className="rise lg:w-1/2">
            <p className="font-display text-[clamp(8rem,4rem+17vw,20rem)] leading-[0.85]" aria-hidden="true">365</p>
            <h2 className="title mt-4">{site.bhandara.title[lang]}</h2>
            <p className="mt-2 max-w-xl text-2xl leading-relaxed">{site.bhandara.summary[lang]}</p>
            <p className="mt-2 text-xl">
              {t.timing}: {site.bhandara.timing?.[lang] ?? missing}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brown text-cream">
        <div className="wrap py-16 lg:py-24">
          <h2 className="title text-gold">{t.sevaTitle}</h2>
          <ul className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-3">
            {site.sevas.map((seva) => (
              <li key={seva.id}>
                <div className="zoom relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl bg-sindoor sm:aspect-[3/4]">
                  <SectionPhoto photo={seva.photo} lang={lang} sizes="(min-width: 640px) 33vw, 100vw">
                    <DhalMark className="size-32" />
                  </SectionPhoto>
                </div>
                <h3 className="mt-4 text-3xl">{seva.title[lang]}</h3>
                <p className="mt-1">{seva.summary?.[lang] ?? missing}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-x-10 text-gold">
            <a href={href(lang, "sevas")} className="more">{t.sevaMore}</a>
            <a href={href(lang, "transparency")} className="more">{t.accountsMore}</a>
          </div>
        </div>
      </section>

      <section className="wrap py-16 lg:py-28">
        <h2 className="title max-w-3xl text-sindoor">{t.trusteesTitle}</h2>
        <dl className="mt-4 flex flex-wrap gap-x-10 text-xl">
          <div className="flex gap-3">
            <dt>{t.trustName}</dt>
            <dd className="font-bold">{site.trust.name?.[lang] ?? missing}</dd>
          </div>
          <div className="flex flex-wrap gap-x-3">
            <dt>{t.regNo}</dt>
            <dd className="font-bold">{site.trust.registrationNumber ?? missing}</dd>
          </div>
        </dl>
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-4">
          {(site.trustees?.slice(0, 4) ?? [null, null, null, null]).map((person, i) => (
            <li key={i} className="rise text-center">
              <DhalPhoto
                photo={person?.photo ?? null}
                lang={lang}
                studs={24}
                sizes="(min-width: 1024px) 200px, 35vw"
                className="mx-auto w-full max-w-64"
                placeholder={<PersonOutline />}
              />
              <h3 className="mt-4 text-xl lg:text-2xl">{person?.name[lang] ?? `${t.personName} ${t.missing}`}</h3>
              <p>{person?.post[lang] ?? `${t.personPost} ${t.missing}`}</p>
            </li>
          ))}
        </ul>
        <a href={href(lang, "trustees")} className="more mt-8 text-sindoor">{t.trusteesMore}</a>
      </section>

      <section className="relative isolate flex min-h-[85svh] items-end lg:items-center overflow-hidden bg-sindoor text-cream">
        <div className="drift absolute inset-0 -z-10">
          <SectionPhoto photo={festival?.photo ?? null} lang={lang} sizes="100vw" />
          {festival?.photo && <div className="veil" />}
        </div>
        <div className={`wrap pb-14 pt-48 lg:py-24 ${festival?.photo ? "veil-text" : ""}`}>
          <div className="rise lg:w-1/2">
            <h2 className="text-2xl">{t.festivalTitle}</h2>
            <p className="title mt-2 font-display leading-snug">
              {festival?.name[lang] ?? `${t.festivalName} ${t.missing}`}
            </p>
            <p className="mt-2 text-xl font-bold">
              {t.date}:{" "}
              {festival ? (
                <time dateTime={festival.date}>
                  {formatFestivalDate(festival.date, lang)}
                </time>
              ) : (
                missing
              )}
            </p>
            {festival && <DaysLeft date={festival.date} lang={lang} />}
            {festival?.details && <p className="mt-2 max-w-xl text-xl">{festival.details[lang]}</p>}
            <a href={href(lang, "events")} className="btn mt-6 bg-gold text-brown hover:bg-cream">{t.festivalMore}</a>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-28">
        <div className="wrap">
          <h2 className="title text-sindoor">{t.galleryTitle}</h2>
          <p className="mt-1">{t.swipe}</p>
        </div>
        <div role="region" aria-label={t.galleryTitle}>
          <ul className="strip" tabIndex={0}>
            {(site.gallery?.slice(0, 8) ?? [null, null, null]).map((photo, i) => (
              <li
                key={i}
                className={`zoom relative grid h-[26rem] place-items-center overflow-hidden rounded-3xl bg-sand text-center lg:h-[34rem] ${
                  i % 2 ? "w-[17rem] lg:w-[24rem]" : "w-[82vw] max-w-[46rem]"
                }`}
              >
                <SectionPhoto photo={photo} lang={lang} sizes={i % 2 ? "(min-width: 1024px) 384px, 272px" : "(min-width: 900px) 736px, 82vw"}>
                  <PhotoPending label={t.templePhoto} missing={missing} />
                </SectionPhoto>
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap">
          <a href={href(lang, "gallery")} className="more mt-3 text-sindoor">{t.galleryMore}</a>
          <PhotoCredits photos={photos} lang={lang} />
        </div>
      </section>

      <TalwarDivider />

      <Visit site={site} lang={lang} />
    </Shell>
    </>
  );
}
