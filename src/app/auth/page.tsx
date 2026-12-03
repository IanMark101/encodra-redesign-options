import type { Metadata } from "next";
import { ArrowLeft, CalendarCheck, Keyboard, UserPlus } from "@phosphor-icons/react/dist/ssr";
import { AuthForm } from "@/components/auth/AuthForm";
import { Logo } from "@/components/Logo";
import { Motion } from "@/components/motion/Motion";
import { VersionSwitch } from "@/components/VersionSwitch";
import { complan, peso } from "@/components/site";

export const metadata: Metadata = {
  title: "Log in or register | Encodra Digital",
};

export default function AuthPage() {
  return (
    <>
      <Motion />
      <main className="grid min-h-dvh lg:grid-cols-[1fr_1.05fr]">
        {/* Brand panel */}
        <section className="relative hidden overflow-hidden bg-[#13161b] text-white lg:block">
          <div className="absolute inset-0" aria-hidden>
            <div className="grid-texture absolute inset-0" />
          </div>
          <div className="absolute -left-40 -top-40" aria-hidden>
            <div className="breathe size-[560px] rounded-full bg-[#d0101c] opacity-[0.2] blur-[120px]" />
          </div>
          <div className="relative flex h-full flex-col justify-between p-12 xl:p-16">
            <a href="/" className="inline-flex w-fit items-center gap-2 text-sm text-[#b9bec8] hover:text-white">
              <ArrowLeft size={16} aria-hidden />
              Back to home
            </a>
            <div>
              <h1 data-hero="1" data-split="hero" className="max-w-md font-display text-5xl font-extrabold leading-[1.05] tracking-[-0.03em]">
                Your tasks, wallets, and invites in one place
              </h1>
              <ul data-hero="2" data-hero-stagger className="mt-10 space-y-4">
                {[
                  { icon: Keyboard, text: "1 point for every correct solve" },
                  { icon: UserPlus, text: `${peso(complan.referralBonus)} for each friend's first login` },
                  { icon: CalendarCheck, text: `Withdraw every day, ${complan.payoutWindow}` },
                ].map(({ icon: I, text }) => (
                  <li key={text} className="flex items-center gap-3 text-lg text-[#d6dae1]">
                    <span className="grid size-10 place-items-center rounded-xl bg-white/[0.06] text-[#ff4d57]">
                      <I size={20} aria-hidden />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-[#9aa0aa]">Trusted by {complan.members} members across the Philippines</p>
          </div>
        </section>

        {/* Form */}
        <section className="flex flex-col px-5 py-8 sm:px-10">
          <div className="flex items-center justify-between lg:justify-end">
            <a href="/" aria-label="Encodra Digital home" className="lg:hidden">
              <Logo />
            </a>
            <a href="/" className="text-sm text-mist hover:text-ink lg:hidden">
              Home
            </a>
          </div>
          <div data-hero="3" className="mx-auto my-auto w-full max-w-[520px] py-10">
            <div className="hidden lg:block">
              <Logo size={40} />
            </div>
            <p className="mb-8 mt-6 text-lg text-mist lg:mt-8">Log in with your username, or register with your activation code.</p>
            <div className="rounded-3xl border border-line bg-panel p-5 sm:p-8">
              <AuthForm tone="dark" />
            </div>
          </div>
          <VersionSwitch />
        </section>
      </main>
    </>
  );
}
