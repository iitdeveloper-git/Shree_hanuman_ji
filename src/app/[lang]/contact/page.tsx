import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Block, PageHero, Visit } from "@/components/parts";
import { Shell } from "@/components/Shell";
import { getSite } from "@/content/site";
import { isLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const lead = {
  hi: "मंदिर का पता, फ़ोन और रास्ता। कुछ पूछना हो तो यहीं से लिखें।",
  en: "The temple's address, phone and directions. Write to us from here.",
};
const copy = {
  hi: { title: "संपर्क", visit: "पता और रास्ता", write: "हमें लिखें", topics: ["दर्शन और आरती", "पूजा या सेवा", "दान या रसीद", "उत्सव", "कुछ और"] },
  en: { title: "Contact", visit: "Address and directions", write: "Write to us", topics: ["Darshan and aarti", "Puja or seva", "Donation or receipt", "Festivals", "Something else"] },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  return pageMetadata("contact", (await params).lang, lead);
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const site = await getSite();
  const c = copy[lang];

  return (
    <Shell lang={lang} slug="contact" site={site}>
      <PageHero title={c.title} lead={lead[lang]} lang={lang} />
      <Visit site={site} lang={lang} title={c.visit} />
      <Block title={c.write} tone="sand">
        <EnquiryForm lang={lang} topics={c.topics} whatsapp={site.whatsapp} email={site.email} preview={site.isSample} />
      </Block>
    </Shell>
  );
}
