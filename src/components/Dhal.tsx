import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo } from "../content/site";
import type { Lang } from "../lib/i18n";

const point = (angle: number, r: number) => {
  const a = (angle * Math.PI) / 180;
  return { cx: (200 + r * Math.cos(a)).toFixed(1), cy: (200 + r * Math.sin(a)).toFixed(1) };
};

/** The round shield: rim, studs, four bosses and concentric rings. */
function Rings({ studs, children }: { studs: number; children?: ReactNode }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className="absolute inset-0 size-full">
      <circle cx="200" cy="200" r="199" className="fill-brown" />
      <circle cx="200" cy="200" r="194" className="fill-gold" />
      {Array.from({ length: studs }, (_, i) => i * (360 / studs))
        .filter((a) => a % 90 !== 45)
        .map((a) => (
          <circle key={a} {...point(a, 178)} r={studs > 24 ? 4.5 : 7} className="fill-brown" />
        ))}
      {[45, 135, 225, 315].map((a) => (
        <g key={a}>
          <circle {...point(a, 178)} r="14" className="fill-brown" />
          <circle {...point(a, 178)} r="8" className="fill-gold" />
        </g>
      ))}
      <circle cx="200" cy="200" r="162" className="fill-brown" />
      <circle cx="200" cy="200" r="154" fill="none" strokeWidth="2.5" className="stroke-gold" />
      {children}
    </svg>
  );
}

/** Oversized rim for the hero. It turns slowly as the page scrolls. */
export function HeroRim() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className="hero-rim absolute inset-0 size-full">
      <circle cx="200" cy="200" r="187" fill="none" strokeWidth="24" className="stroke-gold" />
      <circle cx="200" cy="200" r="174" fill="none" strokeWidth="3" className="stroke-brown" />
      {Array.from({ length: 72 }, (_, i) => i * 5).map((a) =>
        a % 30 === 15 ? (
          <g key={a}>
            <circle {...point(a, 187)} r="9" className="fill-brown" />
            <circle {...point(a, 187)} r="5" className="fill-gold" />
          </g>
        ) : (
          <circle key={a} {...point(a, 187)} r="2.6" className="fill-brown" />
        ),
      )}
    </svg>
  );
}

/** Photo in a dhal frame. The rings show while the photo loads. */
export function DhalPhoto({
  photo,
  lang,
  sizes,
  preload = false,
  studs = 40,
  className = "",
  placeholder,
}: {
  photo: Photo | null;
  lang: Lang;
  sizes: string;
  preload?: boolean;
  studs?: number;
  className?: string;
  placeholder: ReactNode;
}) {
  return (
    <div className={`relative aspect-square ${className}`}>
      <Rings studs={studs} />
      <div className="absolute inset-[13%] grid place-items-center overflow-hidden rounded-full bg-sand text-center text-brown">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt[lang]}
            fill
            sizes={sizes}
            preload={preload}
            className="object-cover"
            style={{ objectPosition: photo.focus ?? "50% 30%" }}
          />
        ) : (
          placeholder
        )}
      </div>
    </div>
  );
}

/** Logo: the dhal alone, with a crescent and centre boss. No deity image. */
export function DhalMark({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-block shrink-0 ${className}`}>
      <Rings studs={16}>
        <circle cx="200" cy="200" r="140" className="fill-sindoor" />
        <circle cx="200" cy="200" r="52" className="fill-gold" />
        <circle cx="200" cy="200" r="28" className="fill-brown" />
        {[0, 90, 180, 270].map((a) => (
          <circle key={a} {...point(a, 98)} r="18" className="fill-gold" />
        ))}
      </Rings>
    </span>
  );
}

/** Thin sword line. Use only between major sections. */
export function TalwarDivider() {
  return (
    <div className="wrap" aria-hidden="true">
      <svg viewBox="0 0 640 40" className="mx-auto block w-full max-w-3xl">
        <path d="M74 17C250 31 460 31 632 5 470 37 250 38 74 23Z" className="fill-sindoor" />
        <path d="M34 17h40v6H34z" className="fill-gold" />
        <path d="M70 6h6v28h-6z" className="fill-brown" />
        <circle cx="28" cy="20" r="10" className="fill-brown" />
        <circle cx="28" cy="20" r="5" className="fill-gold" />
      </svg>
    </div>
  );
}
