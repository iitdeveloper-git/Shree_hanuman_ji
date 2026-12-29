import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Missing } from "@/components/Missing";
import { Block, PageHero, PhotoCredits, PhotoPending } from "@/components/parts";
import { Shell } from "@/components/Shell";
import { getSite } from "@/content/site";
import { ui } from "@/content/ui";
import { isLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const lead = {
  hi: "मंदिर, आरती और उत्सवों की झलक।",
  en: "Glimpses of the temple, its aartis and festivals.",
};
const copy = {
  hi: { title: "फ़ोटो", titleLive: "फ़ोटो और लाइव दर्शन", live: "लाइव दर्शन", hint: "बड़ा देखने के लिए फ़ोटो पर दबाएँ।", open: "बड़ा देखें", close: "बंद करें" },
  en: { title: "Gallery", titleLive: "Gallery and live darshan", live: "Live darshan", hint: "Tap a photo to see it larger.", open: "View larger", close: "Close" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">): Promise<Metadata> {
  return pageMetadata("gallery", (await params).lang, lead);
}

export default async function Gallery({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const site = await getSite();
  const t = ui[lang];
  const c = copy[lang];
  const photos = site.gallery;

  return (
    <Shell lang={lang} slug="gallery" site={site}>
      <PageHero title={site.liveEmbedUrl ? c.titleLive : c.title} lead={lead[lang]} photo={site.gallery?.[0]} lang={lang} />

      {site.liveEmbedUrl && (
        <Block title={c.live} tone="brown">
          <iframe src={site.liveEmbedUrl} title={c.live} loading="lazy" allowFullScreen className="aspect-video w-full rounded-3xl border-0" />
        </Block>
      )}

      <Block title={t.galleryTitle}>
        {photos ? (
          <>
            <p className="mb-6">{c.hint}</p>
            <ul className="gap-5 sm:columns-2 lg:columns-3">
              {photos.map((photo, i) => (
                <li key={photo.src} className="mb-5 break-inside-avoid">
                  <button
                    type="button"
                    popoverTarget={`photo-${i}`}
                    aria-label={`${c.open}: ${photo.alt[lang]}`}
                    className={`zoom relative block w-full cursor-pointer overflow-hidden rounded-3xl bg-sand ${i % 3 === 1 ? "aspect-square" : i % 3 === 2 ? "aspect-[4/3]" : "aspect-[3/4]"}`}
                  >
                    <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" style={{ objectPosition: photo.focus }} />
                  </button>
                  {/* Native popover: Esc or a tap outside closes it. The large file loads only when opened. */}
                  <div id={`photo-${i}`} popover="auto" className="lightbox">
                    <div className="relative min-h-0 flex-1">
                      <Image src={photo.src} alt={photo.alt[lang]} fill sizes="100vw" loading="lazy" className="object-contain" />
                    </div>
                    <div className="flex items-center justify-between gap-4 pt-3">
                      <p>{photo.alt[lang]}</p>
                      <button type="button" popoverTarget={`photo-${i}`} popoverTargetAction="hide" className="btn shrink-0 cursor-pointer bg-gold text-brown">
                        {c.close}
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <PhotoCredits photos={photos} lang={lang} />
          </>
        ) : (
          <PhotoPending label={t.templePhoto} missing={<Missing lang={lang} />} />
        )}
      </Block>
    </Shell>
  );
}
