import type { Text } from "./site";

/** The site's pages, in menu order. */
export const PAGES: {
  slug: string;
  label: Text;
  group: "main" | "policy";
  inHeader?: boolean;
}[] = [
  { slug: "", label: { hi: "मुख्य पृष्ठ", en: "Home" }, group: "main" },
  { slug: "darshan", label: { hi: "दर्शन और आरती", en: "Darshan and aarti" }, group: "main", inHeader: true },
  { slug: "about", label: { hi: "मंदिर परिचय", en: "About" }, group: "main", inHeader: true },
  { slug: "trustees", label: { hi: "न्यासी मंडल", en: "Trustees" }, group: "main", inHeader: true },
  { slug: "sevas", label: { hi: "सेवा और पूजा", en: "Sevas and puja" }, group: "main", inHeader: true },
  { slug: "events", label: { hi: "उत्सव", en: "Festivals" }, group: "main", inHeader: true },
  { slug: "gallery", label: { hi: "फ़ोटो और लाइव दर्शन", en: "Gallery and live darshan" }, group: "main" },
  { slug: "transparency", label: { hi: "पारदर्शिता", en: "Transparency" }, group: "main", inHeader: true },
  { slug: "donate", label: { hi: "दान करें", en: "Donate" }, group: "main" },
  { slug: "contact", label: { hi: "संपर्क", en: "Contact" }, group: "main" },
  { slug: "privacy", label: { hi: "गोपनीयता नीति", en: "Privacy policy" }, group: "policy" },
  { slug: "terms", label: { hi: "नियम और शर्तें", en: "Terms" }, group: "policy" },
  { slug: "refund", label: { hi: "दान वापसी नीति", en: "Refund policy" }, group: "policy" },
];
