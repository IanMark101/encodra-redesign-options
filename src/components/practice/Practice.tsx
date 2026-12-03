"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle, XCircle } from "@phosphor-icons/react";
import { check, makePuzzle, PuzzleArt, type Puzzle, type PuzzleKind } from "./puzzles";
import { taskTypes } from "../site";

const FREE_SOLVES = 5;

type Tone = "dark" | "light";
const styles: Record<Tone, Record<string, string>> = {
  dark: {
    card: "border border-line bg-panel",
    tabs: "bg-panel-2",
    tabOn: "bg-brand text-white",
    tabOff: "text-mist hover:text-ink",
    muted: "text-mist",
    input: "border-line bg-bg text-ink focus:border-accent",
    btn: "bg-brand text-white hover:bg-brand-hover",
    track: "bg-panel-2",
    fill: "bg-brand",
  },
  light: {
    card: "border border-[var(--rule)] bg-[var(--sheet)]",
    tabs: "bg-[var(--paper)]",
    tabOn: "bg-[var(--ink)] text-white",
    tabOff: "text-[var(--muted)] hover:text-[var(--ink)]",
    muted: "text-[var(--muted)]",
    input: "border-[var(--rule)] bg-[var(--paper)] text-[var(--ink)] focus:border-[var(--red)]",
    btn: "bg-[var(--red)] text-white hover:bg-[var(--red-deep)]",
    track: "bg-[var(--paper)]",
    fill: "bg-[var(--red)]",
  },
};

export function Practice({ tone = "dark" }: { tone?: Tone }) {
  const s = styles[tone];
  const [kind, setKind] = useState<PuzzleKind>("numbers");
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<"right" | "wrong" | null>(null);
  const [solved, setSolved] = useState(0);
  const inputId = useId();
  const statusId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  // Generate on the client only (random → would mismatch SSR)
  useEffect(() => setPuzzle(makePuzzle(kind)), [kind]);

  const done = solved >= FREE_SOLVES;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!puzzle || !value.trim() || done) return;
    const ok = check(puzzle, value);
    setResult(ok ? "right" : "wrong");
    if (ok) setSolved((n) => n + 1);
    setValue("");
    setPuzzle(makePuzzle(kind));
    inputRef.current?.focus();
  };

  return (
    <div className={`rounded-3xl p-5 sm:p-7 ${s.card}`}>
      <div role="tablist" aria-label="Task type" className={`grid grid-cols-3 gap-1 rounded-2xl p-1 ${s.tabs}`}>
        {taskTypes.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={kind === t.id}
            onClick={() => {
              setKind(t.id);
              setResult(null);
              setValue("");
            }}
            className={`press min-h-11 cursor-pointer rounded-xl px-2 py-2 text-[13px] font-semibold leading-tight sm:text-sm ${kind === t.id ? s.tabOn : s.tabOff}`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <p className={`mt-4 text-sm ${s.muted}`}>{taskTypes.find((t) => t.id === kind)?.body}</p>

      <div className="mt-4 aspect-[300/96] w-full">
        {puzzle ? <PuzzleArt key={puzzle.answer + puzzle.prompt} p={puzzle} label={`Practice puzzle: ${puzzle.prompt}`} /> : <div className="h-full rounded-xl bg-[#f7f7f5]" />}
      </div>

      <form onSubmit={submit} className="mt-4">
        <label htmlFor={inputId} className="block text-sm font-semibold">
          {puzzle?.prompt ?? "Loading puzzle"}
        </label>
        <div className="mt-2 flex gap-2">
          <input
            ref={inputRef}
            id={inputId}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            inputMode={kind === "numbers" ? "numeric" : "text"}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            disabled={done}
            aria-describedby={statusId}
            placeholder={kind === "color" ? "e.g. red or pula" : ""}
            className={`h-12 min-w-0 flex-1 rounded-xl border px-4 text-base outline-none transition-colors disabled:opacity-50 ${s.input}`}
          />
          <button type="submit" disabled={done} className={`press h-12 cursor-pointer rounded-xl px-5 font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${s.btn}`}>
            Check
          </button>
        </div>
      </form>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p id={statusId} role="status" aria-live="polite" className="flex min-h-6 items-center gap-1.5 text-sm font-medium">
          {result === "right" && (
            <span key={solved} className="credit flex items-center gap-1.5 text-emerald-500">
              <CheckCircle size={18} weight="fill" aria-hidden /> Correct, +1 point
            </span>
          )}
          {result === "wrong" && (
            <span className="flex items-center gap-1.5 text-[#ff6b73]">
              <XCircle size={18} weight="fill" aria-hidden /> Not quite. Here&apos;s a new one.
            </span>
          )}
        </p>
        <p className={`text-sm tabular-nums ${s.muted}`}>
          {solved}/{FREE_SOLVES} free solves
        </p>
      </div>
      <div className={`mt-2 h-1.5 overflow-hidden rounded-full ${s.track}`} aria-hidden>
        <div className={`h-full origin-left rounded-full transition-transform duration-500 ${s.fill}`} style={{ transform: `scaleX(${solved / FREE_SOLVES})` }} />
      </div>
      {done && <p className={`mt-3 text-sm ${s.muted}`}>That&apos;s today&apos;s free practice. Members earn real points on every correct solve.</p>}
    </div>
  );
}
