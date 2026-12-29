import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DhalMark } from "@/components/Dhal";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Missing } from "@/components/Missing";
import { Block, PageHero, PhotoCredits, SectionPhoto } from "@/components/parts";
import { Shell } from "@/components/Shell";
import { getSite } from "@/content/site";
import { ui } from "@/content/ui";
import { href, isLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const lead = {
  hi: "नित्य भंडारा, सेवा कार्य और पूजा करवाने की जानकारी।",
  en: "The daily bhandara, our seva work, and how to ask for a puja.",
};
const copy = {
  hi: { title: "सेवा और पूजा", puja: "पूजा", offering: "दक्षिणा", ask: "पूजा या सेवा के लिए पूछें", askNote: "यह पूछताछ है, बुकिंग नहीं। तिथि और समय मंदिर की पुष्टि के बाद ही पक्का माना जाए।", support: "सेवा में सहयोग करें", other: "कुछ और" },
  en: { title: "Sevas and puja", puja: "Pujas", offering: "Offering", ask: "Ask about a puja or seva", askNote: "This is an enquiry, not a booking. Please treat the date and time as fixed only once the temple confirms it.", support: "Support this work", other: "Something else" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/sevas">): Promise<Metadata> {
  return pageMetadata("sevas", (await params).lang, lead);
}

export default async function Sevas({ params }: PageProps<"/[lang]/sevas">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const site = await getSite();
  const t = ui[lang];
  const c = copy[lang];
  const missing = <Missing lang={lang} />;

  return (
    <Shell lang={lang} slug="sevas" site={site}>
      <PageHero title={c.title} lead={lead[lang]} photo={site.bhandara.photo} lang={lang}>
        <p className="mt-6 flex items-center gap-5">
          <span className="font-display text-8xl leading-none text-gold" aria-hidden="true">365</span>
          <span className="text-xl font-bold leading-snug">{site.bhandara.summary[lang]}</span>
        </p>
        <p className="mt-3">{t.timing}: {site.bhandara.timing?.[lang] ?? missing}</p>
      </PageHero>

      <Block title={t.sevaTitle}>
        <ul className="space-y-10">
          {site.sevas.map((seva) => (
            <li key={seva.id} className="grid items-center gap-6 md:grid-cols-2 md:gap-14 md:even:[&>div:first-child]:order-1">
              <div className="zoom relative grid aspect-[16/10] place-items-center overflow-hidden rounded-3xl bg-sindoor">
                <SectionPhoto photo={seva.photo} lang={lang} sizes="(min-width: 768px) 50vw, 100vw">
                  <DhalMark className="size-32" />
                </SectionPhoto>
              </div>
              <div>
                <h3 className="text-3xl lg:text-4xl">{seva.title[lang]}</h3>
                <p className="mt-2 max-w-xl text-xl">{seva.summary?.[lang] ?? missing}</p>
              </div>
            </li>
          ))}
        </ul>
        <a href={href(lang, "donate")} className="btn mt-10 bg-gold text-brown hover:bg-sand">{c.support}</a>
      </Block>

      <Block title={c.puja} tone="brown">
        {site.pujas ? (
          <ul className="grid gap-x-10 md:grid-cols-3">
            {site.pujas.map((puja) => (
              <li key={puja.name.en} className="border-t border-gold/40 py-5">
                <h3 className="text-2xl">{puja.name[lang]}</h3>
                <p className="mt-1">{puja.details[lang]}</p>
                <p className="mt-1 font-bold">{c.offering}: {puja.offering?.[lang] ?? missing}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>{missing}</p>
        )}
      </Block>

      <Block title={c.ask} id="ask">
        <p className="mb-6 max-w-2xl">{c.askNote}</p>
        <EnquiryForm
          lang={lang}
          withDate
          topics={[...(site.pujas ?? []).map((p) => p.name[lang]), site.bhandara.title[lang], ...site.sevas.map((s) => s.title[lang]), c.other]}
          whatsapp={site.whatsapp}
          email={site.email}
          preview={site.isSample}
        />
        <div className="mt-10">
          <PhotoCredits photos={[site.bhandara.photo, ...site.sevas.map((s) => s.photo)]} lang={lang} />
        </div>
      </Block>
    </Shell>
  );
}
