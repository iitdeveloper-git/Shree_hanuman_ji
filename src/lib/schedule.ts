import type { DaySchedule, Fact, Festival, Site, Time } from "../content/site";
import type { Lang } from "./i18n";

const TZ = "Asia/Kolkata";

export function nowInIndia(date: Date): { weekday: string; time: Time } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    weekday: get("weekday").toLowerCase(),
    time: `${get("hour")}:${get("minute")}`,
  };
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", {
    timeZone: TZ,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

export function formatTime(time: Time, lang: Lang): string {
  const [h, m] = time.split(":").map(Number);
  const clock = `${h % 12 || 12}:${String(m).padStart(2, "0")}`;
  if (lang === "en") return `${clock} ${h < 12 ? "am" : "pm"}`;
  const part =
    h < 4 ? "रात" : h < 12 ? "प्रातः" : h < 16 ? "दोपहर" : h < 20 ? "सायं" : "रात";
  return `${part} ${clock}`;
}

/**
 * Today's timings in India. On Tuesday and Saturday, `changesUnknown` is true
 * until the trust confirms those days, so we never present the ordinary
 * timings as certain.
 */
export function todaySchedule(
  timings: Site["timings"],
  date: Date,
): { schedule: Fact<DaySchedule>; changesUnknown: boolean; nextAarti: number } {
  const { weekday, time } = nowInIndia(date);
  const override =
    weekday === "tuesday" || weekday === "saturday" ? timings[weekday] : "regular";
  const schedule =
    override === null || override === "regular" ? timings.regular : override;
  return {
    schedule,
    changesUnknown: override === null,
    nextAarti: schedule ? schedule.aartis.findIndex((a) => a.time >= time) : -1,
  };
}

/** Whole days from today in India to a "YYYY-MM-DD" date. */
export function daysUntil(isoDate: string, now: Date): number {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(now);
  return Math.round((Date.parse(isoDate) - Date.parse(today)) / 86_400_000);
}

/** Festivals from today onwards, soonest first. */
export function upcoming(festivals: Fact<Festival[]>, now: Date): Festival[] {
  return (festivals ?? [])
    .filter((f) => daysUntil(f.date, now) >= 0)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function formatFestivalDate(isoDate: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { dateStyle: "full", timeZone: "UTC" })
    .format(new Date(isoDate));
}
