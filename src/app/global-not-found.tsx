import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = { title: "पृष्ठ नहीं मिला | Page not found" };

/** Bilingual on purpose: the language of a bad link is unknown. No deity image. */
export default function NotFound() {
  return (
    <html lang="hi" className={fontVariables}>
    <body>
    <main className="wrap grid min-h-dvh content-center gap-10 py-16 text-center">
      <div>
        <h1 className="title text-sindoor">यह पृष्ठ नहीं मिला</h1>
        <p className="mb-5 mt-2">हो सकता है लिंक पुराना हो या ग़लत लिखा गया हो।</p>
        <Link href="/" className="btn bg-sindoor text-cream">मुख्य पृष्ठ पर जाएँ</Link>
      </div>
      <div lang="en">
        <h2 className="text-2xl text-sindoor">Page not found</h2>
        <p className="mb-5 mt-2">The link may be old or mistyped.</p>
        <Link href="/en" className="btn border-2 border-sindoor text-sindoor">Go to the English homepage</Link>
      </div>
    </main>
    </body>
    </html>
  );
}
