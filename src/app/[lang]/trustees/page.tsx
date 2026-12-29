import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DhalPhoto } from "@/components/Dhal";
import { Missing } from "@/components/Missing";
import { Block, FactList, PageHero, PersonOutline, PhotoCredits } from "@/components/parts";
import { Shell } from "@/components/Shell";
import { getSite } from "@/content/site";
import { ui } from "@/content/ui";
import { href, isLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const lead = {
  hi: "मंदिर की ज़िम्मेदारी इन लोगों के पास है।",
  en: "These are the people responsible for the temple.",
};
const copy = {
  hi: { title: "न्यासी मंडल", message: "अध्यक्ष का संदेश", chairman: "अध्यक्ष", current: "वर्तमान न्यासी", term: "कार्यकाल", committees: "समितियाँ", members: "सदस्य", past: "पूर्व न्यासी", accounts: "ट्रस्ट के काग़ज़ और हिसाब देखें" },
  en: { title: "Trustees", message: "A message from the chairman", chairman: "Chairman", current: "Current trustees", term: "Term", committees: "Committees", members: "Members", past: "Past trustees", accounts: "See the trust's documents and accounts" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/trustees">): Promise<Metadata> {
  return pageMetadata("trustees", (await params).lang, lead);
}

export default async function Trustees({ params }: PageProps<"/[lang]/trustees">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const site = await getSite();
  const t = ui[lang];
  const c = copy[lang];
  const missing = <Missing lang={lang} />;
  const message = site.chairmanMessage;

  return (
    <Shell lang={lang} slug="trustees" site={site}>
      <PageHero title={c.title} lead={lead[lang]} photo={site.gallery?.[3]} lang={lang} />

      <Block title={c.message}>
        <figure className="grid items-center gap-8 lg:grid-cols-[18rem_1fr] lg:gap-14">
          <DhalPhoto photo={message?.photo ?? null} lang={lang} sizes="18rem" className="w-56 lg:w-72" placeholder={<PersonOutline />} />
          <div>
            <blockquote className="max-w-3xl text-2xl leading-relaxed">{message?.text[lang] ?? missing}</blockquote>
            <figcaption className="mt-4 text-xl font-bold">
              {message?.name[lang] ?? `${t.personName} ${t.missing}`}, {c.chairman}
            </figcaption>
          </div>
        </figure>
      </Block>

      <Block title={c.current} tone="sand">
        <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2">
          {(site.trustees ?? [null]).map((person, i) => (
            <li key={i} className="flex items-start gap-5">
              <DhalPhoto photo={person?.photo ?? null} lang={lang} studs={24} sizes="10rem" className="w-28 shrink-0 sm:w-40" placeholder={<PersonOutline />} />
              <div>
                <h3 className="text-2xl">{person?.name[lang] ?? `${t.personName} ${t.missing}`}</h3>
                <p className="font-bold text-sindoor">{person?.post[lang] ?? `${t.personPost} ${t.missing}`}</p>
                <p className="mt-1">{person?.bio?.[lang] ?? missing}</p>
                <p>{c.term}: {person?.term?.[lang] ?? missing}</p>
              </div>
            </li>
          ))}
        </ul>
      </Block>

      <Block title={c.committees}>
        {site.committees ? (
          <ul className="grid gap-8 md:grid-cols-2">
            {site.committees.map((group) => (
              <li key={group.name.en} className="border-t-2 border-gold pt-3">
                <h3 className="text-2xl">{group.name[lang]}</h3>
                <p className="mt-1">{group.work[lang]}</p>
                <p className="mt-1">{c.members}: {group.members.map((m) => m[lang]).join(", ")}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>{missing}</p>
        )}
      </Block>

      <Block title={c.past} tone="brown">
        {site.pastTrustees ? (
          <ul className="max-w-3xl">
            {site.pastTrustees.map((p) => (
              <li key={p.name.en} className="flex flex-wrap justify-between gap-x-6 border-t border-gold/40 py-3">
                <span className="text-xl font-bold">{p.name[lang]}</span>
                <span>{p.post[lang]}, {p.term[lang]}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>{missing}</p>
        )}
      </Block>

      <div className="wrap py-14">
        <div className="max-w-3xl">
          <FactList
            lang={lang}
            rows={[
              { label: t.trustName, value: site.trust.name?.[lang] },
              { label: t.regNo, value: site.trust.registrationNumber },
            ]}
          />
        </div>
        <a href={href(lang, "transparency")} className="more mt-4 text-sindoor">{c.accounts}</a>
      </div>
      <div className="wrap pb-10">
        <PhotoCredits photos={[site.gallery?.[3]]} lang={lang} />
      </div>
    </Shell>
  );
}
