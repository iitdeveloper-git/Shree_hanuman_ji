import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo, Site } from "../content/site";
import { ui } from "../content/ui";
import type { Lang } from "../lib/i18n";
import { DhalMark, HeroRim } from "./Dhal";
import { Icon } from "./Icon";
import { Missing } from "./Missing";
import { actionLinks } from "./Shell";

export function PhotoPending({ label, missing }: { label: string; missing: ReactNode }) {
  return (
    <p className="px-4 leading-snug">
      {label}
      <br />
      {missing}
    </p>
  );
}

/** Fills its (relative) parent; shows `children` when there is no photo. */
export function SectionPhoto({
  photo,
  lang,
  sizes,
  children,
}: {
  photo: Photo | null;
  lang: Lang;
  sizes: string;
  children?: ReactNode;
}) {
  if (!photo) return children;
  return (
    <Image
      src={photo.src}
      alt={photo.alt[lang]}
      fill
      sizes={sizes}
      className="object-cover"
      style={{ objectPosition: photo.focus }}
    />
  );
}

/** Neutral outline used until a trustee's own photo is supplied. */
export function PersonOutline() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="size-full fill-brown/35">
      <circle cx="50" cy="40" r="17" />
      <path d="M14 100c0-23 15-36 36-36s36 13 36 36z" />
    </svg>
  );
}

/** Licence credits for whichever of these photos need them. */
export function PhotoCredits({ photos, lang }: { photos: (Photo | null | undefined)[]; lang: Lang }) {
  const credits = [...new Set(photos)].flatMap((p) => (p?.credit ? [{ ...p, credit: p.credit }] : []));
  if (!credits.length) return null;
  return (
    <details className="mt-2">
      <summary className="min-h-12 cursor-pointer py-2">{ui[lang].credits}</summary>
      <ul>
        {credits.map((p) => (
          <li key={p.src}>
            <a href={p.credit.url} className="inline-block min-h-12 py-2 underline underline-offset-4">
              {p.alt[lang]}
            </a>{" "}
            <span lang="en">({p.credit.by}, {p.credit.license})</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** Label and value rows. A value of null shows as "to be added". */
export function FactList({
  rows,
  lang,
}: {
  rows: { label: string; value: string | null | undefined; url?: string }[];
  lang: Lang;
}) {
  return (
    <dl>
      {rows.map(({ label, value, url }) => (
        <div key={label} className="grid min-h-13 grid-cols-[7rem_1fr] items-center gap-x-3 border-t border-brown/25 py-2 sm:grid-cols-[11rem_1fr]">
          <dt>{label}</dt>
          <dd className="font-bold [overflow-wrap:anywhere]">
            {!value ? (
              <Missing lang={lang} />
            ) : url ? (
              <a href={url} className="flex min-h-12 items-center underline underline-offset-4">{value}</a>
            ) : (
              value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Address, phone and map. Used on the home, darshan and contact pages. */
export function Visit({ site, lang, title }: { site: Site; lang: Lang; title?: string }) {
  const t = ui[lang];
  const links = actionLinks(site, lang);
  return (
    <section id="visit" className="wrap grid gap-x-14 gap-y-8 py-14 lg:grid-cols-2 lg:py-20">
      <div>
        <h2 className="title mb-4 text-sindoor">{title ?? t.visitTitle}</h2>
        <FactList
          lang={lang}
          rows={[
            { label: t.address, value: site.address?.[lang] },
            { label: t.phone, value: site.phone, url: links.call },
            { label: t.whatsapp, value: site.whatsapp, url: links.whatsapp },
            { label: t.email, value: site.email, url: `mailto:${site.email}` },
          ]}
        />
        {site.mapsUrl && (
          <a href={site.mapsUrl} className="btn mt-5 bg-sindoor text-cream hover:bg-brown">
            <Icon name="directions" />
            {t.directionsLong}
          </a>
        )}
      </div>
      <div className="relative grid min-h-80 place-items-center overflow-hidden rounded-3xl bg-sand text-center">
        {site.mapsEmbedUrl ? (
          <iframe src={site.mapsEmbedUrl} title={t.map} loading="lazy" className="absolute inset-0 size-full border-0" />
        ) : (
          <PhotoPending label={t.map} missing={<Missing lang={lang} />} />
        )}
      </div>
    </section>
  );
}

/** Top of every inner page. The photo, if any, sits in its own dhal beside the
 *  words on wide screens and below them on phones. */
export function PageHero({
  title,
  lead,
  photo = null,
  lang,
  children,
}: {
  title: string;
  lead: ReactNode;
  photo?: Photo | null;
  lang: Lang;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-sindoor text-cream">
      <div className="wrap relative py-10 lg:flex lg:min-h-[27rem] lg:flex-col lg:justify-center lg:py-16">
        <div className="lg:max-w-[36rem]">
          <h1 className="text-[clamp(2.25rem,1.5rem+3.5vw,4.5rem)] leading-tight">{title}</h1>
          <p className="mt-3 text-xl leading-relaxed">{lead}</p>
          {children}
        </div>
      </div>
      <div className={`page-dhal-box ${photo ? "" : "max-lg:hidden"}`}>
        <div className="page-dhal">
          {photo ? (
            <>
              <div className="absolute inset-[7%] overflow-hidden rounded-full bg-brown">
                <SectionPhoto photo={photo} lang={lang} sizes="(min-width: 1024px) 40rem, 100vw" />
              </div>
              <HeroRim />
            </>
          ) : (
            <DhalMark className="size-full" />
          )}
        </div>
      </div>
    </section>
  );
}

/** One titled block of an inner page. */
export function Block({
  title,
  id,
  tone = "cream",
  children,
}: {
  title: string;
  id?: string;
  tone?: "cream" | "sand" | "brown";
  children: ReactNode;
}) {
  const tones = { cream: "", sand: "bg-sand", brown: "bg-brown text-cream" };
  return (
    <section id={id} className={tones[tone]}>
      <div className="wrap py-14 lg:py-20">
        <h2 className={`title mb-6 ${tone === "brown" ? "text-gold" : "text-sindoor"}`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}
