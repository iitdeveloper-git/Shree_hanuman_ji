"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Chant } from "../content/sound";
import { openingBells, RATE } from "../lib/templeSound";

const KEY = "temple-sound";
const VOLUME = 0.4;

let ctx: AudioContext | null = null;
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};
const isPlaying = () => ctx?.state === "running";

const wanted = () => {
  try {
    return sessionStorage.getItem(KEY) === "on";
  } catch {
    return false; // storage blocked: the sound just does not carry over
  }
};
const remember = (on: boolean) => {
  try {
    sessionStorage.setItem(KEY, on ? "on" : "off");
  } catch {}
};

let loaded: "none" | "loading" | "ready" = "none";

/** Downloaded only once sound is really on, so silent visitors never pay for it. */
async function startChant(ctx: AudioContext, chant: Chant) {
  if (loaded !== "none") return;
  loaded = "loading";
  try {
    const res = await fetch(chant.src);
    if (!res.ok) throw new Error(`${chant.src}: ${res.status}`);
    const buffer = await ctx.decodeAudioData(await res.arrayBuffer());
    const source = new AudioBufferSourceNode(ctx, {
      buffer,
      loop: true,
      loopStart: chant.start,
      loopEnd: chant.start + chant.length,
    });
    const gain = new GainNode(ctx, { gain: 0 });
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + 6);
    source.connect(gain).connect(ctx.destination);
    source.start(0, chant.start);
    loaded = "ready";
  } catch {
    loaded = "none"; // the button goes back to "off"; the next tap tries again
    void ctx.suspend();
  }
}

function ringBells(ctx: AudioContext) {
  const samples = openingBells();
  const buffer = ctx.createBuffer(1, samples.length, RATE);
  buffer.copyToChannel(samples, 0);
  const source = new AudioBufferSourceNode(ctx, { buffer });
  source.connect(new GainNode(ctx, { gain: 0.35 })).connect(ctx.destination);
  source.start();
}

/** The browser may refuse until the visitor has tapped; the button then shows "off". */
function start(chant: Chant, bells = false) {
  const audio = (ctx ??= new AudioContext());
  audio.onstatechange = () => {
    if (audio.state === "running") void startChant(audio, chant);
    listeners.forEach((fn) => fn());
  };
  if (audio.state === "running") void startChant(audio, chant);
  else void audio.resume().catch(() => {});
  if (bells) ringBells(audio);
}

/** Sound on/off button. Also starts the sound chosen on the intro. */
export function SoundToggle({ on, off, chant }: { on: string; off: string; chant: Chant }) {
  const playing = useSyncExternalStore(subscribe, isPlaying, () => false);

  useEffect(() => {
    const intro = document.getElementById("intro") as HTMLDialogElement | null;
    const enter = () => {
      remember(true);
      start(chant, true);
    };
    // "submit" fires inside the tap itself, which Safari needs to allow sound.
    const onSubmit = (e: SubmitEvent) => {
      if ((e.submitter as HTMLButtonElement | null)?.value === "sound") enter();
    };
    const onVisibility = () => {
      if (document.hidden) void ctx?.suspend();
      else if (ctx && wanted()) void ctx.resume().catch(() => {});
    };
    if (intro?.returnValue === "sound" && !ctx) enter(); // tapped before this script loaded
    else if (wanted()) start(chant);
    intro?.addEventListener("submit", onSubmit);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      intro?.removeEventListener("submit", onSubmit);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [chant]);

  const label = playing ? off : on;
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        remember(!playing);
        if (playing) void ctx?.suspend();
        else start(chant);
      }}
      className="relative grid size-12 shrink-0 min-[87.5rem]:absolute min-[87.5rem]:right-4 cursor-pointer place-items-center rounded-full text-gold"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor" />
        <path d={playing ? "M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" : "M16 9.500l5 5M21 9.500l-5 5"} />
      </svg>
      {/* While the chant plays, the name of Ram drifts out of the speaker. */}
      {playing && (
        <span lang="hi" aria-hidden="true" className="ram-naam">
          {[0, 1, 2, 3].map((i) => (
            <span key={i}>राम</span>
          ))}
        </span>
      )}
    </button>
  );
}
