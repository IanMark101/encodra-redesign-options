"use client";

/**
 * Page-wide motion layer. Attribute-driven so server components can opt in:
 *
 *   data-hero="n"        hero entrance, played in order n on one master timeline
 *   data-split           headline split into words, revealed line by line on scroll
 *   data-split="hero"    same, but played inside the hero timeline
 *   data-reveal          fade + rise when scrolled into view (batched)
 *   data-stagger         children fade + rise in sequence when scrolled into view
 *   data-draw            scales in from the left (rules, progress bars, lines)
 *   data-pop             springs in from small (icons, numbers, checkmarks)
 *   data-parallax="0.2"  drifts with scroll (decorative layers only)
 *
 * Reduced motion (tiered, per accessible-animation):
 *   Tier 1 removed  — Lenis smooth scroll, parallax, large travel
 *   Tier 2 softened — everything becomes a short opacity fade
 */

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const EASE_OUT = "power3.out";

export function Motion() {
  const lenisRef = useRef<Lenis | null>(null);

  useGSAP(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOK: "(prefers-reduced-motion: no-preference)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { motionOK } = ctx.conditions as { motionOK: boolean };
        const q = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel);
        const splits: SplitText[] = [];

        /* ---------- smooth scroll (Tier 1: motion only) ---------- */
        let tick: ((t: number) => void) | null = null;
        if (motionOK) {
          const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: { offset: -80 } });
          lenisRef.current = lenis;
          lenis.on("scroll", ScrollTrigger.update);
          tick = (t: number) => lenis.raf(t * 1000);
          gsap.ticker.add(tick);
          gsap.ticker.lagSmoothing(0);
          root.classList.add("lenis");
        }

        /* ---------- hero master timeline ---------- */
        const hero = gsap.timeline({ defaults: { ease: EASE_OUT, duration: motionOK ? 0.8 : 0.2 } });
        const heroItems = q("[data-hero]").sort((a, b) => Number(a.dataset.hero) - Number(b.dataset.hero));
        heroItems.forEach((el, i) => {
          const pos = i === 0 ? 0 : "-=0.55";
          if (el.dataset.split === "hero" && motionOK) {
            const split = SplitText.create(el, { type: "lines,words", mask: "lines" });
            splits.push(split);
            gsap.set(el, { autoAlpha: 1 });
            hero.from(split.words, { yPercent: 110, duration: 0.9, stagger: 0.05, ease: "power4.out" }, pos);
          } else if (el.dataset.heroStagger !== undefined) {
            gsap.set(el, { autoAlpha: 1 });
            hero.from(el.children, motionOK ? { y: 18, autoAlpha: 0, stagger: 0.07 } : { autoAlpha: 0 }, pos);
          } else {
            const from = motionOK
              ? { y: el.dataset.heroX ? 0 : 24, x: Number(el.dataset.heroX ?? 0), rotate: Number(el.dataset.heroRotate ?? 0), autoAlpha: 0 }
              : { autoAlpha: 0 };
            hero.fromTo(el, from, { x: 0, y: 0, rotate: 0, autoAlpha: 1 }, pos);
          }
        });

        /* ---------- scroll reveals ---------- */
        q("[data-split]:not([data-split='hero'])").forEach((el) => {
          if (!motionOK) {
            gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
            return;
          }
          const split = SplitText.create(el, { type: "lines,words", mask: "lines" });
          splits.push(split);
          gsap.set(el, { autoAlpha: 1 });
          gsap.from(split.words, {
            yPercent: 110,
            duration: 0.85,
            stagger: 0.035,
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        gsap.set(q("[data-reveal]"), motionOK ? { y: 28, autoAlpha: 0 } : { autoAlpha: 0 });
        ScrollTrigger.batch(q("[data-reveal]"), {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              motionOK ? { y: 28, autoAlpha: 0 } : { autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: motionOK ? 0.8 : 0.2, stagger: 0.08, ease: EASE_OUT, overwrite: true },
            ),
        });

        q("[data-stagger]").forEach((group) => {
          gsap.set(group, { autoAlpha: 1 });
          gsap.fromTo(
            group.children,
            motionOK ? { y: 24, autoAlpha: 0 } : { autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: motionOK ? 0.6 : 0.2,
              stagger: motionOK ? 0.06 : 0,
              ease: EASE_OUT,
              scrollTrigger: { trigger: group, start: "top 85%", once: true },
            },
          );
        });

        q("[data-draw]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0, transformOrigin: el.dataset.draw === "right" ? "right center" : "left center" },
            {
              scaleX: 1,
              duration: motionOK ? 1.1 : 0.01,
              delay: Number(el.dataset.delay ?? 0),
              ease: "power2.inOut",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });

        q("[data-pop]").forEach((el) => {
          gsap.fromTo(
            el,
            motionOK ? { scale: 0.4, autoAlpha: 0 } : { autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: motionOK ? 0.6 : 0.2,
              delay: Number(el.dataset.delay ?? 0),
              ease: "back.out(2)",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
        });

        /* ---------- parallax (Tier 1: motion only) ---------- */
        if (motionOK) {
          q("[data-parallax]").forEach((el) => {
            const amount = Number(el.dataset.parallax || 0.2);
            gsap.to(el, {
              yPercent: amount * 100,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top top", end: "bottom top", scrub: true },
            });
          });
        }

        root.classList.add("motion-ready");

        return () => {
          splits.forEach((s) => s.revert());
          if (tick) gsap.ticker.remove(tick);
          lenisRef.current?.destroy();
          lenisRef.current = null;
          root.classList.remove("lenis");
          // Re-arm the pre-hide so the next page (client-side nav) doesn't flash
          root.classList.remove("motion-ready");
        };
      },
    );

    // Fonts change line breaks — re-measure triggers once they're in
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => mm.revert();
  }, []);

  return null;
}
