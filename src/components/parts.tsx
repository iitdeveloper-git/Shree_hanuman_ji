import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo, Site } from "../content/site";
import { ui } from "../content/ui";
import type { Lang } from "../lib/i18n";
import { DhalMark, HeroRim } from "./Dhal";
import { Icon } from "./Icon";
import { Missing } from "./Missing";
import { actionLinks, telLink } from "./Shell";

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
  preload = false,
  children,
}: {
  photo: Photo | null;
  lang: Lang;
  sizes: string;
  preload?: boolean;
  children?: ReactNode;
}) {
  if (!photo) return children;
  return (
    <Image
      src={photo.src}
      alt={photo.alt[lang]}
      fill
      sizes={sizes}
      preload={preload}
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
            ...(site.phones ?? [null]).map((phone, i) => ({
              label: i ? `${t.phone} ${i + 1}` : t.phone,
              value: phone,
              url: phone ? telLink(phone) : undefined,
            })),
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

/** Top of every inner page: a whole dhal, never cut off, above the words on
 *  phones and beside them on wider screens. Without a photo it is a small mark. */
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
    <section className="bg-sindoor text-cream">
      <div className="wrap grid items-center gap-x-10 gap-y-5 pb-9 pt-6 sm:grid-cols-[1fr_auto] sm:py-10 lg:gap-x-16 lg:py-14">
        <div className="max-sm:text-center">
          <h1 className="text-[clamp(2.25rem,1.5rem+3.5vw,4.5rem)] leading-tight">{title}</h1>
          <p className="mt-2 max-w-[36rem] text-balance text-xl leading-relaxed lg:mt-3">{lead}</p>
          {children && <div className="max-w-[36rem]">{children}</div>}
        </div>
        {photo ? (
          <div className="page-dhal">
            <div className="absolute inset-[7%] overflow-hidden rounded-full bg-brown">
              <SectionPhoto photo={photo} lang={lang} preload sizes="(min-width: 640px) 34vw, 60vw" />
            </div>
            <HeroRim />
          </div>
        ) : (
          <div className="page-dhal page-dhal-mark">
            <DhalMark className="size-full" />
          </div>
        )}
      </div>
      <div className="studs" />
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
