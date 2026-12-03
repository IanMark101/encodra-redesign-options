"use client";

import { useEffect, useState } from "react";

/** Types `text` into paper-form comb boxes once, on load. Decorative — pair with real text for screen readers. */
export function CombField({ text, startDelay = 500, speed = 110 }: { text: string; startDelay?: number; speed?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      setCount(i);
      if (i < text.length) timer = setTimeout(tick, text[i] === " " ? speed / 2 : speed);
    };
    timer = setTimeout(tick, startDelay);
    return () => clearTimeout(timer);
  }, [text, startDelay, speed]);

  return (
    <span className="comb" aria-hidden>
      {text.split("").map((ch, i) => {
        const space = ch === " ";
        const active = i === count && count < text.length;
        return (
          <span key={i} className={`comb-cell ${space ? "is-space" : ""} ${active ? "is-active" : ""}`}>
            {i < count && !space ? <span className="comb-char">{ch}</span> : null}
          </span>
        );
      })}
    </span>
  );
}
