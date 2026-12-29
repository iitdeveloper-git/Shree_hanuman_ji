import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { IS_LIVE, isLang, LANGS, SITE_URL } from "@/lib/i18n";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: IS_LIVE ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#8E1B12" };

// Any other path gets app/global-not-found.tsx with a real 404 status.
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  return (
    <html lang={isLang(lang) ? lang : "hi"} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
