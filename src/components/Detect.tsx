import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

type Tone = "detect" | "warn" | "crit";

const toneClass: Record<Tone, { box: string; chip: string }> = {
  detect: { box: "border-detect", chip: "bg-detect-chip text-ink" },
  warn: { box: "border-warn", chip: "bg-warn-chip text-ink" },
  crit: { box: "border-crit", chip: "bg-crit-chip text-ink" },
};

type Props = {
  children: ReactNode;
  label: string;
  score?: string;
  tone?: Tone;
  /** seconds after entering view */
  delay?: number;
  /** distance (px) between the content and the box */
  pad?: number;
  /** start immediately instead of waiting to scroll into view */
  immediate?: boolean;
  /** externally controlled visibility (overrides in-view) */
  show?: boolean;
  className?: string;
  chipSide?: "top" | "bottom";
  as?: "span" | "div";
};

/**
 * Draws a bounding box with corner ticks and a label chip around its children,
 * the way a detection model marks what it found. The box starts loose and
 * faint, then locks onto the content.
 */
export function Detect({
  children,
  label,
  score,
  tone = "detect",
  delay = 0,
  pad = 6,
  immediate = false,
  show,
  className = "",
  chipSide = "top",
  as = "span",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const visible = show ?? (immediate || inView);
  const t = toneClass[tone];
  const loose = pad * 3.2;

  const Wrapper = as === "div" ? motion.div : motion.span;

  return (
    <Wrapper
      ref={ref as never}
      data-detect={label}
      data-score={score}
      data-delay={delay}
      className={`relative ${as === "span" ? "inline-block" : "block"} ${className}`}
    >
      {children}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute"
        initial={false}
        animate={
          visible
            ? { top: -pad, left: -pad, right: -pad, bottom: -pad, opacity: 1 }
            : { top: -loose, left: -loose, right: -loose, bottom: -loose, opacity: 0 }
        }
        transition={reduce ? { duration: 0 } : { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className={`absolute inset-0 border-[1.5px] ${t.box} opacity-80`} />
        {(["tl", "tr", "bl", "br"] as const).map((c) => (
          <span
            key={c}
            className={`absolute h-3 w-3 ${t.box} ${
              c === "tl"
                ? "-left-[1.5px] -top-[1.5px] border-l-[3px] border-t-[3px]"
                : c === "tr"
                  ? "-right-[1.5px] -top-[1.5px] border-r-[3px] border-t-[3px]"
                  : c === "bl"
                    ? "-bottom-[1.5px] -left-[1.5px] border-b-[3px] border-l-[3px]"
                    : "-bottom-[1.5px] -right-[1.5px] border-b-[3px] border-r-[3px]"
            }`}
          />
        ))}
        <motion.span
          className={`absolute left-[-1.5px] whitespace-nowrap px-1.5 py-[3px] font-mono text-[11px] font-medium leading-none tracking-tight tabular ${t.chip} ${
            chipSide === "top" ? "bottom-full" : "top-full"
          }`}
          initial={false}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: chipSide === "top" ? 4 : -4 }}
          transition={reduce ? { duration: 0 } : { duration: 0.35, delay: delay + 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {label}
          {score ? <span className="ml-1.5 opacity-70">{score}</span> : null}
        </motion.span>
      </motion.span>
    </Wrapper>
  );
}
