import type { Metadata } from "next";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { AuthForm } from "@/components/auth/AuthForm";
import { Motion } from "@/components/motion/Motion";
import { VersionSwitch } from "@/components/VersionSwitch";
import { CombField } from "@/components/v2/CombField";
import { complan, links, peso } from "@/components/site";

export const metadata: Metadata = {
  title: "Log in or register | Encodra Digital",
};

export default function AuthPageV2() {
  return (
    <>
      <Motion />
      <main className="ruled min-h-dvh">
        <header className="mx-auto flex h-[68px] max-w-[1100px] items-center justify-between px-5 sm:px-8">
          <a href="/v2" className="flex items-center gap-2.5" aria-label="Encodra Digital home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={links.logoMark} alt="" width={30} height={30} style={{ width: 30, height: 30 }} />
            <span className="font-bric text-lg font-bold tracking-tight">Encodra Digital</span>
          </a>
          <a href="/v2" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] text-[var(--muted)] hover:text-[var(--ink)]">
            <ArrowLeft size={16} aria-hidden />
            Back to home
          </a>
        </header>

        <div className="mx-auto grid max-w-[1100px] items-start gap-12 px-5 pb-10 pt-6 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:pt-14">
          {/* Intro, in the page's "filled-in form" voice */}
          <div className="lg:sticky lg:top-14">
            <h1 className="font-bric text-[2.4rem] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-5xl">
              <span data-hero="1" data-split="hero" className="block">
                Welcome to
              </span>
              <span data-hero="2" className="mt-2 block text-[0.8em]" aria-hidden>
                <CombField text="ENCODRA" startDelay={700} />
              </span>
              <span className="sr-only">Encodra</span>
            </h1>
            <p data-hero="3" className="mt-6 max-w-sm text-lg leading-relaxed text-[var(--muted)]">
              Log in with your username, or register with the activation code from the member who invited you.
            </p>
            <dl data-hero="4" data-hero-stagger className="mt-8 hidden max-w-sm border-t-2 border-[var(--ink)] lg:block">
              {[
                ["Per correct solve", "1 point"],
                ["Per direct referral", peso(complan.referralBonus)],
                ["Payout window", complan.payoutWindow],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between border-b border-[var(--rule)] py-3.5">
                  <dt className="text-[var(--muted)]">{k}</dt>
                  <dd className="font-bric font-bold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* The form, as a sheet of paper */}
          <div data-hero="5" data-hero-x="40" data-hero-rotate="2" className="relative">
            <div className="absolute -right-2 -top-2 hidden h-full w-full rotate-[1.5deg] rounded-2xl border border-[var(--rule)] bg-[var(--sheet)] sm:block" aria-hidden />
            <div className="relative rounded-2xl border border-[var(--rule)] bg-[var(--sheet)] p-5 shadow-[0_24px_50px_-28px_rgba(14,20,48,0.45)] sm:p-9">
              <AuthForm tone="light" />
            </div>
          </div>
        </div>
        <VersionSwitch />
      </main>
    </>
  );
}
