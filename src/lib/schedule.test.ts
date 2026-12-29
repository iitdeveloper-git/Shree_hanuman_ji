import assert from "node:assert/strict";
import test from "node:test";
import type { DaySchedule } from "../content/site.ts";
import { daysUntil, formatTime, nowInIndia, todaySchedule, upcoming } from "./schedule.ts";

// Made-up values for tests only; not the temple's timings.
const day = (...times: string[]): DaySchedule => ({
  darshan: [],
  aartis: times.map((time) => ({ name: { hi: "क", en: "a" }, time })),
});
const regular = day("05:00", "19:00");
const tuesday = day("04:00", "20:00");
const tue = new Date("2026-12-29T06:30:00Z"); // Tuesday 12:00 IST
const wed = new Date("2026-12-30T06:30:00Z");

test("uses the Indian day, not the visitor's", () => {
  // Monday 19:00 UTC is already Tuesday 00:30 in India.
  assert.deepEqual(nowInIndia(new Date("2026-12-28T19:00:00Z")), {
    weekday: "tuesday",
    time: "00:30",
  });
});

test("Tuesday override applies on Tuesday only", () => {
  const t = { regular, tuesday, saturday: null };
  assert.equal(todaySchedule(t, tue).schedule, tuesday);
  assert.equal(todaySchedule(t, wed).schedule, regular);
});

test("unconfirmed Tuesday falls back but is flagged", () => {
  const r = todaySchedule({ regular, tuesday: null, saturday: null }, tue);
  assert.equal(r.schedule, regular);
  assert.equal(r.changesUnknown, true);
});

test("confirmed-regular Tuesday is not flagged", () => {
  const r = todaySchedule({ regular, tuesday: "regular", saturday: null }, tue);
  assert.equal(r.schedule, regular);
  assert.equal(r.changesUnknown, false);
});

test("next aarti, and none left at night", () => {
  const t = { regular, tuesday, saturday: null };
  assert.equal(todaySchedule(t, wed).nextAarti, 1);
  assert.equal(todaySchedule(t, new Date("2026-12-30T16:00:00Z")).nextAarti, -1);
});

test("missing timings stay missing", () => {
  const r = todaySchedule({ regular: null, tuesday: null, saturday: null }, wed);
  assert.equal(r.schedule, null);
});

test("formats times in both languages", () => {
  assert.equal(formatTime("05:05", "hi"), "प्रातः 5:05");
  assert.equal(formatTime("19:00", "hi"), "सायं 7:00");
  assert.equal(formatTime("12:00", "en"), "12:00 pm");
  assert.equal(formatTime("00:30", "en"), "12:30 am");
});

test("festival countdown uses the Indian date", () => {
  // 20:00 UTC on the 1st is already the 2nd in India.
  assert.equal(daysUntil("2027-02-02", new Date("2027-02-01T20:00:00Z")), 0);
  assert.equal(daysUntil("2027-02-02", new Date("2027-02-01T10:00:00Z")), 1);
  assert.equal(daysUntil("2027-02-02", new Date("2027-02-03T10:00:00Z")), -1);
});

test("upcoming: drops festivals that have passed, keeps today's, soonest first", () => {
  const on = (date: string) => ({ name: { hi: date, en: date }, date, details: null, photo: null });
  const list = [on("2027-05-01"), on("2026-12-28"), on("2026-12-29")];
  assert.deepEqual(upcoming(list, tue).map((f) => f.date), ["2026-12-29", "2027-05-01"]);
  assert.deepEqual(upcoming(null, tue), []);
});
