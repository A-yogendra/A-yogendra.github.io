import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

type Head = { x: number; y: number; r: number; hidden: boolean };

/** Deterministic pseudo-random generator so the crowd is identical on every visit. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function buildCrowd(): Head[] {
  const rand = rng(20240314);
  const heads: Head[] = [];
  const rows = 6;
  for (let row = 0; row < rows; row++) {
    const depth = row / (rows - 1); // 0 = far, 1 = near
    const r = 7 + depth * 13;
    const y = 40 + row * 48 + depth * depth * 34;
    const gap = r * 2.9;
    const offset = (row % 2) * gap * 0.5 + rand() * 8;
    for (let x = 18 + offset; x < 702; x += gap + rand() * 6) {
      heads.push({ x: x + (rand() - 0.5) * 6, y: y + (rand() - 0.5) * 8, r: r * (0.9 + rand() * 0.2), hidden: rand() < 0.12 });
    }
  }
  return heads;
}

export function Crowd() {
  const heads = useMemo(buildCrowd, []);
  const detectable = useMemo(() => heads.map((h, i) => ({ ...h, i })).filter((h) => !h.hidden), [heads]);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const reduce = useReducedMotion();
  const [found, setFound] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setFound(detectable.length);
      return;
    }
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setFound(n);
      if (n >= detectable.length) window.clearInterval(id);
    }, 38);
    return () => window.clearInterval(id);
  }, [inView, reduce, detectable.length]);

  // detect in an order that sweeps near-to-far like a scan
  const order = useMemo(() => {
    const sorted = [...detectable].sort((a, b) => b.y - a.y || a.x - b.x);
    const rank = new Map<number, number>();
    sorted.forEach((h, k) => rank.set(h.i, k));
    return rank;
  }, [detectable]);

  return (
    <div ref={ref} className="relative">
      <svg viewBox="0 0 720 360" className="block h-auto w-full" role="img" aria-label={`Illustrated crowd with ${detectable.length} detected faces`}>
        <rect width="720" height="360" fill="#151a20" />
        {heads.map((h, i) => (
          <g key={i} opacity={0.55 + (h.r / 20) * 0.45}>
            <path d={`M${h.x - h.r * 1.7} ${h.y + h.r * 3.2} Q${h.x} ${h.y + h.r * 0.6} ${h.x + h.r * 1.7} ${h.y + h.r * 3.2}Z`} fill="#3b434d" />
            <ellipse cx={h.x} cy={h.y} rx={h.r} ry={h.r * 1.18} fill={h.hidden ? "#2a3038" : "#8b939c"} />
          </g>
        ))}
        {detectable.map((h) => {
          const k = order.get(h.i) ?? 0;
          if (k >= found) return null;
          const w = h.r * 2.3;
          const ht = h.r * 2.7;
          return (
            <rect
              key={`b${h.i}`}
              x={h.x - w / 2}
              y={h.y - ht / 2}
              width={w}
              height={ht}
              fill="none"
              stroke="#22d36b"
              strokeWidth={h.r > 12 ? 1.6 : 1.1}
              className="crowd-box"
            />
          );
        })}
      </svg>
      <div className="absolute left-3 top-3 bg-detect-chip px-2 py-1 font-mono text-[12px] font-medium text-ink tabular">
        faces: {found.toString().padStart(2, "0")}
      </div>
      <style>{`
        @keyframes crowd-lock { from { opacity: 0; transform: scale(1.6); } to { opacity: 1; transform: scale(1); } }
        .crowd-box { transform-box: fill-box; transform-origin: center; animation: crowd-lock .45s cubic-bezier(.16,1,.3,1) both; }
        @media (prefers-reduced-motion: reduce) { .crowd-box { animation: none; } }
      `}</style>
    </div>
  );
}
