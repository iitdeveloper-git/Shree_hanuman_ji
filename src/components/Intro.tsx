import Image from "next/image";
import { ui } from "../content/ui";
import type { Lang } from "../lib/i18n";

/** Runs as the HTML arrives, so the page never flashes before the entrance.
 *  Shown once per visit, and never to someone following a #link such as Directions. */
const OPEN = `(function(){var d=document.getElementById("intro"),s;
try{s=sessionStorage.getItem("intro-seen")}catch(e){}
if(s||location.hash||!d.showModal)return;
d.addEventListener("close",function(){try{sessionStorage.setItem("intro-seen","1")}catch(e){}});
d.showModal()})()`;

/** "जय श्री राम" and a brass bell to ring. A native dialog: it closes even before React
 *  loads, Esc works, and without JavaScript it never appears. SoundToggle starts the sound. */
export function Intro({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <>
      <dialog id="intro" className="intro" aria-label="जय श्री राम" suppressHydrationWarning>
        <form method="dialog" className="intro-body">
          {/* The whole scene is one button, so a tap anywhere on it rings the bell. */}
          <button value="sound" className="bell-button">
            <span className="bell-wave" />
            <span className="bell-wave" />
            <span className="bell-wave" />
            <span className="bell-rig">
              <Image src="/bell.webp" alt="" width={640} height={789} preload unoptimized />
            </span>
            <span className="intro-title">
              <span lang="hi" className="intro-jai">
                जय श्री
              </span>
              <span lang="hi" className="intro-ram">
                राम
              </span>
            </span>
            <span className="intro-foot">
              <span lang="en" className="intro-latin">
                JAI SHREE RAM
              </span>
              <span className="btn intro-cta">{t.enter}</span>
            </span>
          </button>
        </form>
      </dialog>
      <script dangerouslySetInnerHTML={{ __html: OPEN }} />
    </>
  );
}
