/**
 * Every fact about the temple and trust shown on the site.
 *
 * RULE: `null` means "the trust has not given us this yet" and is displayed as
 * [To be added]. Never fill a value by guessing. When the CMS is built, only
 * getSite() changes; the pages keep the same shape.
 */
import { IS_LIVE, type Lang } from "../lib/i18n";
import { sampleBhandaraPhoto, sampleContent } from "./sample";

export type Text = Record<Lang, string>;
export type Fact<T> = T | null;

/** 24-hour "HH:MM", Indian Standard Time. */
export type Time = string;
export type DaySchedule = {
  darshan: { open: Time; close: Time }[];
  aartis: { name: Text; time: Time }[];
};
/** "regular" = the trust has confirmed that this day has no changes. */
export type DayOverride = DaySchedule | "regular";

export type Photo = {
  src: string;
  alt: Text;
  /** CSS object-position, so a round crop never cuts the face. */
  focus?: string;
  /** Same, for the phone hero, where the top of the circle is cut off. */
  focusMobile?: string;
  /** Shown under the gallery when the licence requires it. */
  credit?: { by: string; license: string; url: string };
};

export type Festival = { name: Text; date: string; details: Fact<Text>; photo: Fact<Photo> };

export type Site = {
  /** True while any sample content is showing. */
  isSample: boolean;
  name: Text;
  trust: { name: Fact<Text>; registrationNumber: Fact<string> };
  murtiPhoto: Fact<Photo>;
  address: Fact<Text>;
  mapsUrl: Fact<string>;
  mapsEmbedUrl: Fact<string>;
  phone: Fact<string>;
  whatsapp: Fact<string>;
  email: Fact<string>;
  /** `url` is only set for accounts the trust has confirmed as its own. */
  social: { name: Text; handle: Fact<string>; url: Fact<string> }[];
  timings: {
    regular: Fact<DaySchedule>;
    tuesday: Fact<DayOverride>;
    saturday: Fact<DayOverride>;
  };
  notice: Fact<Text>;
  shortHistory: Fact<Text>;
  trustees: Fact<{ name: Text; post: Text; photo: Fact<Photo>; bio: Fact<Text>; term: Fact<Text> }[]>;
  chairmanMessage: Fact<{ text: Text; name: Text; photo: Fact<Photo> }>;
  committees: Fact<{ name: Text; work: Text; members: Text[] }[]>;
  pastTrustees: Fact<{ name: Text; post: Text; term: Text }[]>;
  /** Full history as approved by the trust, one entry per paragraph. */
  history: Fact<Text[]>;
  meaning: { dhal: Fact<Text>; talwar: Fact<Text> };
  timeline: Fact<{ year: string; text: Text }[]>;
  rules: Fact<Text[]>;
  reach: { train: Fact<Text>; bus: Fact<Text>; road: Fact<Text> };
  parking: Fact<Text>;
  accessibility: Fact<Text>;
  pujas: Fact<{ name: Text; details: Text; offering: Fact<Text> }[]>;
  bhandara: { title: Text; summary: Text; timing: Fact<Text>; photo: Fact<Photo> };
  historyPhoto: Fact<Photo>;
  sevas: { id: string; title: Text; summary: Fact<Text>; photo: Fact<Photo> }[];
  /** Any order; pages sort them and drop the ones that have passed. */
  festivals: Fact<Festival[]>;
  /** youtube-nocookie.com/embed/... address. While null, live darshan is hidden. */
  liveEmbedUrl: Fact<string>;
  documents: { id: string; title: Text; files: Fact<{ title: Text; url: string }[]> }[];
  /** How donations were spent, from the audited accounts. */
  spending: Fact<{ year: string; items: { name: Text; percent: number }[] }>;
  tax: { pan: Fact<string>; approvalNumber: Fact<string>; validity: Fact<Text> };
  /** Only as verified in writing by the treasurer. */
  bank: { accountName: Fact<string>; accountNumber: Fact<string>; ifsc: Fact<string>; branch: Fact<Text> };
  upi: { name: Fact<string>; id: Fact<string>; qr: Fact<Photo> };
  /** Refund decisions and approval of the policy pages' wording. */
  policies: { approvedOn: Fact<string>; refundDays: Fact<number> };
  gallery: Fact<Photo[]>;
};

const site: Site = {
  isSample: false,
  name: {
    hi: "श्री ढाल तलवार वाले हनुमान जी",
    en: "Shree Dhal Talwar Wale Hanuman Ji",
  },
  trust: { name: null, registrationNumber: null },
  murtiPhoto: null,
  address: null,
  mapsUrl: null,
  mapsEmbedUrl: null,
  phone: null,
  whatsapp: null,
  email: null,
  social: [
    { name: { hi: "फ़ेसबुक", en: "Facebook" }, handle: null, url: null },
    { name: { hi: "इंस्टाग्राम", en: "Instagram" }, handle: null, url: null },
    { name: { hi: "यूट्यूब", en: "YouTube" }, handle: null, url: null },
  ],
  timings: { regular: null, tuesday: null, saturday: null },
  notice: null,
  shortHistory: null,
  historyPhoto: null,
  trustees: null,
  chairmanMessage: null,
  committees: null,
  pastTrustees: null,
  history: null,
  meaning: { dhal: null, talwar: null },
  timeline: null,
  rules: null,
  reach: { train: null, bus: null, road: null },
  parking: null,
  accessibility: null,
  pujas: null,
  // Confirmed 29 December 2026: the bhandara runs every day of the year.
  bhandara: {
    title: { hi: "नित्य भंडारा", en: "Daily bhandara" },
    summary: {
      hi: "मंदिर में साल के 365 दिन, हर रोज़ भंडारा होता है।",
      en: "The temple holds a bhandara every day, 365 days a year.",
    },
    timing: null,
    photo: null,
  },
  // Titles come from the brief. The trust must confirm which of these it runs.
  sevas: [
    { id: "gaushala", title: { hi: "गौशाला", en: "Gaushala" }, summary: null, photo: null },
    { id: "education", title: { hi: "शिक्षा", en: "Education" }, summary: null, photo: null },
    { id: "medical", title: { hi: "चिकित्सा", en: "Medical help" }, summary: null, photo: null },
  ],
  festivals: null,
  gallery: null,
  liveEmbedUrl: null,
  documents: [
    { id: "deed", title: { hi: "ट्रस्ट डीड", en: "Trust deed" }, files: null },
    { id: "registration", title: { hi: "पंजीकरण प्रमाणपत्र", en: "Registration certificate" }, files: null },
    { id: "reports", title: { hi: "वार्षिक रिपोर्ट", en: "Annual reports" }, files: null },
    { id: "accounts", title: { hi: "ऑडिट किए हुए खाते", en: "Audited accounts" }, files: null },
  ],
  spending: null,
  tax: { pan: null, approvalNumber: null, validity: null },
  bank: { accountName: null, accountNumber: null, ifsc: null, branch: null },
  upi: { name: null, id: null, qr: null },
  policies: { approvedOn: null, refundDays: null },
};

export async function getSite(): Promise<Site> {
  return IS_LIVE
    ? site
    : {
        ...site,
        ...sampleContent,
        bhandara: { ...site.bhandara, photo: sampleBhandaraPhoto },
        isSample: true,
      };
}
