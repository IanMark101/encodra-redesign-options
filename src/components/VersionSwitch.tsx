"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Floating switch so the client can compare both design options. Preview-only — remove before production. */
export function VersionSwitch({ spacerClass = "" }: { spacerClass?: string }) {
  const path = usePathname();
  const onAuth = path.endsWith("/auth");
  const versions = [
    { href: onAuth ? "/auth" : "/", label: "Version 1", note: "Dark" },
    { href: onAuth ? "/v2/auth" : "/v2", label: "Version 2", note: "Light" },
  ];

  return (
    <>
      {/* keeps the footer clear of the floating switch */}
      <div className={`h-24 ${spacerClass}`} aria-hidden />
      <nav
        aria-label="Design options"
        className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#0e1430]/90 p-1.5 text-white shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-md">
          <span className="hidden px-3 text-sm text-white/70 sm:block">Compare designs</span>
          {versions.map((v) => {
            const active = path === v.href;
            return (
              <Link
                key={v.href}
                href={v.href}
                aria-current={active ? "page" : undefined}
                className={`press flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors sm:px-5 ${
                  active ? "bg-[#d0101c] text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {v.label}
                <span className={`font-normal ${active ? "text-white/85" : "text-white/55"}`}>({v.note})</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
