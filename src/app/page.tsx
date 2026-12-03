import {
  ArrowRight,
  CalendarCheck,
  CheckCircle,
  Clock,
  DeviceMobile,
  Envelope,
  Keyboard,
  LockKey,
  Palette,
  Plus,
  ShieldCheck,
  Tabs,
  Target,
  Ticket,
  UserPlus,
  Users,
  Wallet,
  NumberSquareFive,
  TextAa,
  Receipt,
} from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/Header";
import { Motion } from "@/components/motion/Motion";
import { Marquee } from "@/components/motion/Marquee";
import { Logo } from "@/components/Logo";
import { VersionSwitch } from "@/components/VersionSwitch";
import { TaskDemo } from "@/components/TaskDemo";
import { Practice } from "@/components/practice/Practice";
import { complan, faqs, links, peso, wallets } from "@/components/site";

const h2 = "font-display text-3xl font-bold tracking-[-0.02em] sm:text-[2.6rem] sm:leading-[1.1]";

const taskIcons = { numbers: NumberSquareFive, color: Palette, captcha: TextAa };

const steps = [
  {
    icon: Ticket,
    title: "Get your code",
    body: "Ask the member who invited you for a single-use activation code and their username. Codes come from your upline or an authorized reseller, not this website.",
  },
  {
    icon: UserPlus,
    title: "Register",
    body: "Sign up with your full name, a username, your Philippine mobile number, a password, your activation code, and your inviter's username.",
  },
  {
    icon: Keyboard,
    title: "Log in and start tasks",
    body: "Your first login credits your inviter's referral bonus. Then start solving tasks and share your own referral link.",
  },
  {
    icon: Wallet,
    title: "Withdraw daily",
    body: `Request a payout from any wallet every day, ${complan.payoutWindow} Philippine time.`,
  },
];

const fairPlay = [
  { icon: DeviceMobile, title: "One device at a time", body: "Logging in on a new phone signs out the old one, so no one else can use your account." },
  { icon: Tabs, title: "One task tab at a time", body: "Tasks run in a single tab, which keeps solving fair for every member." },
  { icon: LockKey, title: "Answers stay on the server", body: "Task answers are never sent to your phone, so bots and shortcuts don't pay." },
  { icon: Receipt, title: "Reviewed payouts", body: "Every approved withdrawal gets a reference number. Rejected requests are refunded to your wallet." },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Motion />
      <Header />

      <main id="main">
        {/* HERO */}
        <section id="top" className="px-3 pt-2 sm:px-5">
          <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[28px] bg-[#13161b] text-white sm:rounded-[36px]">
            <div className="absolute inset-0" data-parallax="0.12" aria-hidden>
              <div className="grid-texture absolute inset-0" />
            </div>
            <div className="absolute -right-40 -top-40" data-parallax="0.35" aria-hidden>
              <div className="breathe size-[560px] rounded-full bg-[#d0101c] opacity-[0.18] blur-[120px]" />
            </div>
            <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
              <div>
                <p data-hero="1" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] py-1.5 pl-2 pr-4 text-sm text-[#d6dae1]">
                  <span className="grid size-6 place-items-center rounded-full bg-[#d0101c]">
                    <Ticket size={14} weight="bold" aria-hidden />
                  </span>
                  Invite-only, made for Filipino members
                </p>
                <h1
                  data-hero="2"
                  data-split="hero"
                  className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-balance sm:text-6xl lg:text-[4.3rem]"
                >
                  Work smart, earn online <span className="text-[#ff4d57]">with Encodra Digital</span>
                </h1>
                <p data-hero="3" className="mt-6 max-w-xl text-lg leading-relaxed text-[#b9bec8]">
                  Solve quick encoding tasks on your phone, invite friends, and cash out every day to GCash, Maya, GoTyme, or MariBank.
                </p>
                <div data-hero="4" data-hero-stagger className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={links.register}
                    className="press group inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-[#d0101c] px-7 text-base font-semibold text-white hover:bg-[#b10d17]"
                  >
                    Register with your code
                    <ArrowRight size={18} weight="bold" className="transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </a>
                  <a
                    href="#practice"
                    className="press inline-flex h-14 items-center justify-center rounded-2xl border border-white/20 px-7 text-base font-semibold text-white hover:bg-white/[0.06]"
                  >
                    Try a free task
                  </a>
                </div>
                <ul data-hero="5" data-hero-stagger className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { icon: Users, label: `${complan.members} members` },
                    { icon: UserPlus, label: `${peso(complan.referralBonus)} per referral` },
                    { icon: CalendarCheck, label: "Daily payouts" },
                    { icon: DeviceMobile, label: "Made for phones" },
                  ].map(({ icon: I, label }) => (
                    <li key={label} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-[#d6dae1] tabular-nums">
                      <I size={18} className="shrink-0 text-[#ff4d57]" aria-hidden />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>

              <div data-hero="6" data-hero-x="60" data-hero-rotate="3" className="flex justify-center lg:justify-end">
                <TaskDemo />
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <section aria-label="Tasks and payout partners" className="mt-10 text-mist">
          <Marquee
            className="py-3"
            items={["Typing Numbers", "Color Solving", "Captcha Encoding", "Direct referrals", "Daily invite goals", ...complan.payoutPartners]}
          />
        </section>

        {/* WAYS TO EARN */}
        <section id="earn" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
          <div className="max-w-2xl">
            <h2 data-split className={h2}>
              Three ways to earn, all from your phone
            </h2>
            <p data-reveal className="mt-4 text-lg text-mist">
              Solve tasks, invite friends, and hit daily invite goals. Each one pays into its own wallet.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Encoding tasks */}
            <article data-reveal className="relative overflow-hidden rounded-3xl bg-[#13161b] p-7 text-white sm:p-9 lg:row-span-2">
              <div className="grid-texture absolute inset-0 opacity-60" aria-hidden />
              <div className="relative">
                <Keyboard size={30} className="text-[#ff4d57]" aria-hidden />
                <h3 className="mt-5 font-display text-2xl font-bold sm:text-3xl">Encoding tasks</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-[#b9bec8]">
                  Earn <strong className="text-white">1 point for every correct solve</strong>. Reach a batch target of{" "}
                  {complan.batchTargets.join(", ").replace(/, (\d+)$/, ", or $1")} points and the batch pays a peso reward into your Tasking Wallet.
                </p>
                <ul data-stagger className="mt-8 grid gap-3">
                  {(["numbers", "color", "captcha"] as const).map((id) => {
                    const I = taskIcons[id];
                    const t = { numbers: ["Typing Numbers", "Read wavy, distorted digits and type them."], color: ["Color Solving", "Type the color of the named shape. English or Tagalog both work."], captcha: ["Captcha Encoding", "Type a case-sensitive captcha exactly."] }[id];
                    return (
                      <li key={id} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#d0101c]/15 text-[#ff4d57]">
                          <I size={22} aria-hidden />
                        </span>
                        <span>
                          <span className="block font-semibold">{t[0]}</span>
                          <span className="mt-0.5 block text-sm text-[#b9bec8]">{t[1]}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>

            {/* Referrals */}
            <article data-reveal className="lift rounded-3xl border border-line bg-panel p-7 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <UserPlus size={28} className="text-accent" aria-hidden />
                <p data-pop className="font-display text-4xl font-extrabold tabular-nums text-accent">
                  {peso(complan.referralBonus)}
                </p>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">Direct referrals</h3>
              <p className="mt-2 leading-relaxed text-mist">
                Get {peso(complan.referralBonus)} in your Direct Referral Wallet for each friend you invite, credited when they log in for the first
                time. Your username is your referral link.
              </p>
            </article>

            {/* Daily invite goals */}
            <article data-reveal className="lift rounded-3xl border border-line bg-panel p-7 sm:p-8">
              <Target size={28} className="text-[#f2b544]" aria-hidden />
              <h3 className="mt-5 font-display text-xl font-bold">Daily invite goals</h3>
              <p className="mt-2 leading-relaxed text-mist">
                Reach an invite tier in a single day for a bonus. The highest tier you hit is paid at midnight to your Incentive Bonus Income.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Invite tiers per day">
                {complan.inviteTiers.map((n, i) => (
                  <li
                    key={n}
                    data-pop
                    data-delay={0.15 + i * 0.12}
                    className="rounded-full border border-[#f2b544]/40 bg-[#f2b544]/10 px-3.5 py-1.5 text-sm font-semibold tabular-nums text-[#f2b544]"
                  >
                    {n} invites
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* PRACTICE */}
        <section id="practice" className="border-y border-line bg-panel">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <h2 data-split className={h2}>
                Try a task before you join
              </h2>
              <p data-reveal className="mt-4 max-w-md text-lg leading-relaxed text-mist">
                Get 5 free practice solves a day. Pick a task type, read the puzzle, and type your answer. Practice points don&apos;t go to a
                wallet.
              </p>
              <ul data-stagger className="mt-8 space-y-3 text-[15px]">
                <li className="flex items-center gap-3">
                  <CheckCircle size={20} weight="fill" className="shrink-0 text-accent" aria-hidden />
                  No account needed to practice
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle size={20} weight="fill" className="shrink-0 text-accent" aria-hidden />
                  Same three task types members solve
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle size={20} weight="fill" className="shrink-0 text-accent" aria-hidden />
                  Color answers work in English or Tagalog
                </li>
              </ul>
            </div>
            <div data-reveal>
              <Practice tone="dark" />
            </div>
          </div>
        </section>

        {/* WALLETS */}
        <section aria-labelledby="wallets-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 id="wallets-title" data-split className={h2}>
                Three wallets, paid out every day
              </h2>
              <p data-reveal className="mt-4 text-lg text-mist">
                Each way of earning has its own wallet. Withdraw from any of them during the daily payout window.
              </p>
            </div>
            <div data-reveal className="flex items-center gap-3 rounded-2xl border border-line bg-panel px-5 py-4">
              <Clock size={26} className="shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-sm text-mist">Payout window, every day</p>
                <p className="font-display text-lg font-bold tabular-nums">{complan.payoutWindow} PHT</p>
              </div>
            </div>
          </div>

          <ul data-stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {wallets.map((w, i) => (
              <li key={w.name} className="lift flex flex-col rounded-3xl border border-line bg-panel p-7">
                <span className={`h-1.5 w-12 rounded-full ${["bg-brand", "bg-accent", "bg-[#f2b544]"][i]}`} aria-hidden />
                <h3 className="mt-5 font-display text-xl font-bold">{w.name}</h3>
                <p className="mt-1.5 text-mist">{w.source}</p>
                <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-line pt-5 text-sm">
                  <div>
                    <dt className="text-mist">Minimum</dt>
                    <dd className="mt-1 font-semibold tabular-nums">{peso(w.min)}</dd>
                  </div>
                  <div>
                    <dt className="text-mist">Maximum</dt>
                    <dd className="mt-1 font-semibold tabular-nums">{w.max}</dd>
                  </div>
                  <div>
                    <dt className="text-mist">Fee</dt>
                    <dd className="mt-1 font-semibold tabular-nums">{w.deduction}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-mist">
            <span className="text-sm">Cash out to</span>
            {complan.payoutPartners.map((p) => (
              <span key={p} className="font-display text-xl font-bold text-ink">
                {p}
              </span>
            ))}
          </div>
        </section>

        {/* HOW TO JOIN */}
        <section id="how-it-works" className="border-y border-line bg-panel">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 data-split className={h2}>
                  How to join
                </h2>
                <p data-reveal className="mt-4 text-lg text-mist">
                  Encodra is invite-only. Here&apos;s how to go from invite to your first payout.
                </p>
              </div>
              <a href={links.howItWorks} className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
                Read the full guide
                <ArrowRight size={16} weight="bold" aria-hidden />
              </a>
            </div>

            <ol className="relative mt-14 grid gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
              <div data-draw className="absolute left-0 right-0 top-7 hidden h-px bg-brand/60 lg:block" aria-hidden />
              {steps.map(({ icon: I, title, body }, i) => (
                <li key={title} data-reveal className="relative">
                  <div className="flex items-center gap-4">
                    <span data-pop data-delay={0.25 + i * 0.18} className="relative grid size-14 place-items-center rounded-2xl bg-brand font-display text-xl font-bold text-white">
                      {i + 1}
                    </span>
                    <I size={26} className="text-mist" aria-hidden />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* COMPLAN + FAIR PLAY */}
        <section id="complan" className="px-3 py-24 sm:px-5 sm:py-28">
          <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[28px] bg-[#13161b] text-white sm:rounded-[36px]">
            <div className="absolute -bottom-48 -left-32" data-parallax="-0.3" aria-hidden>
              <div className="breathe size-[520px] rounded-full bg-[#d0101c] opacity-[0.16] blur-[120px]" />
            </div>
            <div className="relative mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:py-24">
              <div className="grid gap-12 lg:grid-cols-2">
                <div>
                  <h2 data-split className={h2}>
                    Complan at a glance
                  </h2>
                  <p data-reveal className="mt-5 max-w-lg text-lg leading-relaxed text-[#b9bec8]">
                    Joining takes one single-use activation code. You buy it from the member who invited you or an authorized reseller. There&apos;s no
                    payment inside Encodra.
                  </p>
                  <a
                    href={links.earning}
                    className="press mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 font-semibold text-[#141414] hover:bg-[#e9e9e9]"
                  >
                    Read the full complan
                    <ArrowRight size={16} weight="bold" aria-hidden />
                  </a>
                </div>

                <dl data-stagger className="grid grid-cols-2 gap-3">
                  {[
                    { k: "Activation code", v: peso(complan.activationPrice), note: "One-time, single-use" },
                    { k: "Direct referral", v: peso(complan.referralBonus), note: "Per friend's first login" },
                    { k: "Daily invite tiers", v: complan.inviteTiers.join(" / "), note: "Highest tier paid at midnight" },
                    { k: "Minimum withdrawal", v: peso(complan.minWithdrawal), note: "Per wallet" },
                  ].map((row) => (
                    <div key={row.k} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                      <dt className="text-sm text-[#b9bec8]">{row.k}</dt>
                      <dd className="mt-2 font-display text-2xl font-extrabold tabular-nums sm:text-3xl">{row.v}</dd>
                      <dd className="mt-1 text-sm text-[#9aa0aa]">{row.note}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-16 border-t border-white/10 pt-14">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <h3 data-split className="font-display text-2xl font-bold sm:text-3xl">
                    Built to keep earning fair
                  </h3>
                  <p data-reveal className="flex items-center gap-2 text-[#b9bec8]">
                    <ShieldCheck size={20} className="text-[#ff4d57]" aria-hidden />
                    Trusted by {complan.members} members, about {complan.phoneShare} on phones
                  </p>
                </div>
                <ul data-stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {fairPlay.map(({ icon: I, title, body }) => (
                    <li key={title} className="rounded-2xl border border-white/10 p-5">
                      <I size={24} className="text-[#ff4d57]" aria-hidden />
                      <p className="mt-4 font-semibold">{title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#b9bec8]">{body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 sm:px-8 sm:pb-28 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 data-split className={h2}>
              Frequently asked questions
            </h2>
            <p data-reveal className="mt-4 text-lg text-mist">
              Can&apos;t find your answer?{" "}
              <a href={links.support} className="font-semibold text-accent hover:underline">
                Contact support
              </a>
            </p>
          </div>
          <div data-stagger className="divide-y divide-line border-y border-line">
            {faqs.map(({ q, a }) => (
              <details key={q}>
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-6 py-5 font-display text-lg font-semibold">
                  {q}
                  <Plus size={20} className="faq-icon shrink-0 text-mist" aria-hidden />
                </summary>
                <p className="-mt-1 max-w-2xl pb-6 leading-relaxed text-mist">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-5 pb-24 sm:px-8">
          <div data-reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[28px] bg-brand px-8 py-12 text-white sm:px-12 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">Got your activation code?</h2>
              <p className="mt-3 max-w-xl text-lg text-white/85">Register in a minute. No code yet? Ask the member who invited you.</p>
            </div>
            <a
              href={links.register}
              className="press inline-flex h-14 shrink-0 items-center gap-2 rounded-2xl bg-white px-8 text-base font-semibold text-[#141414] hover:bg-[#f0f0f0]"
            >
              Register now
              <ArrowRight size={18} weight="bold" aria-hidden />
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-line bg-panel">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs leading-relaxed text-mist">
              A Philippine online encoding and referral earning platform, made for your phone.
            </p>
            <a href="mailto:encodradigital@gmail.com" className="mt-5 inline-flex min-h-11 items-center gap-2 text-ink hover:text-accent">
              <Envelope size={18} aria-hidden />
              encodradigital@gmail.com
            </a>
          </div>
          {[
            { title: "Company", items: [["About us", links.about], ["How it works", links.howItWorks], ["Earning & rewards", links.earning]] },
            { title: "Help", items: [["FAQ", links.faq], ["Help & support", links.support], ["User guidelines", links.guidelines]] },
            { title: "Legal", items: [["Terms & conditions", links.terms], ["Privacy policy", links.privacy]] },
          ].map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-sm font-semibold text-ink">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.items.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-mist transition-colors hover:text-ink">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-line">
          <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-mist sm:px-8">© 2026 Encodra Digital. All rights reserved.</p>
        </div>
        <VersionSwitch />
      </footer>
    </>
  );
}
