import { notFound } from "next/navigation";
import { PAGES } from "../content/pages";
import { policies, type PolicySlug } from "../content/policies";
import { getSite } from "../content/site";
import { href, isLang } from "../lib/i18n";
import { PageHero } from "./parts";
import { Shell } from "./Shell";

const draft = {
  hi: "यह मसौदा है। ट्रस्ट की स्वीकृति के बाद ही यह नीति लागू होगी।",
  en: "This is a draft. The policy applies only once the trust approves it.",
};
const contact = { hi: "इस बारे में हमसे संपर्क करें", en: "Contact us about this" };

export async function PolicyPage({ lang, slug }: { lang: string; slug: PolicySlug }) {
  if (!isLang(lang)) notFound();
  const site = await getSite();
  const policy = policies[slug];
  return (
    <Shell lang={lang} slug={slug} site={site}>
      <PageHero title={PAGES.find((p) => p.slug === slug)!.label[lang]} lead={policy.lead[lang]} lang={lang} />
      <article className="wrap py-14 lg:py-20">
        <div className="max-w-3xl">
          {!site.policies.approvedOn && <p className="mb-8 rounded-3xl bg-sand p-6 font-bold">{draft[lang]}</p>}
          {policy.sections(site, lang).map(({ title, points }) => (
            <section key={title} className="mb-9">
              <h2 className="text-3xl text-sindoor">{title}</h2>
              <ul className="mt-3 list-disc space-y-2 ps-6">
                {points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </section>
          ))}
          <a href={href(lang, "contact")} className="more text-sindoor">{contact[lang]}</a>
        </div>
      </article>
    </Shell>
  );
}
