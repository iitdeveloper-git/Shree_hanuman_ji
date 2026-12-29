import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Missing } from "@/components/Missing";
import { Block, PageHero, PhotoCredits, Visit } from "@/components/parts";
import { Shell } from "@/components/Shell";
import { TodayTimings } from "@/components/TodayTimings";
import { getSite, type DayOverride } from "@/content/site";
import { ui } from "@/content/ui";
import { isLang } from "@/lib/i18n";
import { formatTime } from "@/lib/schedule";
import { pageMetadata } from "@/lib/seo";

const lead = {
  hi: "आज का समय, पूरे सप्ताह का समय और मंदिर आने से जुड़ी हर ज़रूरी बात।",
  en: "Today's timings, the full week, and everything you need to know before you come.",
};
const copy = {
  hi: {
    title: "दर्शन और आरती", week: "पूरे सप्ताह का समय", days: ["बाक़ी दिन", "मंगलवार", "शनिवार"], same: "बाक़ी दिनों जैसा समय",
    rules: "मंदिर के नियम", reach: "यहाँ तक कैसे आएँ", train: "रेल से", bus: "बस से", road: "गाड़ी से", parking: "पार्किंग",
    access: "बुज़ुर्गों और दिव्यांगजनों के लिए", visit: "पता और रास्ता",
  },
  en: {
    title: "Darshan and aarti", week: "Timings through the week", days: ["Other days", "Tuesday", "Saturday"], same: "Same as other days",
    rules: "Temple rules", reach: "Getting here", train: "By train", bus: "By bus", road: "By road", parking: "Parking",
    access: "For older and disabled visitors", visit: "Address and directions",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/darshan">): Promise<Metadata> {
  return pageMetadata("darshan", (await params).lang, lead);
}

export default async function Darshan({ params }: PageProps<"/[lang]/darshan">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const site = await getSite();
  const t = ui[lang];
  const c = copy[lang];
  const missing = <Missing lang={lang} />;
  const { regular, tuesday, saturday } = site.timings;
  const week: (DayOverride | null)[] = [regular, tuesday, saturday];
  const reach = [
    { label: c.train, text: site.reach.train },
    { label: c.bus, text: site.reach.bus },
    { label: c.road, text: site.reach.road },
    { label: c.parking, text: site.parking },
    { label: c.access, text: site.accessibility },
  ];

  return (
    <Shell lang={lang} slug="darshan" site={site}>
      <PageHero title={c.title} lead={lead[lang]} photo={site.murtiPhoto} lang={lang}>
        <div className="mt-5 rounded-3xl bg-cream p-5 text-start text-brown lg:p-7">
          <TodayTimings timings={site.timings} lang={lang} />
        </div>
      </PageHero>

      <Block title={c.week}>
        <ul className="grid gap-5 lg:grid-cols-3">
          {week.map((day, i) => (
            <li key={c.days[i]} className="rounded-3xl bg-sand p-6">
              <h3 className="text-2xl text-sindoor">{c.days[i]}</h3>
              {!day ? (
                <p className="mt-2">{missing}</p>
              ) : day === "regular" ? (
                <p className="mt-2">{c.same}</p>
              ) : (
                <dl className="mt-2">
                  <div className="border-t border-brown/25 py-2">
                    <dt>{t.darshan}</dt>
                    <dd className="font-bold">
                      {day.darshan.map((d) => (
                        <span key={d.open} className="block">
                          {formatTime(d.open, lang)} {t.to} {formatTime(d.close, lang)}
                        </span>
                      ))}
                    </dd>
                  </div>
                  {day.aartis.map((a) => (
                    <div key={a.time} className="border-t border-brown/25 py-2">
                      <dt>{a.name[lang]}</dt>
                      <dd className="font-bold">{formatTime(a.time, lang)}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </li>
          ))}
        </ul>
      </Block>

      <Block title={c.rules} tone="brown">
        {site.rules ? (
          <ul className="max-w-3xl text-xl">
            {site.rules.map((rule) => (
              <li key={rule.en} className="border-t border-gold/40 py-4">{rule[lang]}</li>
            ))}
          </ul>
        ) : (
          <p>{missing}</p>
        )}
      </Block>

      <Block title={c.reach}>
        <dl className="grid gap-x-14 gap-y-6 lg:grid-cols-2">
          {reach.map(({ label, text }) => (
            <div key={label} className="border-t-2 border-gold pt-3">
              <dt className="font-display text-2xl">{label}</dt>
              <dd className="mt-1">{text?.[lang] ?? missing}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Visit site={site} lang={lang} title={c.visit} />
      <div className="wrap pb-10">
        <PhotoCredits photos={[site.murtiPhoto]} lang={lang} />
      </div>
    </Shell>
  );
}
