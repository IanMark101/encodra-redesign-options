import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="max-w-md">
        <div className="flex justify-center">
          <Logo />
        </div>
        <h1 className="mt-10 font-display text-3xl font-bold tracking-tight">This page is part of the full Encodra app</h1>
        <p className="mt-4 text-lg leading-relaxed text-mist">
          This preview includes the redesigned landing and log in pages only. Info pages like About, FAQ, and Terms stay as they are in the live system.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="press inline-flex h-12 items-center justify-center rounded-xl bg-brand px-6 font-semibold text-white hover:bg-brand-hover">
            Back to Version 1
          </Link>
          <Link href="/v2" className="press inline-flex h-12 items-center justify-center rounded-xl border border-line px-6 font-semibold hover:bg-panel-2">
            Back to Version 2
          </Link>
        </div>
      </div>
    </main>
  );
}
