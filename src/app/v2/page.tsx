import { ArrowRight, Check, Clock, Envelope, Plus, Ticket } from "@phosphor-icons/react/dist/ssr";
import { CombField } from "@/components/v2/CombField";
import { V2Header } from "@/components/v2/V2Header";
import { VersionSwitch } from "@/components/VersionSwitch";
import { Motion } from "@/components/motion/Motion";
import { Practice } from "@/components/practice/Practice";
import { complan, faqs, links, peso, taskTypes, wallets } from "@/components/site";

const h2 = "font-bric text-[2.1rem] font-bold leading-[1.05] tracking-[-0.025em] sm:text-5xl";

const sheetRows = [
  ...taskTypes.map((t) => t.name),
  `Direct referrals, ${peso(complan.referralBonus)} each`,
  "Daily invite goals",
];

const steps = [
  {
    title: "Get your code",
    body: "Ask the member who invited you for a single-use activation code and their username. Codes come from your upline or an authorized reseller, never this website.",
  },
  {
    title: "Register",
    body: "Sign up with your full name, a username, your Philippine mobile number, a password, your code, and your inviter's username.",
  },
  {
    title: "Log in and solve",
    body: "Your first login credits your inviter's referral bonus. Start solving tasks and share your username as your referral link.",
  },
  {
    title: "Withdraw daily",
    body: `Request a payout every day from ${complan.payoutWindow} Philippine time to GCash, Maya, GoTyme, or MariBank.`,
  },
];

const fairPlay = [
  { title: "One device at a time", body: "Logging in on a new phone signs out the old one, so your account stays yours." },
  { title: "One task tab at a time", body: "Tasks run in a single tab, which keeps solving fair for every member." },
  { title: "Answers stay on the server", body: "Task answers never reach your phone, so bots and shortcuts don't pay." },
  { title: "Every payout is reviewed", body: "Approved withdrawals get a reference number. Rejected ones are refunded straight to your wallet." },
];

export default function V2Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--red)] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Motion />
      <V2Header />

      <main id="main">
        {/* HERO */}
        <section id="top" className="ruled overflow-x-clip border-b border-[var(--rule)]">
          <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:pb-24 lg:pt-20 xl:grid-cols-[1.25fr_0.75fr]">
            <div>
              <p data-hero="1" className="flex items-center gap-2 text-[15px] font-medium text-[var(--muted)]">
                <Ticket size={20} className="text-[var(--red)]" aria-hidden />
                Invite-only, made for Filipino members
              </p>
              <h1 className="font-bric mt-6 text-[2.7rem] font-extrabold leading-[1.12] tracking-[-0.035em] sm:text-[4.2rem] lg:text-[4.8rem]">
                <span className="sr-only">Work smart. Earn online from your phone.</span>
                <span aria-hidden data-hero="2" data-split="hero" className="block">
                  Work smart.
                </span>
                <span aria-hidden data-hero="3" className="my-2 block text-[0.74em] sm:text-[1em]">
                  <CombField text="EARN ONLINE" startDelay={1100} />
                </span>
                <span aria-hidden data-hero="4" data-split="hero" className="block">
                  from your phone.
                </span>
              </h1>
              <p data-hero="5" className="mt-7 max-w-lg text-lg leading-relaxed text-[var(--muted)]">
                Solve quick encoding tasks, invite friends, and cash out every day to GCash, Maya, GoTyme, or MariBank.
              </p>
              <div data-hero="6" data-hero-stagger className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={links.register}
                  className="press group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[var(--red)] px-8 text-base font-semibold text-white hover:bg-[var(--red-deep)]"
                >
                  Register with your code
                  <ArrowRight size={18} weight="bold" className="transition-transform group-hover:translate-x-0.5" aria-hidden />
                </a>
                <a
                  href="#practice"
                  className="press inline-flex h-14 items-center justify-center rounded-full border-2 border-[var(--ink)] px-8 text-base font-semibold hover:bg-[var(--ink)] hover:text-white"
                >
                  Try a free task
                </a>
              </div>
            </div>

            {/* Earning sheet */}
            <aside data-hero="7" data-hero-x="70" data-hero-rotate="5" aria-labelledby="earn-sheet" className="relative w-full max-w-md">
              <div className="absolute -right-2 -top-2 h-full w-full rotate-[2.5deg] rounded-2xl border border-[var(--rule)] bg-[var(--sheet)]" aria-hidden />
              <div className="relative rounded-2xl border border-[var(--rule)] bg-[var(--sheet)] p-6 shadow-[0_24px_50px_-28px_rgba(14,20,48,0.45)] sm:p-7">
                <div className="flex items-start justify-between gap-4 border-b-2 border-[var(--ink)] pb-4">
                  <div>
                    <h2 id="earn-sheet" className="font-bric text-xl font-bold">
                      Earning sheet
                    </h2>
                    <p className="text-sm text-[var(--muted)]">What members earn from</p>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={links.logoMark} alt="" width={36} height={36} style={{ width: 36, height: 36 }} />
                </div>
                <ul className="mt-2">
                  {sheetRows.map((t, i) => (
                    <li key={t} className="flex items-center gap-3 border-b border-dashed border-[var(--rule)] py-3 last:border-b-0">
                      <span className="grid size-6 shrink-0 place-items-center rounded-[5px] border-2 border-[var(--red)]" aria-hidden>
                        <span data-pop data-delay={1.9 + i * 0.22} className="grid size-full place-items-center bg-[var(--red)] text-white">
                          <Check size={14} weight="bold" />
                        </span>
                      </span>
                      <span className="font-medium">{t}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--paper)] px-4 py-3 text-sm text-[var(--muted)] tabular-nums">
                  <Clock size={18} className="shrink-0 text-[var(--red)]" aria-hidden />
                  Payouts every day, {complan.payoutWindow}
                </p>
              </div>
            </aside>
          </div>

          {/* Stats row, like the totals line of a form */}
          <dl data-stagger className="mx-auto grid max-w-[1200px] grid-cols-2 border-t border-[var(--rule)] md:grid-cols-4">
            {[
              [complan.members, "members"],
              [`~${complan.phoneShare}`, "join from their phones"],
              [peso(complan.referralBonus), "per direct referral"],
              ["4", "payout partners"],
            ].map(([v, k]) => (
              <div key={k} className="border-[var(--rule)] px-5 py-7 odd:border-r sm:px-8 md:border-r md:last:border-r-0">
                <dt className="sr-only">{k}</dt>
                <dd className="font-bric text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl">{v}</dd>
                <dd className="mt-1 text-[15px] text-[var(--muted)]">{k}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* WAYS TO EARN */}
        <section id="earn" aria-labelledby="earn-title" className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-28">
          <h2 id="earn-title" data-split className={`${h2} max-w-2xl`}>
            Three ways to earn
          </h2>
          <p data-reveal className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
            Each one pays into its own wallet, so you always know where every peso came from.
          </p>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            <article data-reveal className="lift rounded-2xl border border-[var(--rule)] bg-[var(--sheet)] p-7">
              <p className="text-sm font-medium text-[var(--muted)]">Tasking Wallet</p>
              <h3 className="font-bric mt-1 text-2xl font-bold">Encoding tasks</h3>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">
                1 point for every correct solve. Finish a {complan.batchTargets.join(", ").replace(/, (\d+)$/, ", or $1")}-point batch and it pays a
                peso reward.
              </p>
              <ul className="mt-5 space-y-2">
                {taskTypes.map((t) => (
                  <li key={t.id} className="rounded-xl bg-[var(--paper)] px-4 py-3">
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm text-[var(--muted)]">{t.body}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article data-reveal className="lift rounded-2xl border border-[var(--rule)] bg-[var(--sheet)] p-7">
              <p className="text-sm font-medium text-[var(--muted)]">Direct Referral Wallet</p>
              <h3 className="font-bric mt-1 text-2xl font-bold">Direct referrals</h3>
              <p data-pop className="font-bric mt-6 text-6xl font-extrabold tracking-tight text-[var(--red)] tabular-nums">
                {peso(complan.referralBonus)}
              </p>
              <p className="mt-4 leading-relaxed text-[var(--muted)]">
                For every friend you invite, credited the moment they log in for the first time. Your username is your referral link.
              </p>
            </article>

            <article data-reveal className="lift rounded-2xl border border-[var(--rule)] bg-[var(--sheet)] p-7">
              <p className="text-sm font-medium text-[var(--muted)]">Incentive Bonus Income</p>
              <h3 className="font-bric mt-1 text-2xl font-bold">Daily invite goals</h3>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">
                Hit an invite tier in one day. The highest tier you reach is paid once, at midnight Philippine time.
              </p>
              <ul className="mt-6 grid grid-cols-4 gap-2" aria-label="Invites per day for each tier">
                {complan.inviteTiers.map((n, i) => (
                  <li key={n} data-pop data-delay={0.2 + i * 0.14} className="comb-tier grid aspect-square place-items-center rounded-lg border-2 border-[var(--ink)] bg-[var(--sheet)]">
                    <span className="font-bric text-2xl font-extrabold text-[var(--red)] tabular-nums">{n}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-center text-xs text-[var(--muted)]">invites per day</p>
            </article>
          </div>
        </section>

        {/* PRACTICE */}
        <section id="practice" aria-labelledby="practice-title" className="border-y border-[var(--rule)] bg-[var(--sheet)]">
          <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <h2 id="practice-title" data-split className={h2}>
                Try a task before you join
              </h2>
              <p data-reveal className="mt-4 max-w-md text-lg leading-relaxed text-[var(--muted)]">
                Get 5 free practice solves a day, no account needed. Color answers work in English or Tagalog, like pula or asul. Practice points
                don&apos;t go to a wallet.
              </p>
            </div>
            <div data-reveal>
              <Practice tone="light" />
            </div>
          </div>
        </section>

        {/* WALLETS */}
        <section id="wallets" aria-labelledby="wallets-title" className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 id="wallets-title" data-split className={h2}>
                Three wallets, paid daily
              </h2>
              <p data-reveal className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
                Withdraw from any wallet during the payout window, {complan.payoutWindow} every day.
              </p>
            </div>
            <p data-reveal className="text-[var(--muted)]">
              To <span className="font-semibold text-[var(--ink)]">{complan.payoutPartners.join(", ").replace(/, ([^,]+)$/, ", or $1")}</span>
            </p>
          </div>

          <div className="mt-12 border-t-2 border-[var(--ink)]">
            <div className="hidden grid-cols-[1.4fr_1.6fr_0.7fr_0.7fr_0.6fr] gap-6 border-b border-[var(--rule)] py-3 text-sm font-medium text-[var(--muted)] md:grid" aria-hidden>
              <span>Wallet</span>
              <span>Earned from</span>
              <span>Minimum</span>
              <span>Maximum</span>
              <span>Fee</span>
            </div>
            <ul data-stagger>
              {wallets.map((w) => (
                <li key={w.name} className="grid grid-cols-3 gap-x-6 gap-y-2 border-b border-[var(--rule)] py-6 md:grid-cols-[1.4fr_1.6fr_0.7fr_0.7fr_0.6fr] md:items-center">
                  <p className="font-bric col-span-3 text-xl font-bold md:col-span-1">{w.name}</p>
                  <p className="col-span-3 text-[var(--muted)] md:col-span-1">{w.source}</p>
                  <p className="tabular-nums">
                    <span className="block text-xs text-[var(--muted)] md:hidden">Minimum</span>
                    {peso(w.min)}
                  </p>
                  <p className="tabular-nums">
                    <span className="block text-xs text-[var(--muted)] md:hidden">Maximum</span>
                    {w.max}
                  </p>
                  <p className="tabular-nums">
                    <span className="block text-xs text-[var(--muted)] md:hidden">Fee</span>
                    {w.deduction}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* HOW TO JOIN */}
        <section id="how-it-works" aria-labelledby="steps-title" className="border-y border-[var(--rule)] bg-[var(--sheet)]">
          <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-28">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2 id="steps-title" data-split className={h2}>
                  How to join
                </h2>
                <p data-reveal className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
                  Encodra is invite-only. Four steps from invite to your first payout.
                </p>
              </div>
              <a href={links.howItWorks} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-[var(--red)] hover:underline">
                Read the full guide
                <ArrowRight size={16} weight="bold" aria-hidden />
              </a>
            </div>
            <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} data-reveal className="rounded-2xl border border-[var(--rule)] bg-[var(--paper)] p-6">
                  <div className="flex gap-1.5" aria-hidden>
                    {steps.map((_, j) => (
                      <span key={j} className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--rule)]">
                        {j <= i && <span data-draw data-delay={0.2 + j * 0.15} className="block h-full rounded-full bg-[var(--red)]" />}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 text-sm font-medium text-[var(--muted)]">
                    Step {i + 1} of {steps.length}
                  </p>
                  <h3 className="font-bric mt-1.5 text-2xl font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-[var(--muted)]">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAIR PLAY */}
        <section aria-labelledby="fair-title" className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-28">
          <h2 id="fair-title" data-split className={`${h2} max-w-2xl`}>
            Built to keep earning fair
          </h2>
          <p data-reveal className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
            Trusted by {complan.members} members. Here&apos;s how Encodra protects your account and your earnings.
          </p>
          <div className="mt-12">
            <div data-draw className="h-0.5 bg-[var(--ink)]" aria-hidden />
            <dl data-stagger>
              {fairPlay.map((r) => (
                <div key={r.title} className="grid gap-2 border-b border-[var(--rule)] py-7 md:grid-cols-[0.9fr_1.1fr] md:gap-10">
                  <dt className="font-bric text-2xl font-bold tracking-tight">{r.title}</dt>
                  <dd className="max-w-xl text-lg leading-relaxed text-[var(--muted)]">{r.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* COMPLAN */}
        <section id="complan" aria-labelledby="complan-title" className="bg-[var(--red)] text-white">
          <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8">
            <div className="grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <h2 id="complan-title" data-split className="font-bric text-[2.3rem] font-extrabold leading-[1.03] tracking-[-0.03em] sm:text-6xl">
                One code to join. Every reward written down.
              </h2>
              <div>
                <p data-reveal className="text-lg leading-relaxed text-white/90">
                  Your activation code comes from the member who invited you or an authorized reseller. There&apos;s no payment inside Encodra.
                </p>
                <a
                  data-reveal
                  href={links.earning}
                  className="press mt-7 inline-flex h-12 items-center justify-center rounded-full bg-white px-7 font-semibold text-[var(--ink)] hover:bg-[var(--paper)]"
                >
                  Read the full complan
                </a>
              </div>
            </div>
            <dl data-stagger className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/25 bg-white/25 lg:grid-cols-4">
              {[
                ["Activation code", peso(complan.activationPrice), "One-time, single-use"],
                ["Direct referral", peso(complan.referralBonus), "Per friend's first login"],
                ["Invite tiers", complan.inviteTiers.join(" / "), "Invites per day"],
                ["Min. withdrawal", peso(complan.minWithdrawal), "Per wallet"],
              ].map(([k, v, n]) => (
                <div key={k} className="bg-[var(--red)] p-5 sm:p-6">
                  <dt className="text-sm text-white/80">{k}</dt>
                  <dd className="font-bric mt-2 text-2xl font-extrabold tabular-nums sm:text-3xl">{v}</dd>
                  <dd className="mt-1 text-sm text-white/75">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-[860px] px-5 py-24 sm:px-8 sm:py-28">
          <h2 id="faq-title" data-split className={`${h2} text-center`}>
            Questions, answered
          </h2>
          <div data-stagger className="mt-12 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="rounded-2xl border border-[var(--rule)] bg-[var(--sheet)] px-6">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-6 py-5 text-lg font-semibold">
                  {f.q}
                  <Plus size={20} className="faq-sign shrink-0 text-[var(--red)]" aria-hidden />
                </summary>
                <p className="pb-6 leading-relaxed text-[var(--muted)]">{f.a}</p>
              </details>
            ))}
          </div>
          <p data-reveal className="mt-8 text-center text-[var(--muted)]">
            Still unsure?{" "}
            <a href={links.support} className="font-semibold text-[var(--red)] hover:underline">
              Ask our support team
            </a>
          </p>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[var(--ink)] text-white">
        <div className="mx-auto max-w-[1200px] px-5 pt-20 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-16 md:flex-row md:items-end">
            <p data-split className="font-bric max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Got your activation code? Register in a minute.
            </p>
            <a
              data-reveal
              href={links.register}
              className="press inline-flex h-14 shrink-0 items-center gap-2 rounded-full bg-[var(--red)] px-8 font-semibold hover:bg-[var(--red-deep)]"
            >
              Register now
              <ArrowRight size={18} weight="bold" aria-hidden />
            </a>
          </div>
          <div className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <p className="font-bric text-lg font-bold">Encodra Digital</p>
              <p className="mt-3 max-w-xs leading-relaxed text-white/70">
                A Philippine online encoding and referral earning platform, made for your phone.
              </p>
              <a href="mailto:encodradigital@gmail.com" className="mt-4 inline-flex min-h-11 items-center gap-2 text-white/90 hover:text-white">
                <Envelope size={18} aria-hidden />
                encodradigital@gmail.com
              </a>
            </div>
            {[
              { t: "Company", i: [["About us", links.about], ["How it works", links.howItWorks], ["Earning & rewards", links.earning]] },
              { t: "Help", i: [["FAQ", links.faq], ["Help & support", links.support], ["User guidelines", links.guidelines]] },
              { t: "Legal", i: [["Terms & conditions", links.terms], ["Privacy policy", links.privacy]] },
            ].map((c) => (
              <div key={c.t}>
                <h3 className="font-semibold">{c.t}</h3>
                <ul className="mt-4 space-y-3">
                  {c.i.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="text-white/70 transition-colors hover:text-white">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="border-t border-white/15 py-6 text-sm text-white/60">© 2026 Encodra Digital. All rights reserved.</p>
        </div>
        <VersionSwitch />
      </footer>
    </>
  );
}
