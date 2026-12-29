"use client";

import { useState } from "react";
import type { Lang } from "../lib/i18n";

const AMOUNTS = [101, 501, 1100, 5100];
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const copy = {
  hi: {
    purpose: "किस काम के लिए", purposes: ["सामान्य", "भंडारा", "निर्माण", "गौशाला"], amount: "राशि", other: "दूसरी राशि", otherLabel: "राशि लिखें (₹)",
    details: "रसीद के लिए आपकी जानकारी", name: "पूरा नाम", mobile: "मोबाइल नंबर", mobileHint: "10 अंक, जैसे 9XXXXXXXXX", email: "ईमेल", address: "पता",
    tax: "मुझे कर छूट का प्रमाणपत्र चाहिए", pan: "पैन", panHint: "10 अक्षर, जैसे ABCDE1234F", total: "कुल दान", pay: "भुगतान के लिए आगे बढ़ें",
    preview: "यह फ़ॉर्म का नमूना है। कोई भुगतान नहीं हुआ और आपकी जानकारी कहीं भेजी या सहेजी नहीं गई।",
    before: "यह फ़ॉर्म अभी नमूना है। इससे कोई भुगतान नहीं होता।", secure: "कार्ड या यूपीआई की जानकारी इस वेबसाइट पर नहीं ली जाएगी। भुगतान सुरक्षित पेमेंट पेज पर होगा।",
  },
  en: {
    purpose: "What is it for?", purposes: ["General", "Bhandara", "Construction", "Gaushala"], amount: "Amount", other: "Other amount", otherLabel: "Enter amount (₹)",
    details: "Your details, for the receipt", name: "Full name", mobile: "Mobile number", mobileHint: "10 digits, such as 9XXXXXXXXX", email: "Email", address: "Address",
    tax: "I want a tax certificate", pan: "PAN", panHint: "10 characters, such as ABCDE1234F", total: "Your donation", pay: "Continue to payment",
    preview: "This form is a sample. No payment was made, and your details were not sent or saved anywhere.",
    before: "This form is only a sample for now. It cannot take a payment.", secure: "This website will not ask for card or UPI details. You will pay on a secure payment page.",
  },
};

/** Design preview. Nothing typed here leaves the page: there is no gateway yet. */
export function DonateForm({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const [choice, setChoice] = useState<number | "other">(501);
  const [custom, setCustom] = useState("");
  const [wantsTax, setWantsTax] = useState(false);
  const [done, setDone] = useState(false);
  const total = choice === "other" ? Number(custom) || 0 : choice;

  return (
    <form
      className="max-w-3xl space-y-9"
      onChange={() => setDone(false)}
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <p className="rounded-3xl bg-sand p-5 font-bold">{c.before}</p>
      <fieldset>
        <legend className="mb-3 font-display text-2xl">{c.purpose}</legend>
        <div className="flex flex-wrap gap-3">
          {c.purposes.map((p, i) => (
            <label key={p} className="chip">
              <input type="radio" name="purpose" value={p} defaultChecked={i === 0} />
              {p}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 font-display text-2xl">{c.amount}</legend>
        <div className="flex flex-wrap gap-3">
          {[...AMOUNTS, "other" as const].map((a) => (
            <label key={a} className="chip text-xl">
              <input type="radio" name="amount" value={a} checked={choice === a} onChange={() => setChoice(a)} />
              {a === "other" ? c.other : rupees(a)}
            </label>
          ))}
        </div>
        {choice === "other" && (
          <label className="field mt-4 max-w-xs">
            {c.otherLabel}
            <input type="number" inputMode="numeric" min={1} step={1} required value={custom} onChange={(e) => setCustom(e.target.value)} />
          </label>
        )}
      </fieldset>
      <fieldset>
        <legend className="mb-3 font-display text-2xl">{c.details}</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="field">
            {c.name}
            <input name="name" required autoComplete="name" maxLength={80} />
          </label>
          <label className="field">
            {c.mobile}
            <input name="mobile" required type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" title={c.mobileHint} aria-describedby="donor-mobile-hint" />
            <span id="donor-mobile-hint" className="font-normal">{c.mobileHint}</span>
          </label>
          <label className="field sm:col-span-2">
            {c.email}
            <input name="email" required type="email" autoComplete="email" />
          </label>
          <label className="field sm:col-span-2">
            {c.address}
            <textarea name="address" required rows={3} autoComplete="street-address" maxLength={300} />
          </label>
        </div>
        <label className="mt-4 flex min-h-12 cursor-pointer items-center gap-3 font-bold">
          <input type="checkbox" className="size-6 accent-sindoor" checked={wantsTax} onChange={(e) => setWantsTax(e.target.checked)} />
          {c.tax}
        </label>
        {wantsTax && (
          <label className="field mt-2 max-w-xs">
            {c.pan}
            <input name="pan" required autoComplete="off" autoCapitalize="characters" pattern="[A-Za-z]{5}[0-9]{4}[A-Za-z]" maxLength={10} title={c.panHint} aria-describedby="pan-hint" className="uppercase" />
            <span id="pan-hint" className="font-normal">{c.panHint}</span>
          </label>
        )}
      </fieldset>
      <div>
        <p className="text-xl" aria-live="polite">
          {c.total}: <strong className="font-display text-4xl font-normal text-sindoor">{rupees(total)}</strong>
        </p>
        <p className="mt-2">{c.secure}</p>
        <button className="btn mt-4 cursor-pointer bg-sindoor text-xl text-cream hover:bg-brown">{c.pay}</button>
        <p role="status" className={done ? "mt-4 rounded-3xl bg-brown p-6 font-bold text-cream" : ""}>{done && c.preview}</p>
      </div>
    </form>
  );
}
