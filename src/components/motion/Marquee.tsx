"use client";

import { useState } from "react";
import { Pause, Play } from "@phosphor-icons/react";

/** Infinite strip of labels. Pauses on hover, and has a visible pause button (WCAG 2.2.2). */
export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const [paused, setPaused] = useState(false);
  const row = (dup: boolean) => (
    <ul className={`flex shrink-0 items-center ${dup ? "marquee-dup" : ""}`} aria-hidden={dup || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-6 px-6 font-display text-lg font-semibold whitespace-nowrap sm:text-xl">
          {t}
          <span className="size-2 rotate-45 rounded-[2px] bg-current opacity-60" aria-hidden />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`marquee relative flex items-center overflow-hidden ${className}`} data-paused={paused}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play scrolling list" : "Pause scrolling list"}
        className="marquee-toggle press absolute right-3 grid size-9 cursor-pointer place-items-center rounded-full bg-black/40 text-white backdrop-blur"
      >
        {paused ? <Play size={14} weight="fill" /> : <Pause size={14} weight="fill" />}
      </button>
    </div>
  );
}
