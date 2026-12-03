"use client";

import { useEffect, useState } from "react";
import { CheckCircle, NumberSquareFive } from "@phosphor-icons/react";
import { makePuzzle, PuzzleArt, type Puzzle } from "./practice/puzzles";

const TARGET = 20; // batch point target (production uses 15 / 20 / 25 per category)

type Phase = "typing" | "done";

/** Looping preview of a Typing Numbers task: read digits, type them, earn a point. */
export function TaskDemo() {
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [chars, setChars] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [points, setPoints] = useState(16);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setPuzzle(makePuzzle("numbers"));
  }, []);

  useEffect(() => {
    if (!puzzle) return;
    if (reduced) {
      setChars(puzzle.answer.length);
      setPhase("done");
      return;
    }
    if (phase === "typing") {
      if (chars < puzzle.answer.length) {
        const t = setTimeout(() => setChars((c) => c + 1), 160 + Math.random() * 140);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => {
        setPhase("done");
        setPoints((p) => (p >= TARGET ? 1 : p + 1));
      }, 350);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setPuzzle(makePuzzle("numbers"));
      setChars(0);
      setPhase("typing");
    }, 1800);
    return () => clearTimeout(t);
  }, [chars, phase, puzzle, reduced]);

  const batchDone = points >= TARGET;

  return (
    <div className="relative w-full max-w-[420px]" role="img" aria-label="Preview of a Typing Numbers encoding task">
      <div className="rounded-3xl border border-white/10 bg-[#191c22] p-5 shadow-[0_30px_80px_-20px_rgba(208,16,28,0.35)] sm:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-[#d6dae1]">
            <NumberSquareFive size={20} className="text-[#ff4d57]" aria-hidden />
            Typing Numbers
          </div>
          <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-[#c5cad3]">Sample task</span>
        </div>

        <div className="mt-5 aspect-[300/96]">{puzzle && <PuzzleArt p={puzzle} />}</div>

        <div className="mt-4">
          <p className="text-xs text-[#9aa0aa]">Your answer</p>
          <div
            className={`mt-1.5 flex h-12 items-center rounded-xl border px-3.5 font-display text-lg tracking-[0.3em] text-white tabular-nums transition-colors ${
              phase === "done" ? "border-emerald-400/60 bg-emerald-400/[0.06]" : "border-white/15 bg-black/30"
            }`}
          >
            <span>{puzzle?.answer.slice(0, chars)}</span>
            {phase === "typing" && <span className="caret ml-px inline-block h-5 w-[2px] bg-[#ff4d57]" />}
            {phase === "done" && <CheckCircle size={20} weight="fill" className="ml-auto text-emerald-400" aria-hidden />}
          </div>
        </div>

        <div className="mt-5 border-t border-white/10 pt-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs text-[#9aa0aa]">Batch progress</p>
              <p className="font-display text-2xl font-bold text-white tabular-nums">
                <span key={points} className={`inline-block ${phase === "done" ? "credit" : ""}`}>
                  {points}
                </span>
                <span className="text-base font-semibold text-[#9aa0aa]"> / {TARGET} points</span>
              </p>
            </div>
            <p
              className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-all duration-300 ${
                phase === "done" ? "translate-y-0 bg-[#d0101c] text-white opacity-100" : "translate-y-1 opacity-0"
              }`}
            >
              {batchDone ? "Batch paid to wallet" : "+1 point"}
            </p>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full origin-left rounded-full bg-[#d0101c] transition-transform duration-500 ease-out"
              style={{ transform: `scaleX(${points / TARGET})` }}
            />
          </div>
        </div>
      </div>

      {/* pixel squares from the Encodra mark */}
      <div className="pointer-events-none absolute -left-5 top-10 hidden grid-cols-2 gap-1.5 sm:grid" aria-hidden>
        <span className="size-2.5 rounded-[3px] bg-[#d0101c]" />
        <span className="size-2.5" />
        <span className="size-2.5 rounded-[3px] bg-[#d0101c]/60" />
        <span className="size-2.5 rounded-[3px] bg-[#d0101c]" />
      </div>
    </div>
  );
}
