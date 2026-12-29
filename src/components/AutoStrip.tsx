"use client";

import { Children, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const REST = 4000; // after a touch, leave the visitor in charge for a while

/** A photo strip that glides on without a break. The photos are repeated, so the
 *  last one runs into the first. The movement is pure CSS (see .strip), which
 *  keeps it smooth on phones. It waits while touched, hovered or focused, and it
 *  stays still for visitors who ask for reduced motion. */
export function AutoStrip({
  label,
  pause,
  play,
  children,
}: {
  label: string;
  pause: string;
  play: string;
  children: ReactNode;
}) {
  const [on, setOn] = useState(true);
  const [held, setHeld] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const hold = () => {
    clearTimeout(timer.current);
    setHeld(true);
    timer.current = setTimeout(() => setHeld(false), REST);
  };
  const count = Children.count(children);
  const copies = count < 4 ? 4 : 2; // enough to fill a wide screen

  return (
    <div role="region" aria-label={label}>
      <div
        className="strip"
        tabIndex={0}
        data-still={!on || held || undefined}
        style={{ "--strip-time": `${count * 8}s` } as CSSProperties}
        onTouchStart={hold}
        onTouchMove={hold}
        onKeyDown={hold}
      >
        {Array.from({ length: copies }, (_, i) => (
          <ul key={i} aria-hidden={i > 0 || undefined}>
            {children}
          </ul>
        ))}
      </div>
      <div className="wrap motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setOn(!on)}
          className="flex min-h-12 cursor-pointer items-center gap-2 font-bold text-sindoor"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="currentColor">
            <path d={on ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M8 5l11 7-11 7z"} />
          </svg>
          {on ? pause : play}
        </button>
      </div>
    </div>
  );
}
