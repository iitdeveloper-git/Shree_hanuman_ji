import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { DonateForm } from "@/components/DonateForm";
import { Missing } from "@/components/Missing";
import { Block, FactList, PageHero, PhotoPending } from "@/components/parts";
import { Shell } from "@/components/Shell";
import { getSite } from "@/content/site";
import { ui } from "@/content/ui";
import { href, isLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const lead = {
  hi: "आपका दान मंदिर, भंडारे और सेवा कार्यों में लगता है।",
  en: "Your gift supports the temple, the bhandara and its seva work.",
};
const copy = {
  hi: {
    title: "दान करें", online: "ऑनलाइन दान", upi: "यूपीआई से दान", upiName: "आधिकारिक यूपीआई नाम", upiId: "यूपीआई आईडी", qr: "यूपीआई क्यूआर कोड",
    beware: "नक़ली क्यूआर कोड से सावधान रहें", bewareText: "पैसे भेजने से पहले अपने ऐप में दिख रहा नाम ऊपर लिखे आधिकारिक नाम से मिलाएँ। नाम अलग हो तो पैसे न भेजें और मंदिर को बताएँ।",
    bank: "बैंक ट्रांसफ़र", account: "खाते का नाम", number: "खाता संख्या", ifsc: "आईएफ़एससी", branch: "बैंक और शाखा",
    receipt: "रसीद कैसे मिलेगी", receiptText: "ट्रस्ट की रसीद में रसीद संख्या, तिथि, आपका नाम और दान की राशि लिखी होगी। यूपीआई या बैंक से दान करें तो भुगतान की जानकारी मंदिर को भेजें, ताकि रसीद बन सके।",
    taxNote: "कर छूट से जुड़ी जानकारी ट्रस्ट के सीए की स्वीकृति के बाद यहाँ आएगी।", refund: "दान वापसी नीति", accounts: "दान का हिसाब देखें",
  },
  en: {
    title: "Donate", online: "Donate online", upi: "Donate by UPI", upiName: "Official UPI name", upiId: "UPI ID", qr: "UPI QR code",
    beware: "Beware of fake QR codes", bewareText: "Before you pay, check that the name shown in your app matches the official name above. If it is different, do not pay, and tell the temple.",
    bank: "Bank transfer", account: "Account name", number: "Account number", ifsc: "IFSC", branch: "Bank and branch",
    receipt: "Getting your receipt", receiptText: "The trust's receipt shows the receipt number, the date, your name and the amount. If you give by UPI or bank transfer, send the temple your payment details so that it can issue the receipt.",
    taxNote: "Tax information will appear here once the trust's CA has approved it.", refund: "Refund policy", accounts: "See the donation accounts",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/donate">): Promise<Metadata> {
  return pageMetadata("donate", (await params).lang, lead);
}

export default async function Donate({ params }: PageProps<"/[lang]/donate">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const site = await getSite();
  const c = copy[lang];
  const missing = <Missing lang={lang} />;

  return (
    <Shell lang={lang} slug="donate" site={site}>
      <PageHero title={c.title} lead={lead[lang]} lang={lang} />

      <Block title={c.online}>
        {/* No payment gateway is connected yet. The form is a design preview only;
            the live site must never collect donor details it cannot use. */}
        {site.isSample ? (
          <DonateForm lang={lang} />
        ) : (
          <p className="max-w-2xl text-xl font-bold">{ui[lang].donateClosed}</p>
        )}
      </Block>

      <Block title={c.upi} tone="sand">
        <div className="grid items-start gap-10 md:grid-cols-[18rem_1fr]">
          <div className="relative grid aspect-square w-full max-w-72 place-items-center overflow-hidden rounded-3xl bg-cream text-center">
            {site.upi.qr ? (
              <Image src={site.upi.qr.src} alt={site.upi.qr.alt[lang]} fill unoptimized className="object-contain p-4" />
            ) : (
              <PhotoPending label={c.qr} missing={missing} />
            )}
          </div>
          <div>
            <FactList lang={lang} rows={[{ label: c.upiName, value: site.upi.name }, { label: c.upiId, value: site.upi.id }]} />
            <div className="mt-5 rounded-3xl bg-sindoor p-6 text-cream">
              <h3 className="text-2xl">{c.beware}</h3>
              <p className="mt-2">{c.bewareText}</p>
            </div>
          </div>
        </div>
      </Block>

      <Block title={c.bank}>
        <div className="max-w-3xl">
          <FactList
            lang={lang}
            rows={[
              { label: c.account, value: site.bank.accountName },
              { label: c.number, value: site.bank.accountNumber },
              { label: c.ifsc, value: site.bank.ifsc },
              { label: c.branch, value: site.bank.branch?.[lang] },
            ]}
          />
        </div>
      </Block>

      <Block title={c.receipt} tone="sand">
        <p className="max-w-2xl">{c.receiptText}</p>
        <p className="mt-3 max-w-2xl">{c.taxNote}</p>
        <div className="mt-4 flex flex-wrap gap-x-10 text-sindoor">
          <a href={href(lang, "transparency")} className="more">{c.accounts}</a>
          <a href={href(lang, "refund")} className="more">{c.refund}</a>
        </div>
      </Block>
    </Shell>
  );
}
