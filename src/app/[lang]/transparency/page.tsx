import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Missing } from "@/components/Missing";
import { Block, FactList, PageHero } from "@/components/parts";
import { Shell } from "@/components/Shell";
import { getSite } from "@/content/site";
import { ui } from "@/content/ui";
import { href, isLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const lead = {
  hi: "ट्रस्ट के काग़ज़, रिपोर्ट और दान का हिसाब, सबके देखने के लिए।",
  en: "The trust's papers, reports and donation accounts, open for everyone to see.",
};
const copy = {
  hi: { title: "पारदर्शिता", spending: "दान कहाँ ख़र्च होता है", year: "वर्ष", docs: "काग़ज़ और रिपोर्ट", details: "ट्रस्ट का विवरण", pan: "ट्रस्ट का पैन", approval: "कर छूट स्वीकृति संख्या", validity: "स्वीकृति की वैधता", ask: "हिसाब के बारे में कुछ पूछना है? हमसे संपर्क करें", trustees: "ट्रस्ट कौन चलाता है, देखें" },
  en: { title: "Transparency", spending: "Where donations go", year: "Year", docs: "Documents and reports", details: "Trust details", pan: "Trust PAN", approval: "Tax approval number", validity: "Approval valid until", ask: "Have a question about the accounts? Contact us", trustees: "See who runs the trust" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/transparency">): Promise<Metadata> {
  return pageMetadata("transparency", (await params).lang, lead);
}

export default async function Transparency({ params }: PageProps<"/[lang]/transparency">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const site = await getSite();
  const t = ui[lang];
  const c = copy[lang];
  const missing = <Missing lang={lang} />;

  return (
    <Shell lang={lang} slug="transparency" site={site}>
      <PageHero title={c.title} lead={lead[lang]} lang={lang} />

      <Block title={c.spending}>
        {site.spending ? (
          <>
            <p className="mb-4 font-bold">{c.year}: {site.spending.year}</p>
            <ul className="max-w-3xl space-y-4">
              {site.spending.items.map((item) => (
                <li key={item.name.en}>
                  <p className="flex justify-between gap-4 text-xl">
                    <span>{item.name[lang]}</span>
                    <strong>{item.percent}%</strong>
                  </p>
                  <div className="mt-1 h-4 rounded-full bg-sand" aria-hidden="true">
                    <div className="h-full rounded-full bg-sindoor" style={{ width: `${item.percent}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>{missing}</p>
        )}
      </Block>

      <Block title={c.docs} tone="sand">
        <ul className="grid gap-x-14 md:grid-cols-2">
          {site.documents.map((doc) => (
            <li key={doc.id} className="border-t-2 border-gold py-5">
              <h3 className="text-2xl">{doc.title[lang]}</h3>
              {doc.files ? (
                <ul>
                  {doc.files.map((file) => (
                    <li key={file.url}>
                      <a href={file.url} className="more text-sindoor">{file.title[lang]} (PDF)</a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1">{missing}</p>
              )}
            </li>
          ))}
        </ul>
      </Block>

      <Block title={c.details}>
        <div className="max-w-3xl">
          <FactList
            lang={lang}
            rows={[
              { label: t.trustName, value: site.trust.name?.[lang] },
              { label: t.regNo, value: site.trust.registrationNumber },
              { label: c.pan, value: site.tax.pan },
              { label: c.approval, value: site.tax.approvalNumber },
              { label: c.validity, value: site.tax.validity?.[lang] },
            ]}
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-x-10 text-sindoor">
          <a href={href(lang, "trustees")} className="more">{c.trustees}</a>
          <a href={href(lang, "contact")} className="more">{c.ask}</a>
        </div>
      </Block>
    </Shell>
  );
}
