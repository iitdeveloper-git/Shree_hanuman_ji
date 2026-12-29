"use client";

import { useSyncExternalStore } from "react";
import type { Site } from "../content/site";
import { ui } from "../content/ui";
import type { Lang } from "../lib/i18n";
import { formatDate, formatTime, todaySchedule } from "../lib/schedule";
import { Missing } from "./Missing";

const MINUTE = 60_000;
const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
};
const currentMinute = () => Math.floor(Date.now() / MINUTE);

/**
 * Pages are cached, so "today" is worked out in the visitor's browser, always
 * in Indian time. Before that runs, the regular timings show without a date.
 */
export function TodayTimings({ timings, lang }: { timings: Site["timings"]; lang: Lang }) {
  const t = ui[lang];
  const minute = useSyncExternalStore(subscribe, currentMinute, () => null);
  const now = minute === null ? null : new Date(minute * MINUTE);
  const today = now
    ? todaySchedule(timings, now)
    : { schedule: timings.regular, changesUnknown: false, nextAarti: -1 };
  const { schedule } = today;
  const row = "flex flex-wrap items-baseline justify-between gap-x-4 border-t border-brown/25 py-2";

  return (
    <div>
      <h2 className="text-[1.625rem]">{t.today}</h2>
      <p className="min-h-[1.75em] font-bold text-sindoor">{now && formatDate(now, lang)}</p>
      <dl className="mt-2">
        <div className={row}>
          <dt>{t.darshan}</dt>
          <dd className="font-bold">
            {schedule ? (
              schedule.darshan.map((d) => (
                <span key={d.open} className="block">
                  {formatTime(d.open, lang)} {t.to} {formatTime(d.close, lang)}
                </span>
              ))
            ) : (
              <Missing lang={lang} />
            )}
          </dd>
        </div>
        {schedule ? (
          schedule.aartis.map((a, i) => (
            <div key={a.time} className={row}>
              <dt>
                {a.name[lang]}
                {i === today.nextAarti && (
                  <span className="ms-2 rounded-full bg-sindoor px-3 text-cream">{t.next}</span>
                )}
              </dt>
              <dd className="font-bold">{formatTime(a.time, lang)}</dd>
            </div>
          ))
        ) : (
          <>
            <div className={row}>
              <dt>{t.aarti}</dt>
              <dd><Missing lang={lang} /></dd>
            </div>
            <div className={row}>
              <dt>{t.tueSat}</dt>
              <dd><Missing lang={lang} /></dd>
            </div>
          </>
        )}
      </dl>
      {schedule && today.changesUnknown && (
        <p className="border-t border-brown/25 py-2 font-semibold">{t.changesUnknown}</p>
      )}
    </div>
  );
}
