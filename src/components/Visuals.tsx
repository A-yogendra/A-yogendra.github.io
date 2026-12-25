import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Detect } from "./Detect";
import { Check, Cross } from "./Icons";

/** Advances 0 → steps as time passes once the element is in view. */
function usePhase(steps: number, interval = 1400, startDelay = 900) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const timers: number[] = [];
    for (let i = 1; i <= steps; i++) {
      timers.push(window.setTimeout(() => setPhase(i), startDelay + (i - 1) * interval));
    }
    return () => timers.forEach(clearTimeout);
  }, [inView, reduce, steps, interval, startDelay]);
  return { ref, phase: reduce && inView ? steps : phase, inView };
}

function Count({ to, from, run, className = "" }: { to: number; from: number; run: boolean; className?: string }) {
  const [v, setV] = useState(from);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!run || reduce) return;
    const c = animate(from, to, { duration: 1.1, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [run, from, to, reduce]);
  return <span className={`tabular ${className}`}>{reduce && run ? to : v}</span>;
}

export function Frame({ file, children, caption }: { file: string; children: ReactNode; caption: string }) {
  return (
    <figure className="relative">
      <div className="overflow-hidden rounded-[3px] border border-line bg-panel shadow-[0_18px_40px_-24px_rgba(13,16,20,0.35)]">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[11px] text-ink-3">
          <span className="truncate">{file}</span>
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
          </span>
        </div>
        <div className="p-5 pt-8 sm:p-7 sm:pt-9">{children}</div>
      </div>
      <figcaption className="mt-2.5 font-mono text-[11px] text-ink-3">{caption}</figcaption>
    </figure>
  );
}

/* ---------------- InsureSure: claim readiness ---------------- */

export function InsureSureVisual() {
  const { ref, phase, inView } = usePhase(2, 1600, 1100);
  const fixed = phase >= 1;
  const approved = phase >= 2;
  const rules: { text: string; detail?: string; ok: boolean; target?: boolean }[] = [
    { text: "Policy active on admission date", ok: true },
    { text: "Waiting period served", detail: "24 / 24 months", ok: true },
    { text: "Diagnosis not excluded", detail: "ICD-10 K35.8", ok: true },
    { text: "Room rent within plan limit", ok: true },
    {
      text: "Discharge summary legible",
      detail: fixed ? "re-uploaded, sharp" : "blurry scan, sharpness 0.0",
      ok: fixed,
      target: true,
    },
  ];
  return (
    <Frame file="insuresure / claims / CLM-0007 / readiness" caption="Demo claim from the project's seeded data. The score and payout match its end-to-end demo.">
      <div ref={ref} className="grid gap-7 sm:grid-cols-[auto_1fr] sm:gap-9">
        <div className="flex flex-row items-end gap-5 sm:flex-col sm:items-start sm:gap-2">
          <div className="font-mono text-[11px] text-ink-3">readiness score</div>
          <div className="font-display text-7xl font-semibold leading-none tracking-[-0.04em]">
            <Count from={55} to={fixed ? 95 : 55} run={inView} />
          </div>
          <div
            className={`rounded-[2px] px-2 py-1 font-mono text-[11px] font-medium transition-colors duration-500 ${
              fixed ? "bg-detect-soft text-[#0b6b35]" : "bg-[#fdecc8] text-warn"
            }`}
          >
            {fixed ? "ready to submit" : "action required"}
          </div>
        </div>
        <ul className="space-y-3.5 text-[14px]">
          {rules.map((r) => {
            const row = (
              <span className="flex items-start gap-2.5">
                <span
                  className={`mt-[1px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                    r.ok ? "bg-detect text-white" : "bg-crit text-white"
                  }`}
                >
                  {r.ok ? <Check className="h-3 w-3" /> : <Cross className="h-3 w-3" />}
                </span>
                <span>
                  <span className="text-ink">{r.text}</span>
                  {r.detail ? <span className="block font-mono text-[11px] text-ink-3">{r.detail}</span> : null}
                </span>
              </span>
            );
            return (
              <li key={r.text}>
                {r.target ? (
                  <Detect
                    as="div"
                    label={fixed ? "document-ok" : "blurry-document"}
                    score={fixed ? "0.98" : "0.93"}
                    tone={fixed ? "detect" : "warn"}
                    pad={7}
                    delay={0.3}
                    chipSide="bottom"
                  >
                    {row}
                  </Detect>
                ) : (
                  row
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <motion.div
        initial={false}
        animate={{ opacity: approved ? 1 : 0.35 }}
        transition={{ duration: 0.6 }}
        className="mt-9 flex flex-wrap items-baseline justify-between gap-2 border-t border-line pt-4"
      >
        <span className="font-mono text-[11px] text-ink-3">officer decision</span>
        <span className="text-[15px]">
          {approved ? (
            <>
              Approved <span className="font-semibold tabular">₹91,125</span>
            </>
          ) : (
            "Waiting for submission"
          )}
        </span>
      </motion.div>
    </Frame>
  );
}

/* ---------------- Tri-Pillar: three modules ---------------- */

export function TriPillarVisual() {
  const { ref, inView } = usePhase(1);
  const sleep = [6.5, 7.2, 5.8, 7.8, 8.1, 6.9, 7.4];
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <Frame file="tri-pillar / dashboard" caption="Illustrative data. The layout mirrors the app's three modules.">
      <div ref={ref} className="grid gap-8 sm:grid-cols-3 sm:gap-5">
        <Detect as="div" label="academic" score="0.99" delay={0.1} pad={8} show={inView}>
          <div className="space-y-3">
            <div className="font-display text-lg font-semibold">Academic</div>
            {[
              ["DBMS assignment 3", "Fri"],
              ["OS lab record", "Mon"],
              ["CN quiz prep", "Wed"],
            ].map(([t, d]) => (
              <div key={t} className="flex justify-between gap-2 border-b border-line pb-2 text-[13px] last:border-0">
                <span>{t}</span>
                <span className="font-mono text-[11px] text-ink-3">{d}</span>
              </div>
            ))}
          </div>
        </Detect>
        <Detect as="div" label="wellness" score="0.98" delay={0.35} pad={8} show={inView}>
          <div>
            <div className="font-display text-lg font-semibold">Wellness</div>
            <div className="mt-1 font-mono text-[11px] text-ink-3">sleep, hours</div>
            <div className="mt-3 flex h-24 items-end gap-1.5">
              {sleep.map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <motion.div
                    className="w-full rounded-[2px] bg-ink"
                    initial={false}
                    animate={{ height: inView ? `${(h / 9) * 72}px` : "0px" }}
                    transition={{ duration: 0.8, delay: 0.5 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <span className="font-mono text-[10px] text-ink-3">{days[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </Detect>
        <Detect as="div" label="finance" score="0.98" delay={0.6} pad={8} show={inView}>
          <div>
            <div className="font-display text-lg font-semibold">Finance</div>
            <div className="mt-1 font-mono text-[11px] text-ink-3">this month</div>
            <div className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] tabular">₹4,820</div>
            <div className="text-[13px] text-ink-2">of ₹8,000 budget</div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-ground-2">
              <motion.div
                className="h-full bg-detect"
                initial={false}
                animate={{ width: inView ? "60%" : "0%" }}
                transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </Detect>
      </div>
    </Frame>
  );
}

/* ---------------- Emotion recommendations ---------------- */

export function EmotionVisual() {
  const { ref, inView } = usePhase(1);
  const probs: [string, number][] = [
    ["happy", 0.91],
    ["neutral", 0.05],
    ["surprise", 0.02],
    ["sad", 0.01],
  ];
  return (
    <Frame file="emotion-recsys / capture" caption="Illustration of one capture: the face is drawn, the flow matches the app.">
      <div ref={ref} className="grid items-center gap-8 sm:grid-cols-[1fr_1.15fr]">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[220px] rounded-[2px] bg-ground-2">
          <div className="absolute inset-0 grid place-items-center">
            <Detect as="div" label="face" score="0.99" pad={10} delay={0.2} show={inView}>
              <svg viewBox="0 0 120 140" className="h-36 w-32 text-ink" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
                <path d="M60 10c-26 0-42 20-42 48 0 34 18 62 42 62s42-28 42-62c0-28-16-48-42-48Z" />
                <path d="M36 52c4-4 12-5 17-1M67 51c5-4 13-3 17 1" />
                <circle cx="44" cy="64" r="3.5" fill="currentColor" stroke="none" />
                <circle cx="76" cy="64" r="3.5" fill="currentColor" stroke="none" />
                <path d="M60 68v14l-5 3" />
                <path d="M42 96c10 10 26 10 36 0" />
              </svg>
            </Detect>
          </div>
        </div>
        <div>
          <div className="font-mono text-[11px] text-ink-3">DeepFace emotion scores</div>
          <ul className="mt-3 space-y-2.5">
            {probs.map(([k, p], i) => (
              <li key={k} className="grid grid-cols-[64px_1fr_40px] items-center gap-3 text-[13px]">
                <span className={i === 0 ? "font-semibold" : "text-ink-2"}>{k}</span>
                <span className="h-2 overflow-hidden rounded-full bg-ground-2">
                  <motion.span
                    className={`block h-full ${i === 0 ? "bg-detect" : "bg-ink-3"}`}
                    initial={false}
                    animate={{ width: inView ? `${Math.max(p * 100, 2)}%` : "0%" }}
                    transition={{ duration: 0.9, delay: 0.6 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  />
                </span>
                <span className="text-right font-mono text-[11px] tabular text-ink-3">{p.toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 font-mono text-[11px] text-ink-3">recommended for happy</div>
          <ul className="mt-2 divide-y divide-line border-y border-line text-[13px]">
            {[
              ["Music", "Upbeat playlist"],
              ["Quote", "Something to keep the mood"],
              ["Video", "Feel-good picks"],
            ].map(([k, v]) => (
              <li key={k} className="flex justify-between gap-3 py-2">
                <span className="text-ink-3">{k}</span>
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

/* ---------------- Health orchestrator ---------------- */

type Svc = { name: string; cpu: number; lat: number; state: "healthy" | "degraded" | "critical" };

export function OrchestratorVisual() {
  const { ref, phase } = usePhase(3, 1500, 900);
  const order: Svc =
    phase === 0
      ? { name: "order-processing", cpu: 0.52, lat: 70, state: "healthy" }
      : phase === 1
        ? { name: "order-processing", cpu: 0.78, lat: 118, state: "degraded" }
        : phase === 2
          ? { name: "order-processing", cpu: 0.91, lat: 164, state: "critical" }
          : { name: "order-processing", cpu: 0.41, lat: 62, state: "healthy" };
  const services: Svc[] = [
    { name: "auth", cpu: 0.3, lat: 50, state: "healthy" },
    { name: "user-profile", cpu: 0.21, lat: 41, state: "healthy" },
    { name: "product-catalog", cpu: 0.44, lat: 63, state: "healthy" },
    order,
  ];
  const pill = {
    healthy: "bg-detect-soft text-[#0b6b35]",
    degraded: "bg-[#fdecc8] text-warn",
    critical: "bg-[#fde0e0] text-crit",
  } as const;
  const log = [
    "12:04:01  order-processing  latency trending up",
    "12:04:03  predicted failure: resource exhaustion",
    "12:04:04  action: restart container → healthy",
  ].slice(0, phase);
  return (
    <Frame file="health-orchestrator / live" caption="Simulated fleet; the services and thresholds are the project's own configuration.">
      <div ref={ref}>
        <div className="grid grid-cols-[minmax(0,1fr)_40px_52px_70px] gap-2 border-b sm:grid-cols-[minmax(0,1fr)_52px_64px_84px] sm:gap-3 border-line pb-2 font-mono text-[11px] text-ink-3">
          <span>service</span>
          <span className="text-right">cpu</span>
          <span className="text-right">latency</span>
          <span className="text-right">state</span>
        </div>
        <ul>
          {services.map((s) => {
            const row = (
              <div className="grid grid-cols-[minmax(0,1fr)_40px_52px_70px] items-center gap-2 py-2.5 text-[12.5px] sm:grid-cols-[minmax(0,1fr)_52px_64px_84px] sm:gap-3 sm:text-[13px]">
                <span className="break-words leading-tight">{s.name}</span>
                <span className="text-right font-mono text-[12px] tabular">{s.cpu.toFixed(2)}</span>
                <span className="text-right font-mono text-[12px] tabular">{s.lat}ms</span>
                <span className="text-right">
                  <span className={`rounded-[2px] px-1.5 py-0.5 font-mono text-[11px] transition-colors duration-500 ${pill[s.state]}`}>
                    {s.state}
                  </span>
                </span>
              </div>
            );
            return (
              <li key={s.name} className="border-b border-line last:border-0">
                {s.name === "order-processing" ? (
                  <Detect
                    as="div"
                    label={phase >= 3 ? "healed" : "failure-predicted"}
                    score={phase >= 3 ? "1.00" : "0.88"}
                    tone={phase >= 3 ? "detect" : phase === 2 ? "crit" : "warn"}
                    pad={5}
                    show={phase >= 1}
                    chipSide="bottom"
                  >
                    {row}
                  </Detect>
                ) : (
                  row
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-8 min-h-[66px] space-y-1 font-mono text-[11px] text-ink-2">
          {log.map((l) => (
            <motion.div key={l} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
              {l}
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export const visuals = {
  insuresure: InsureSureVisual,
  tripillar: TriPillarVisual,
  emotion: EmotionVisual,
  orchestrator: OrchestratorVisual,
};
