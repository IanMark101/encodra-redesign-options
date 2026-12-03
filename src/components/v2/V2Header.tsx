"use client";

import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { links, linksV2 } from "../site";

const nav = [
  { label: "Ways to earn", href: "#earn" },
  { label: "Try it", href: "#practice" },
  { label: "Wallets", href: "#wallets" },
  { label: "How to join", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export function V2Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--paper)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Encodra Digital home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={links.logoMark} alt="" width={30} height={30} style={{ width: 30, height: 30 }} />
          <span className="font-bric text-lg font-bold tracking-tight">Encodra Digital</span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-7 text-[15px] text-[var(--muted)]">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-[var(--ink)]">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={linksV2.login} className="hidden h-11 items-center px-3 text-[15px] font-medium sm:flex hover:text-[var(--red)]">
            Log in
          </a>
          <a href={linksV2.register} className="press hidden h-11 items-center rounded-full bg-[var(--ink)] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[var(--red)] sm:flex">
            Register
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="v2-mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-[var(--rule)] bg-[var(--sheet)] lg:hidden"
          >
            {open ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="v2-mobile-nav" aria-label="Mobile" className="border-t border-[var(--rule)] px-5 pb-6 pt-2 lg:hidden">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block border-b border-[var(--rule)] py-3.5 text-base">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:hidden">
            <a href={linksV2.login} className="flex h-12 items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--sheet)] font-medium">
              Log in
            </a>
            <a href={linksV2.register} className="flex h-12 items-center justify-center rounded-full bg-[var(--ink)] font-semibold text-white">
              Register
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
