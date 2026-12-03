"use client";

/**
 * Scroll-driven device screen (after the 21st.dev "container scroll animation"),
 * rebuilt on GSAP ScrollTrigger so it shares one ticker with Lenis.
 *
 *  1. Screen starts tilted back (rotateX) and slightly small; it flattens as it scrolls in.
 *  2. Once flat, the screen pins and the dashboard screenshot scrolls inside it.
 *
 * Reduced motion: no tilt, no pin — the screen is a normal scroll area people can scroll by hand.
 */

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ContainerScroll({
  src,
  alt,
  width,
  height,
  titleSelector,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Element the screen overlaps; it drifts up as the screen flattens. */
  titleSelector?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          motionOK: "(prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px)",
        },
        (ctx) => {
          const { motionOK, mobile } = ctx.conditions as { motionOK: boolean; mobile: boolean };
          if (!motionOK || !card.current || !screen.current || !img.current) return;

          // How far the screenshot needs to travel to show its bottom edge
          const travel = () => Math.max(0, img.current!.offsetHeight - screen.current!.clientHeight);

          screen.current.style.overflow = "hidden";

          // 1. Flatten from the very first scroll until the screen reaches the top.
          //    Fully tilted on load, so its top edge sits in front of the headline.
          const flatten = { trigger: card.current, start: 0, end: "top 80px", scrub: true };
          gsap.fromTo(
            card.current,
            { rotateX: mobile ? 16 : 26, scale: mobile ? 0.95 : 0.92 },
            { rotateX: 0, scale: 1, ease: "none", scrollTrigger: flatten },
          );

          // Headline lifts away as the screen flattens (like the original's title translateY)
          const title = titleSelector ? document.querySelector<HTMLElement>(titleSelector) : null;
          if (title) {
            gsap.to(title, { y: mobile ? -40 : -90, ease: "none", scrollTrigger: { ...flatten } });
          }

          // 2. Pin and scroll the dashboard inside the screen
          gsap.fromTo(
            img.current,
            { y: 0 },
            {
              y: () => -travel(),
              ease: "none",
              scrollTrigger: {
                trigger: card.current,
                start: "top 80px",
                end: () => `+=${Math.max(1, travel() * 1.15)}`,
                pin: root.current,
                scrub: 0.6,
                refreshPriority: 1,
                invalidateOnRefresh: true,
              },
            },
          );

          ScrollTrigger.refresh();
          return () => {
            if (screen.current) screen.current.style.overflow = "";
          };
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative px-3 sm:px-6" style={{ perspective: "1100px" }}>
      {/*
        Tablet body. Phones: portrait tablet (4:5 screen). md+: landscape tablet (3:2 screen),
        sized from the viewport height so the whole device fits when it pins below the header.
      */}
      <div
        ref={card}
        className="relative mx-auto w-full rounded-[30px] border-[3px] border-[#3a3f4b] bg-[#1b1e25] p-3 shadow-[0_0_#0000004d,0_9px_20px_#0000004a,0_37px_37px_#00000042,0_84px_50px_#00000026,0_149px_60px_#0000000a] will-change-transform md:w-[min(1180px,94vw,calc((100dvh-110px)*1.5))] md:rounded-[44px] md:p-[22px]"
        style={{ transformOrigin: "50% 0%" }}
      >
        {/* front camera */}
        <span className="absolute left-1/2 top-[5px] size-1.5 -translate-x-1/2 rounded-full bg-[#3a3f4b] md:top-[8px] md:size-2" aria-hidden />
        <div
          ref={screen}
          tabIndex={0}
          aria-label="Encodra member dashboard preview. Scroll to see more."
          className="relative aspect-[4/5] overflow-y-auto overscroll-contain rounded-[20px] bg-[#f6f6f6] md:aspect-[3/2] md:rounded-[24px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={img}
            src={src}
            alt={alt}
            width={width}
            height={height}
            onLoad={() => ScrollTrigger.refresh()}
            className="block h-auto w-full will-change-transform"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
