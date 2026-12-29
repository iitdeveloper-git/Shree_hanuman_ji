"use client";

import { useState } from "react";
import type { Lang } from "../lib/i18n";
import { ui } from "../content/ui";

const copy = {
  hi: {
    name: "आपका नाम", mobile: "मोबाइल नंबर", mobileHint: "10 अंक, जैसे 9XXXXXXXXX", topic: "किस बारे में", date: "किस तिथि के लिए (वैकल्पिक)", message: "आपका संदेश (वैकल्पिक)",
    whatsapp: "व्हाट्सऐप पर भेजें", email: "ईमेल से भेजें", note: "आपका संदेश आपके अपने व्हाट्सऐप या ईमेल में खुलेगा। इस वेबसाइट पर कुछ भी सहेजा नहीं जाता।",
    hello: "जय श्री राम। मैं मंदिर से कुछ पूछना चाहता/चाहती हूँ।", none: "मंदिर का व्हाट्सऐप नंबर और ईमेल:",
    preview: "यह नमूना है, इसलिए संदेश नहीं भेजा गया। असली नंबर जुड़ने पर यह संदेश खुलेगा:", opened: "आपका संदेश तैयार है। उसे भेजना न भूलें।",
  },
  en: {
    name: "Your name", mobile: "Mobile number", mobileHint: "10 digits, such as 9XXXXXXXXX", topic: "What is it about?", date: "For which date (optional)", message: "Your message (optional)",
    whatsapp: "Send on WhatsApp", email: "Send by email", note: "Your message opens in your own WhatsApp or email. Nothing is saved on this website.",
    hello: "Jai Shree Ram. I have a question for the temple.", none: "The temple's WhatsApp number and email:",
    preview: "This is a sample, so nothing was sent. Once the real number is added, this message will open:", opened: "Your message is ready. Remember to press send.",
  },
};

/** Writes the visitor's message into their own WhatsApp or email app. */
export function EnquiryForm({
  lang, topics, withDate = false, whatsapp, email, preview,
}: {
  lang: Lang;
  topics: string[];
  withDate?: boolean;
  whatsapp: string | null;
  email: string | null;
  preview: boolean;
}) {
  const c = copy[lang];
  const [status, setStatus] = useState<{ text: string; message?: string } | null>(null);

  if (!whatsapp && !email) return <p>{c.none} <strong>{ui[lang].missing}</strong></p>;

  return (
    <form
      className="grid max-w-3xl gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const get = (key: string) => String(data.get(key) ?? "").trim();
        const line = (label: string, value: string) => (value ? `${label}: ${value}` : "");
        const message = [
          c.hello, line(c.name, get("name")), line(c.mobile, get("mobile")), line(c.topic.replace("?", ""), get("topic")),
          line(c.date.replace(/ \(.*/, ""), get("date")), get("message"),
        ].filter(Boolean).join("\n");
        if (preview) return setStatus({ text: c.preview, message });
        const via = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
        if (whatsapp && via?.value !== "email") {
          window.open(`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
        } else {
          location.href = `mailto:${email}?subject=${encodeURIComponent(get("topic"))}&body=${encodeURIComponent(message)}`;
        }
        setStatus({ text: c.opened });
      }}
    >
      <label className="field">
        {c.name}
        <input name="name" required autoComplete="name" maxLength={80} />
      </label>
      <label className="field">
        {c.mobile}
        <input name="mobile" required type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" title={c.mobileHint} aria-describedby="mobile-hint" />
        <span id="mobile-hint" className="font-normal">{c.mobileHint}</span>
      </label>
      <label className="field">
        {c.topic}
        <select name="topic" required>
          {topics.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </label>
      {withDate && (
        <label className="field">
          {c.date}
          <input name="date" type="date" />
        </label>
      )}
      <label className="field sm:col-span-2">
        {c.message}
        <textarea name="message" rows={4} maxLength={800} />
      </label>
      <p className="sm:col-span-2">{c.note}</p>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        {whatsapp && <button value="whatsapp" className="btn cursor-pointer bg-sindoor text-cream hover:bg-brown">{c.whatsapp}</button>}
        {email && <button value="email" className="btn cursor-pointer border-2 border-sindoor text-sindoor hover:bg-cream">{c.email}</button>}
      </div>
      <div role="status" className="sm:col-span-2">
        {status && (
          <div className="rounded-3xl bg-brown p-6 text-cream">
            <p className="font-bold">{status.text}</p>
            {status.message && <p className="mt-2 whitespace-pre-line">{status.message}</p>}
          </div>
        )}
      </div>
    </form>
  );
}
