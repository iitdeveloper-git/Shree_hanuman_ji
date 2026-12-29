/**
 * DRAFT policies. They describe what this website does today, so update them
 * with the site (payment gateway, admin, new embeds). Not legal advice: the
 * trust, and its CA or lawyer, must approve them. Then set policies.approvedOn.
 */
import type { Lang } from "../lib/i18n";
import type { Site, Text } from "./site";
import { ui } from "./ui";

export type PolicySlug = "privacy" | "terms" | "refund";
type Section = { title: string; points: string[] };
type Policy = { lead: Text; sections: (site: Site, lang: Lang) => Section[] };

export const policies: Record<PolicySlug, Policy> = {
  privacy: {
    lead: {
      hi: "यह वेबसाइट आपकी कौन-सी जानकारी लेती है और उसका क्या होता है।",
      en: "What information this website takes from you, and what happens to it.",
    },
    sections: (site, lang) =>
      lang === "hi"
        ? [
            { title: "वेबसाइट देखते समय", points: [
              "यह वेबसाइट विज्ञापन या आपकी गतिविधि पर नज़र रखने वाली कुकी नहीं लगाती।",
              "आपने ध्वनि चालू रखी है या नहीं और शुरुआती घंटी वाला पृष्ठ देख लिया है या नहीं, इतना ही आपके ब्राउज़र में रहता है। टैब बंद करते ही यह मिट जाता है।",
              "वेबसाइट चलाने वाला सर्वर सुरक्षा के लिए आईपी पता जैसी सामान्य जानकारी दर्ज कर सकता है।",
            ] },
            { title: "जब आप हमें लिखते हैं", points: [
              "पूछताछ का फ़ॉर्म आपका संदेश आपके अपने व्हाट्सऐप या ईमेल में खोलता है। भेजना या न भेजना आपके हाथ में है।",
              "फ़ॉर्म में लिखी जानकारी इस वेबसाइट पर सहेजी नहीं जाती। भेजने के बाद वह व्हाट्सऐप या आपकी ईमेल सेवा के नियमों के अनुसार मंदिर तक पहुँचती है।",
            ] },
            { title: "दान", points: [
              "इस वेबसाइट पर ऑनलाइन भुगतान अभी शुरू नहीं हुआ है, इसलिए यहाँ दानदाता की जानकारी नहीं ली जाती।",
              "भुगतान शुरू होने से पहले यह नीति बदली जाएगी और उसमें लिखा होगा कि कौन-सी जानकारी क्यों ली जाती है और कितने समय तक रखी जाती है।",
            ] },
            { title: "दूसरी वेबसाइटें", points: ["गूगल मैप, यूट्यूब, व्हाट्सऐप और सोशल मीडिया पर उनकी अपनी गोपनीयता नीति लागू होती है।"] },
            { title: "आपकी जानकारी पर आपका अधिकार", points: [`आपने मंदिर को जो जानकारी भेजी है, उसे देखने, सुधारने या हटाने के लिए लिखें: ${site.email ?? ui.hi.missing}`] },
          ]
        : [
            { title: "When you browse", points: [
              "This website does not set advertising or tracking cookies.",
              "Your browser remembers only whether you turned the sound on and whether you have seen the opening bell page. This is erased when you close the tab.",
              "The server that runs the website may log ordinary technical details, such as IP addresses, for security.",
            ] },
            { title: "When you write to us", points: [
              "The enquiry form opens your message in your own WhatsApp or email. You decide whether to send it.",
              "What you type in the form is not saved on this website. Once you send it, it reaches the temple under the terms of WhatsApp or your email service.",
            ] },
            { title: "Donations", points: [
              "Online payment has not started on this website, so no donor details are collected here.",
              "Before it starts, this policy will be updated to say what is collected, why, and how long it is kept.",
            ] },
            { title: "Other websites", points: ["Google Maps, YouTube, WhatsApp and social media follow their own privacy policies."] },
            { title: "Your rights over your information", points: [`To see, correct or delete information you have sent to the temple, write to: ${site.email ?? ui.en.missing}`] },
          ],
  },
  terms: {
    lead: { hi: "इस वेबसाइट के उपयोग से जुड़ी ज़रूरी बातें।", en: "What to know when you use this website." },
    sections: (site, lang) =>
      lang === "hi"
        ? [
            { title: "समय और कार्यक्रम", points: ["दर्शन, आरती और उत्सव का समय बदल सकता है। दूर से आ रहे हों तो निकलने से पहले मंदिर से पुष्टि कर लें।"] },
            { title: "पूजा और सेवा की पूछताछ", points: ["फ़ॉर्म से भेजा गया संदेश पूछताछ है, बुकिंग नहीं। मंदिर की पुष्टि के बाद ही तिथि पक्की मानी जाए।"] },
            { title: "दान", points: ["दान केवल इस वेबसाइट के दान पृष्ठ पर दिए आधिकारिक माध्यमों से करें।", "किसी व्यक्ति के निजी खाते या अनजान क्यूआर कोड में पैसे न भेजें।"] },
            { title: "फ़ोटो और लेख", points: ["वेबसाइट के फ़ोटो और लेख उनके अधिकार रखने वालों के हैं। दूसरी जगह इस्तेमाल करने से पहले अनुमति लें।"] },
            { title: "वेबसाइट कौन चलाता है", points: [`ट्रस्ट: ${site.trust.name?.hi ?? ui.hi.missing}`, `पंजीकरण संख्या: ${site.trust.registrationNumber ?? ui.hi.missing}`] },
          ]
        : [
            { title: "Timings and programmes", points: ["Darshan, aarti and festival timings can change. If you are travelling far, please confirm with the temple before you leave."] },
            { title: "Puja and seva enquiries", points: ["A message sent from the form is an enquiry, not a booking. A date is fixed only when the temple confirms it."] },
            { title: "Donations", points: ["Please donate only through the official channels listed on this website's Donate page.", "Do not send money to a personal account or an unknown QR code."] },
            { title: "Photos and writing", points: ["Photos and text on this website belong to their respective owners. Ask before using them elsewhere."] },
            { title: "Who runs this website", points: [`Trust: ${site.trust.name?.en ?? ui.en.missing}`, `Registration number: ${site.trust.registrationNumber ?? ui.en.missing}`] },
          ],
  },
  refund: {
    lead: { hi: "भूल से हुए दान या दो बार कटे पैसे के लिए क्या करें।", en: "What to do about a mistaken donation or a double payment." },
    sections: (site, lang) => {
      const days = site.policies.refundDays ?? ui[lang].missing;
      const email = site.email ?? ui[lang].missing;
      return lang === "hi"
        ? [
            { title: "कब लिखें", points: ["एक ही दान के पैसे दो बार कट गए हों।", "भूल से ग़लत राशि चली गई हो।", "पैसे कट गए हों, पर रसीद न मिली हो।"] },
            { title: "कितने दिन में बताएँ", points: [`दान की तिथि से इतने दिन के भीतर: ${days}`] },
            { title: "क्या भेजें", points: ["आपका नाम और मोबाइल नंबर", "दान की तिथि और राशि", "भुगतान की संदर्भ संख्या या यूटीआर", `यहाँ लिखें: ${email}`, "अपना कार्ड नंबर, पिन या ओटीपी कभी न भेजें। मंदिर इन्हें नहीं माँगता।"] },
            { title: "पैसे कैसे लौटेंगे", points: [`स्वीकृत राशि लौटाने का तरीक़ा और समय: ${ui.hi.missing}`, `जिस दान की कर रसीद बन चुकी है, उसका नियम: ${ui.hi.missing}`] },
          ]
        : [
            { title: "When to write to us", points: ["The same donation was charged twice.", "You sent the wrong amount by mistake.", "Money was deducted but you did not get a receipt."] },
            { title: "How soon to tell us", points: [`Within this many days of the donation: ${days}`] },
            { title: "What to send", points: ["Your name and mobile number", "The date and amount of the donation", "The payment reference number or UTR", `Write to: ${email}`, "Never send your card number, PIN or OTP. The temple does not ask for them."] },
            { title: "How money is returned", points: [`How and when an approved amount is returned: ${ui.en.missing}`, `The rule for a donation that already has a tax receipt: ${ui.en.missing}`] },
          ];
    },
  },
};
