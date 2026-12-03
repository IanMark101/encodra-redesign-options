// Client-side practice puzzles that mirror the three real Encodra task types.
// Preview only: production practice uses /api/practice so answers never reach the client.

export type PuzzleKind = "numbers" | "color" | "captcha";

export type Puzzle = {
  kind: PuzzleKind;
  prompt: string;
  answer: string;
  accept?: string[];
  glyphs?: { ch: string; rot: number; dy: number; scale: number }[];
  shapes?: { type: "circle" | "square" | "triangle" | "star"; color: string; x: number; y: number; size: number }[];
  noise?: string[];
};

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(arr: readonly T[]) => arr[Math.floor(Math.random() * arr.length)];

const COLORS = [
  { en: "red", tl: "pula", hex: "#e11d2e" },
  { en: "blue", tl: "asul", hex: "#2563eb" },
  { en: "yellow", tl: "dilaw", hex: "#eab308" },
  { en: "green", tl: "berde", hex: "#16a34a" },
] as const;

const SHAPES = ["circle", "square", "triangle", "star"] as const;

function noiseLines(n: number, w: number, h: number) {
  return Array.from({ length: n }, () => {
    const y1 = rand(10, h - 10);
    const y2 = rand(10, h - 10);
    return `M0 ${y1.toFixed(1)} C ${(w * 0.3).toFixed(0)} ${rand(0, h).toFixed(1)}, ${(w * 0.7).toFixed(0)} ${rand(0, h).toFixed(1)}, ${w} ${y2.toFixed(1)}`;
  });
}

function glyphs(text: string) {
  return text.split("").map((ch) => ({ ch, rot: rand(-22, 22), dy: rand(-9, 9), scale: rand(0.88, 1.15) }));
}

export function makePuzzle(kind: PuzzleKind): Puzzle {
  if (kind === "numbers") {
    const answer = Array.from({ length: 5 }, () => Math.floor(Math.random() * 10)).join("");
    return { kind, prompt: "Type the numbers you see", answer, glyphs: glyphs(answer), noise: noiseLines(3, 300, 96) };
  }
  if (kind === "captcha") {
    const pool = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
    const answer = Array.from({ length: 5 }, () => pick(pool.split(""))).join("");
    return { kind, prompt: "Type the captcha exactly (case-sensitive)", answer, glyphs: glyphs(answer), noise: noiseLines(5, 300, 96) };
  }
  // color: four distinct shapes, ask for one's color
  const colors = [...COLORS].sort(() => Math.random() - 0.5);
  const shapes = SHAPES.map((type, i) => ({ type, color: colors[i].hex, x: 38 + i * 75, y: rand(34, 62), size: rand(26, 34) }));
  const target = pick(SHAPES);
  const c = colors[SHAPES.indexOf(target)];
  return {
    kind,
    prompt: `What color is the ${target}?`,
    answer: c.en,
    accept: [c.en, c.tl],
    shapes,
  };
}

export function check(p: Puzzle, input: string) {
  const v = input.trim();
  if (p.kind === "captcha") return v === p.answer;
  if (p.kind === "color") return (p.accept ?? [p.answer]).includes(v.toLowerCase());
  return v.replace(/\s/g, "") === p.answer;
}

function Shape({ s }: { s: NonNullable<Puzzle["shapes"]>[number] }) {
  const { x, y, size: r, color } = s;
  if (s.type === "circle") return <circle cx={x} cy={y} r={r / 2} fill={color} />;
  if (s.type === "square") return <rect x={x - r / 2} y={y - r / 2} width={r} height={r} rx={3} fill={color} />;
  if (s.type === "triangle")
    return <polygon points={`${x},${y - r / 2} ${x + r / 2},${y + r / 2} ${x - r / 2},${y + r / 2}`} fill={color} />;
  const pts = Array.from({ length: 10 }, (_, i) => {
    const rad = i % 2 === 0 ? r / 2 : r / 4.4;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    return `${(x + rad * Math.cos(a)).toFixed(1)},${(y + rad * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return <polygon points={pts} fill={color} />;
}

/** Light canvas in both themes, like production's .task-image (keeps OCR/color legibility). */
export function PuzzleArt({ p, label }: { p: Puzzle; label?: string }) {
  return (
    <svg viewBox="0 0 300 96" className="block h-auto w-full rounded-xl bg-[#f7f7f5]" role="img" aria-label={label ?? p.prompt}>
      {p.noise?.map((d, i) => (
        <path key={i} d={d} stroke={i % 2 ? "#9aa0aa" : "#c9a7a9"} strokeWidth={1.4} fill="none" />
      ))}
      {p.glyphs?.map((g, i) => (
        <text
          key={i}
          x={42 + i * 54}
          y={60 + g.dy}
          fontSize={(p.kind === "numbers" ? 44 : 40) * g.scale}
          fontWeight={700}
          fontFamily={p.kind === "captcha" ? "Georgia, 'Times New Roman', serif" : "'Trebuchet MS', Verdana, sans-serif"}
          fill={["#1f2937", "#7f1d1d", "#1e3a8a"][i % 3]}
          textAnchor="middle"
          transform={`rotate(${g.rot.toFixed(1)} ${42 + i * 54} ${60 + g.dy})`}
        >
          {g.ch}
        </text>
      ))}
      {p.shapes?.map((s, i) => <Shape key={i} s={s} />)}
    </svg>
  );
}
