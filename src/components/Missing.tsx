import { ui } from "../content/ui";
import type { Lang } from "../lib/i18n";

/** Marks a fact the trust has not supplied yet. */
export function Missing({ lang }: { lang: Lang }) {
  return <span className="whitespace-nowrap font-semibold">{ui[lang].missing}</span>;
}
