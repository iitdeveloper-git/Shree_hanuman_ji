"use client";

import { useSyncExternalStore } from "react";
import { ui } from "../content/ui";
import type { Lang } from "../lib/i18n";
import { daysUntil } from "../lib/schedule";

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
};

/** Days until a festival, counted in Indian time. Hidden once it has passed. */
export function DaysLeft({ date, lang }: { date: string; lang: Lang }) {
  const t = ui[lang];
  const days = useSyncExternalStore(subscribe, () => daysUntil(date, new Date()), () => null);
  if (days === null || days < 0) return null;
  if (days === 0) return <p className="font-display text-4xl">{t.isToday}</p>;
  return (
    <p className="flex items-baseline gap-4">
      <span className="font-display text-[clamp(5rem,3rem+9vw,10rem)] leading-none">{days}</span>
      <span className="text-2xl font-bold">{days === 1 ? t.dayLeft : t.daysLeft}</span>
    </p>
  );
}
