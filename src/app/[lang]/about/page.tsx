import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DhalMark, TalwarDivider } from "@/components/Dhal";
import { Missing } from "@/components/Missing";
import { Block, PageHero, PhotoCredits } from "@/components/parts";
import { Shell } from "@/components/Shell";
import { getSite } from "@/content/site";
import { href, isLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const lead = {
  hi: "मंदिर का इतिहास, ढाल और तलवार का अर्थ, और अब तक की यात्रा।",
  en: "The temple's history, the meaning of the dhal and talwar, and its journey so far.",
};
const copy = {
  hi: { title: "मंदिर परिचय", history: "मंदिर का इतिहास", meaning: "ढाल और तलवार का अर्थ", dhal: "ढाल", talwar: "तलवार", timeline: "अब तक की यात्रा", trustees: "मंदिर की देखरेख करने वालों से मिलें" },
  en: { title: "About the temple", history: "History", meaning: "The dhal and the talwar", dhal: "Dhal, the shield", talwar: "Talwar, the sword", timeline: "The journey so far", trustees: "Meet the people who look after the temple" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  return pageMetadata("about", (await params).lang, lead);
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const site = await getSite();
  const c = copy[lang];
  const missing = <Missing lang={lang} />;

  return (
    <Shell lang={lang} slug="about" site={site}>
      <PageHero title={c.title} lead={lead[lang]} photo={site.historyPhoto} lang={lang} />

      <Block title={c.history}>
        <div className="max-w-3xl space-y-5 text-xl leading-relaxed">
          {site.history?.map((p) => <p key={p.en}>{p[lang]}</p>) ?? <p>{missing}</p>}
        </div>
      </Block>

      <Block title={c.meaning} tone="brown">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_20rem_1fr]">
          <div className="lg:text-end">
            <h3 className="text-4xl">{c.dhal}</h3>
            <p className="mt-2 text-xl">{site.meaning.dhal?.[lang] ?? missing}</p>
          </div>
          <DhalMark className="mx-auto size-56 max-lg:-order-1 lg:size-80" />
          <div>
            <h3 className="text-4xl">{c.talwar}</h3>
            <p className="mt-2 text-xl">{site.meaning.talwar?.[lang] ?? missing}</p>
          </div>
        </div>
      </Block>

      <Block title={c.timeline}>
        {site.timeline ? (
          <ol className="max-w-3xl border-s-4 border-gold">
            {site.timeline.map((e, i) => (
              <li key={i} className="relative py-4 ps-8 before:absolute before:-start-[0.875rem] before:top-7 before:size-6 before:rounded-full before:border-4 before:border-gold before:bg-sindoor">
                <p className="font-display text-3xl text-sindoor">{e.year}</p>
                <p className="mt-1 text-xl">{e.text[lang]}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p>{missing}</p>
        )}
      </Block>

      <TalwarDivider />
      <div className="wrap pb-14 pt-6 text-center">
        <a href={href(lang, "trustees")} className="more text-sindoor">{c.trustees}</a>
        <div className="text-start">
          <PhotoCredits photos={[site.historyPhoto]} lang={lang} />
        </div>
      </div>
    </Shell>
  );
}
