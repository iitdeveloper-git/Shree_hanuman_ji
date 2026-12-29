/**
 * SAMPLE CONTENT, NOT FACTS. Shown only while SITE_LIVE is not "1", so the
 * trust can judge the design. The live site never reads this file.
 * Photos are of other temples, from Wikimedia Commons; credits are required.
 */
import type { Photo, Site } from "./site";

const commons = "https://commons.wikimedia.org/wiki/File:";
const photo = (
  file: string, hi: string, en: string, by: string, license: string, page: string, focus?: string, focusMobile?: string,
): Photo => ({
  src: `/sample/${file}.jpg`,
  alt: { hi: `नमूना फ़ोटो: ${hi}`, en: `Sample photo: ${en}` },
  credit: { by, license, url: commons + page },
  focus,
  focusMobile,
});

const spires = photo("spires", "मंदिर के शिखर", "temple spires", "Rod Waddington from Kergunyah, Australia", "CC BY-SA 2.0", "Hindu_Temple,_Pushkar_(7438731182).jpg");
const lamps = photo("lamps", "आरती के दीप", "aarti lamps", "Sujay25", "CC BY-SA 4.0", "Ganga_aarti_with_lamp_vase_at_Dasaswamedh_Ghat,_Varanasi_01.jpg");
const cows = photo("cows", "गायें", "cows", "Nanditha Gogate, WELL Labs", "CC BY-SA 4.0", "Cattle_near_a_field_in_Raichur,_Karnataka.jpg");
const books = photo("books", "किताबें", "books", "Saiphani02", "CC BY-SA 4.0", "Adavi_Baapiraju_books_stack.jpg");
/** Stands in for a real bhandara photo; the bhandara text itself is real. */
export const sampleBhandaraPhoto = photo("puri", "पूरी और सब्ज़ी", "puri and sabzi", "Scott Dexter", "CC BY-SA 2.0", "Poori_puri_sabzi_dal_India.jpg");

const sampleBio = { hi: "नमूना पाठ: इनका संक्षिप्त परिचय यहाँ आएगा।", en: "Sample text: a short introduction will go here." };
const sampleTerm = { hi: "नमूना कार्यकाल", en: "Sample term" };

export const sampleContent: Partial<Site> = {
  trust: {
    name: { hi: "नमूना मंदिर ट्रस्ट", en: "Sample Temple Trust" },
    registrationNumber: "SAMPLE-0000",
  },
  murtiPhoto: photo("murti", "हनुमान जी की मूर्ति", "murti of Hanuman ji", "Rabs003", "CC BY-SA 4.0", "Hanuman_Idol,_Hanuman_Dhoka,_Kathmandu.JPG", "50% 42%", "50% 60%"),
  address: {
    hi: "123, नमूना मंदिर मार्ग, नमूना नगर, नमूना राज्य 000000",
    en: "123, Sample Mandir Marg, Sample Nagar, Sample State 000000",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=India",
  phone: "+91 00000 00000",
  whatsapp: "+91 00000 00000",
  email: "sample@example.com",
  social: [
    { name: { hi: "फ़ेसबुक", en: "Facebook" }, handle: "@sample_handle", url: null },
    { name: { hi: "इंस्टाग्राम", en: "Instagram" }, handle: "@sample_handle", url: null },
    { name: { hi: "यूट्यूब", en: "YouTube" }, handle: "@sample_handle", url: null },
  ],
  timings: {
    regular: {
      darshan: [{ open: "05:30", close: "12:00" }, { open: "16:00", close: "21:00" }],
      aartis: [
        { name: { hi: "प्रातः आरती", en: "Morning aarti" }, time: "06:00" },
        { name: { hi: "संध्या आरती", en: "Evening aarti" }, time: "19:00" },
      ],
    },
    tuesday: {
      darshan: [{ open: "04:30", close: "22:00" }],
      aartis: [
        { name: { hi: "प्रातः आरती", en: "Morning aarti" }, time: "05:00" },
        { name: { hi: "संध्या आरती", en: "Evening aarti" }, time: "19:30" },
      ],
    },
    saturday: "regular",
  },
  notice: {
    hi: "यह नमूना सूचना है। विशेष आरती, समय में बदलाव या ज़रूरी जानकारी यहाँ दिखेगी।",
    en: "This is a sample notice. Special aartis, timing changes and urgent news will appear here.",
  },
  historyPhoto: spires,
  shortHistory: {
    hi: "यह नमूना पाठ है। यहाँ मंदिर का संक्षिप्त इतिहास आएगा: मंदिर की स्थापना कब और कैसे हुई, इसका नाम ढाल और तलवार से कैसे जुड़ा, और आज यहाँ कौन-सी परंपराएँ निभाई जाती हैं। असली इतिहास ट्रस्ट की स्वीकृति के बाद ही लिखा जाएगा।",
    en: "This is sample text. A short history of the temple will go here: when and how it was founded, how its name came to include the dhal and talwar, and which traditions are followed today. The real history will be written only with the trust's approval.",
  },
  trustees: [
    { name: { hi: "नमूना नाम 1", en: "Sample Name 1" }, post: { hi: "अध्यक्ष", en: "Chairman" }, photo: null, bio: sampleBio, term: sampleTerm },
    { name: { hi: "नमूना नाम 2", en: "Sample Name 2" }, post: { hi: "सचिव", en: "Secretary" }, photo: null, bio: sampleBio, term: sampleTerm },
    { name: { hi: "नमूना नाम 3", en: "Sample Name 3" }, post: { hi: "कोषाध्यक्ष", en: "Treasurer" }, photo: null, bio: sampleBio, term: sampleTerm },
    { name: { hi: "नमूना नाम 4", en: "Sample Name 4" }, post: { hi: "न्यासी", en: "Trustee" }, photo: null, bio: sampleBio, term: sampleTerm },
  ],
  sevas: [
    { id: "gaushala", title: { hi: "गौशाला", en: "Gaushala" }, summary: { hi: "नमूना पाठ: गायों की देखभाल और चारे की व्यवस्था।", en: "Sample text: how the cows are cared for and fed." }, photo: cows },
    { id: "education", title: { hi: "शिक्षा", en: "Education" }, summary: { hi: "नमूना पाठ: विद्यार्थियों को मिलने वाली सहायता।", en: "Sample text: the support offered to students." }, photo: books },
    { id: "medical", title: { hi: "चिकित्सा", en: "Medical help" }, summary: { hi: "नमूना पाठ: स्वास्थ्य शिविर और दवाओं की सहायता।", en: "Sample text: health camps and help with medicines." }, photo: null },
  ],
  chairmanMessage: {
    text: {
      hi: "यह नमूना संदेश है। यहाँ अध्यक्ष जी भक्तों से अपनी बात अपने शब्दों में कहेंगे: मंदिर की सेवा का उद्देश्य, आगे की योजनाएँ और भक्तों के लिए निमंत्रण।",
      en: "This is a sample message. Here the chairman will speak to devotees in their own words: why the trust serves the temple, what it plans next, and an invitation to visit.",
    },
    name: { hi: "नमूना नाम 1", en: "Sample Name 1" },
    photo: null,
  },
  committees: [
    { name: { hi: "नमूना भंडारा समिति", en: "Sample bhandara committee" }, work: { hi: "नमूना पाठ: रोज़ के भंडारे की व्यवस्था।", en: "Sample text: runs the daily bhandara." }, members: [{ hi: "नमूना नाम 5", en: "Sample Name 5" }, { hi: "नमूना नाम 6", en: "Sample Name 6" }] },
    { name: { hi: "नमूना उत्सव समिति", en: "Sample festival committee" }, work: { hi: "नमूना पाठ: उत्सवों की तैयारी।", en: "Sample text: prepares the festivals." }, members: [{ hi: "नमूना नाम 7", en: "Sample Name 7" }, { hi: "नमूना नाम 8", en: "Sample Name 8" }] },
  ],
  pastTrustees: [
    { name: { hi: "नमूना नाम 9", en: "Sample Name 9" }, post: { hi: "अध्यक्ष", en: "Chairman" }, term: sampleTerm },
    { name: { hi: "नमूना नाम 10", en: "Sample Name 10" }, post: { hi: "सचिव", en: "Secretary" }, term: sampleTerm },
  ],
  history: [
    { hi: "यह नमूना पाठ है। पहला भाग: मंदिर की स्थापना कैसे हुई और इसमें किन लोगों का योगदान रहा।", en: "This is sample text. Part one: how the temple was founded and who helped build it." },
    { hi: "दूसरा भाग: समय के साथ मंदिर में क्या बदला, कौन-से निर्माण हुए और कौन-सी परंपराएँ जुड़ीं।", en: "Part two: how the temple changed over time, what was built and which traditions began." },
    { hi: "तीसरा भाग: आज का मंदिर और ट्रस्ट का काम। असली इतिहास ट्रस्ट की स्वीकृति के बाद ही लिखा जाएगा।", en: "Part three: the temple today and the work of the trust. The real history will be written only with the trust's approval." },
  ],
  meaning: {
    dhal: { hi: "नमूना पाठ: इस मंदिर में ढाल का क्या अर्थ माना जाता है, यह ट्रस्ट के शब्दों में यहाँ आएगा।", en: "Sample text: what the dhal means at this temple will go here, in the trust's words." },
    talwar: { hi: "नमूना पाठ: इस मंदिर में तलवार का क्या अर्थ माना जाता है, यह ट्रस्ट के शब्दों में यहाँ आएगा।", en: "Sample text: what the talwar means at this temple will go here, in the trust's words." },
  },
  timeline: ["हर पड़ाव का वर्ष और उसकी एक पंक्ति यहाँ आएगी।", "दूसरा पड़ाव, जैसे निर्माण या जीर्णोद्धार।", "तीसरा पड़ाव, जैसे ट्रस्ट का गठन।"].map((hi, i) => ({
    year: "0000",
    text: { hi: `नमूना पाठ: ${hi}`, en: `Sample text: ${["the year of each milestone and one line about it.", "a second milestone, such as building work.", "a third milestone, such as the forming of the trust."][i]}` },
  })),
  rules: [
    { hi: "नमूना नियम: जूते-चप्पल कहाँ रखें।", en: "Sample rule: where to leave shoes." },
    { hi: "नमूना नियम: गर्भगृह में फ़ोटो लेने की अनुमति है या नहीं।", en: "Sample rule: whether photos are allowed in the sanctum." },
    { hi: "नमूना नियम: प्रसाद और चढ़ावा कैसे दें।", en: "Sample rule: how to offer prasad." },
  ],
  reach: {
    train: { hi: "नमूना पाठ: सबसे पास का रेलवे स्टेशन और वहाँ से दूरी।", en: "Sample text: the nearest railway station and its distance." },
    bus: { hi: "नमूना पाठ: सबसे पास का बस स्टैंड और वहाँ से साधन।", en: "Sample text: the nearest bus stand and how to continue from there." },
    road: { hi: "नमूना पाठ: गाड़ी से आने का रास्ता और पहचान की जगह।", en: "Sample text: the route by car and a landmark to look for." },
  },
  parking: { hi: "नमूना पाठ: गाड़ी कहाँ लगाएँ और मंदिर वहाँ से कितनी दूर है।", en: "Sample text: where to park and how far the temple is from there." },
  accessibility: { hi: "नमूना पाठ: सीढ़ियाँ, रैंप, व्हीलचेयर और बुज़ुर्गों के बैठने की व्यवस्था।", en: "Sample text: steps, ramps, wheelchairs and seating for older visitors." },
  pujas: [
    { name: { hi: "नमूना पूजा 1", en: "Sample puja 1" }, details: { hi: "नमूना पाठ: पूजा का समय और उसमें क्या होता है।", en: "Sample text: when it is held and what it includes." }, offering: { hi: "₹000", en: "₹000" } },
    { name: { hi: "नमूना पूजा 2", en: "Sample puja 2" }, details: { hi: "नमूना पाठ: कितने दिन पहले बताना होगा।", en: "Sample text: how many days ahead to ask." }, offering: { hi: "₹000", en: "₹000" } },
    { name: { hi: "नमूना पूजा 3", en: "Sample puja 3" }, details: { hi: "नमूना पाठ: साथ में क्या लाना है।", en: "Sample text: what to bring." }, offering: null },
  ],
  festivals: [
    { name: { hi: "नमूना उत्सव 1", en: "Sample Festival 1" }, date: "2027-02-02", details: { hi: "नमूना पाठ: पूजा, आरती और भंडारे का कार्यक्रम यहाँ आएगा।", en: "Sample text: the programme for puja, aarti and bhandara will go here." }, photo: lamps },
    { name: { hi: "नमूना उत्सव 2", en: "Sample Festival 2" }, date: "2027-05-11", details: { hi: "नमूना पाठ: उत्सव का कार्यक्रम यहाँ आएगा।", en: "Sample text: the festival programme will go here." }, photo: null },
    { name: { hi: "नमूना उत्सव 3", en: "Sample Festival 3" }, date: "2027-09-14", details: null, photo: null },
  ],
  gallery: [
    photo("bell", "मंदिर की घंटी", "temple bell", "Ravi Kumar", "CC BY 3.0", "Brass_Temple_Bell_(24275541).jpeg"),
    lamps,
    photo("diya", "जलता हुआ दीया", "lit diya", "Wiki-uk", "CC BY-SA 3.0", "Aarti_close_up.jpg"),
    photo("steps", "मंदिर की सीढ़ियाँ", "temple steps", "Mahaveer Car Accessories", "CC BY-SA 4.0", "Nilkanth_Mahadev_Temple_Bhinmal_Rajasthan_India.jpg"),
    spires,
  ],
};
