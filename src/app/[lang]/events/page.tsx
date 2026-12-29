import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DaysLeft } from "@/components/DaysLeft";
import { Missing } from "@/components/Missing";
import { Block, PageHero, PhotoCredits } from "@/components/parts";
import { Shell } from "@/components/Shell";
import { getSite } from "@/content/site";
import { ui } from "@/content/ui";
import { href, isLang } from "@/lib/i18n";
import { formatFestivalDate, upcoming } from "@/lib/schedule";
import { pageMetadata } from "@/lib/seo";

/** Rebuilt hourly, so festivals that have passed drop off the list. */
export const revalidate = 3600;

const lead = {
  hi: "आने वाले उत्सव और विशेष पूजा की तिथियाँ।",
  en: "Dates for coming festivals and special pujas.",
};
const copy = {
  hi: { title: "उत्सव", coming: "आने वाले उत्सव", note: "तिथि या कार्यक्रम बदलने पर सूचना मुख्य पृष्ठ पर दी जाएगी।", daily: "हर दिन का भंडारा", timings: "रोज़ के दर्शन और आरती का समय देखें", details: "कार्यक्रम" },
  en: { title: "Festivals", coming: "Coming festivals", note: "If a date or programme changes, a notice will appear on the homepage.", daily: "Every day at the temple", timings: "See daily darshan and aarti timings", details: "Programme" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/events">): Promise<Metadata> {
  return pageMetadata("events", (await params).lang, lead);
}

export default async function Events({ params }: PageProps<"/[lang]/events">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const site = await getSite();
  const t = ui[lang];
  const c = copy[lang];
  const missing = <Missing lang={lang} />;
  const festivals = upcoming(site.festivals, new Date());
  const [next] = festivals;

  return (
    <Shell lang={lang} slug="events" site={site}>
      <PageHero title={c.title} lead={lead[lang]} photo={next?.photo} lang={lang}>
        {next && (
          <div className="mt-4 max-sm:[&>p]:justify-center">
            <p className="text-xl font-bold">{t.festivalTitle}: {next.name[lang]}</p>
            <DaysLeft date={next.date} lang={lang} />
          </div>
        )}
      </PageHero>

      <Block title={c.coming}>
        {festivals.length ? (
          <ol>
            {festivals.map((f) => (
              <li key={f.date + f.name.en} className="grid gap-x-10 gap-y-1 border-t-2 border-gold py-6 md:grid-cols-[18rem_1fr]">
                <time dateTime={f.date} className="text-xl font-bold text-sindoor">{formatFestivalDate(f.date, lang)}</time>
                <div>
                  <h3 className="text-3xl">{f.name[lang]}</h3>
                  <p className="mt-1 max-w-2xl">{c.details}: {f.details?.[lang] ?? missing}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p>{missing}</p>
        )}
        <p className="mt-4">{c.note}</p>
      </Block>

      <Block title={c.daily} tone="brown">
        <p className="max-w-2xl text-2xl leading-relaxed">{site.bhandara.summary[lang]}</p>
        <a href={href(lang, "darshan")} className="more mt-4 text-gold">{c.timings}</a>
      </Block>

      <div className="wrap py-6">
        <PhotoCredits photos={[next?.photo]} lang={lang} />
      </div>
    </Shell>
  );
}
