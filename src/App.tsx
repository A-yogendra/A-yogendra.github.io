import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Crowd } from "./components/Crowd";
import { Detect } from "./components/Detect";
import { ArrowDown, ArrowUpRight, GitHub, LinkedIn, Mail } from "./components/Icons";
import { visuals } from "./components/Visuals";
import { education, profile, projects, research, toolkit, type Project } from "./data";

const YEAR = new Date().getFullYear();
const wrap = "mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12";

function useViewport() {
  const [size, setSize] = useState<[number, number] | null>(null);
  useEffect(() => {
    const on = () => setSize([window.innerWidth, window.innerHeight]);
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return size;
}

function Corner({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const map = {
    tl: "left-0 top-0 border-l-2 border-t-2",
    tr: "right-0 top-0 border-r-2 border-t-2",
    bl: "bottom-0 left-0 border-b-2 border-l-2",
    br: "bottom-0 right-0 border-b-2 border-r-2",
  };
  return <span aria-hidden="true" className={`absolute h-5 w-5 border-ink ${map[pos]}`} />;
}

function Nav() {
  const links = [
    ["Work", "#work"],
    ["Research", "#research"],
    ["Toolkit", "#toolkit"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className={`${wrap} flex items-center justify-between py-5`} aria-label="Main">
        <a href="#top" className="font-display text-[17px] font-semibold tracking-[-0.02em]">
          Yogendra A.
        </a>
        <div className="flex items-center gap-5 text-[14px] sm:gap-7">
          {links.map(([t, h]) => (
            <a key={h} href={h} className="hidden text-ink-2 transition-colors hover:text-ink sm:inline">
              {t}
            </a>
          ))}
          <a href={profile.github} aria-label="GitHub profile" className="text-ink-2 transition-colors hover:text-ink">
            <GitHub className="h-[18px] w-[18px]" />
          </a>
          <a href={profile.linkedin} aria-label="LinkedIn profile" className="text-ink-2 transition-colors hover:text-ink">
            <LinkedIn className="h-[17px] w-[17px]" />
          </a>
        </div>
      </nav>
    </header>
  );
}

type Box = { label: string; score: string; delay: number; x: number; y: number; w: number; h: number };

/** Lists every box in the hero with its real, measured position, like a detector's output. */
function DetectionLog({ scope, vp }: { scope: RefObject<HTMLElement | null>; vp: [number, number] | null }) {
  const [boxes, setBoxes] = useState<Box[]>([]);
  const reduce = useReducedMotion();
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const measure = () => {
      const r = root.getBoundingClientRect();
      const els = Array.from(root.querySelectorAll<HTMLElement>("[data-detect]"));
      setBoxes(
        els.map((el) => {
          const b = el.getBoundingClientRect();
          return {
            label: el.dataset.detect ?? "",
            score: el.dataset.score ?? "",
            delay: Number(el.dataset.delay ?? 0),
            x: Math.round(b.left - r.left),
            y: Math.round(b.top - r.top),
            w: Math.round(b.width),
            h: Math.round(b.height),
          };
        }),
      );
    };
    const id = window.setTimeout(measure, 50);
    document.fonts?.ready.then(measure);
    return () => window.clearTimeout(id);
  }, [scope, vp]);

  return (
    <div className="font-mono text-[11.5px] leading-relaxed text-ink-2" aria-label="Detection results">
      <div className="flex justify-between border-b border-ink pb-2 text-ink">
        <span>detections</span>
        <span className="tabular">{boxes.length}</span>
      </div>
      <ol>
        {boxes.map((b) => (
          <motion.li
            key={b.label}
            className="border-b border-line py-2.5"
            initial={reduce ? false : { opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: reduce ? 0 : b.delay + 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex justify-between gap-4 text-ink">
              <span>{b.label}</span>
              <span className="tabular">{b.score}</span>
            </div>
            <div className="text-ink-3 tabular">
              x {b.x}  y {b.y}  w {b.w}  h {b.h}
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function Hero() {
  const vp = useViewport();
  const scope = useRef<HTMLDivElement>(null);
  return (
    <section id="top" className="relative">
      <div className={`${wrap} relative flex min-h-[100svh] flex-col justify-center pb-16 pt-28`}>
        <div className="pointer-events-none absolute inset-x-5 bottom-6 top-20 sm:inset-x-8 lg:inset-x-12">
          <Corner pos="tl" />
          <Corner pos="tr" />
          <Corner pos="bl" />
          <Corner pos="br" />
          <span className="absolute left-7 top-1.5 font-mono text-[11px] text-ink-3">frame_0001 · 17.38°N 78.48°E</span>
          <span className="absolute right-7 top-1.5 font-mono text-[11px] text-ink-3 tabular">
            {vp ? `${vp[0]} × ${vp[1]}` : ""}
          </span>
          <span className="absolute bottom-1.5 right-7 font-mono text-[11px] text-ink-3 xl:hidden">detections: 4</span>
        </div>

        <div className="relative grid items-center gap-12 px-2 sm:px-8 xl:grid-cols-[1fr_260px]">
        <div ref={scope} className="relative">
          <h1 className="font-display font-semibold leading-[0.9] tracking-[-0.04em] text-[clamp(3.4rem,11.5vw,9.5rem)]">
            <Detect label="person" score="0.99" pad={10} delay={0.25} immediate>
              <span className="block">{profile.first}</span>
              <span className="block">{profile.last}</span>
            </Detect>
          </h1>

          <p className="mt-12 font-display text-[clamp(1.6rem,3.6vw,2.6rem)] font-medium leading-tight tracking-[-0.02em]">
            <Detect label="full-stack-developer" score="0.97" pad={8} delay={0.75} immediate>
              {profile.role}
            </Detect>
          </p>

          <p className="mt-7 max-w-[54ch] text-[17px] leading-relaxed text-ink-2">{profile.summary}</p>

          <ul className="mt-10 flex flex-wrap gap-x-12 gap-y-9 text-[14px]">
            <li>
              <Detect label="gate-qualified" score="0.95" pad={6} delay={1.15} immediate>
                <span className="font-medium">GATE qualified</span>
              </Detect>
            </li>
            <li>
              <Detect label="published-research" score="0.94" pad={6} delay={1.35} immediate>
                <span className="font-medium">ICCPCT 2024 paper</span>
              </Detect>
            </li>
            <li className="text-ink-2">{profile.location}</li>
          </ul>

          <div className="mt-12 flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-[3px] bg-ink px-5 py-3 text-[15px] font-medium text-ground transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              See the work <ArrowDown />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-[3px] border border-ink px-5 py-3 text-[15px] font-medium transition-colors duration-200 hover:bg-ink hover:text-ground"
            >
              <Mail /> Email me
            </a>
          </div>
        </div>
        <aside className="hidden xl:block">
          <DetectionLog scope={scope} vp={vp} />
        </aside>
        </div>
      </div>
    </section>
  );
}

function ProjectMedia({ p }: { p: Project }) {
  type Mode = "overview" | "demo" | "variant";
  const [mode, setMode] = useState<Mode>("overview");
  const Visual = visuals[p.visual];
  const tab = (m: Mode, label: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={mode === m}
      onClick={() => setMode(m)}
      className={`rounded-[2px] px-3 py-1.5 text-[13px] font-medium transition-colors ${mode === m ? "bg-ink text-ground" : "text-ink-2 hover:text-ink"}`}
    >
      {label}
    </button>
  );
  const variantDemo = p.variant?.demo;
  const clip = mode === "variant" && variantDemo ? variantDemo : p.demo;
  const caption =
    mode === "variant"
      ? "The React + Web API version, running on my machine. No sound."
      : "Screen recording of the app running on my machine, no sound.";
  return (
    <div>
      <div className="mb-3 inline-flex flex-wrap gap-1 rounded-[3px] border border-line bg-panel p-1" role="tablist" aria-label={`${p.name} preview`}>
        {tab("overview", "Overview")}
        {tab("demo", variantDemo ? `MVC · ${p.demo.seconds}s` : `Watch demo · ${p.demo.seconds}s`)}
        {variantDemo ? tab("variant", `React · ${variantDemo.seconds}s`) : null}
      </div>
      {mode === "overview" ? (
        <Visual />
      ) : (
        <figure>
          <div className="overflow-hidden rounded-[3px] border border-line bg-ink shadow-[0_18px_40px_-24px_rgba(13,16,20,0.35)]">
            <video
              key={clip.src}
              src={clip.src}
              poster={clip.poster}
              controls
              autoPlay
              muted
              playsInline
              preload="metadata"
              className="block aspect-[16/10] w-full bg-ink"
            >
              Your browser cannot play this video. <a href={clip.src}>Download it</a> instead.
            </video>
          </div>
          <figcaption className="mt-2.5 font-mono text-[11px] text-ink-3">{caption}</figcaption>
        </figure>
      )}
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="border-t border-line py-24 sm:py-32">
      <div className={wrap}>
        <div className="max-w-[62ch]">
          <h2 className="text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1] tracking-[-0.035em]">Selected work</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-ink-2">
            Four projects, each one built end to end: data model, API, interface and tests. Every repository has setup steps you can follow.
          </p>
        </div>

        <div className="mt-20 space-y-28 sm:space-y-36">
          {projects.map((p) => {
            return (
              <article key={p.id} id={p.id} className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <h3 className="text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                    <Detect label={p.label} score={p.confidence} pad={6}>
                      {p.name}
                    </Detect>
                  </h3>
                  <p className="mt-6 font-display text-[19px] font-medium leading-snug tracking-[-0.01em]">{p.tagline}</p>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-ink-2">{p.description}</p>

                  <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-line py-5">
                    {p.proof.map((f) => (
                      <div key={f.text}>
                        <dt className="sr-only">{f.text}</dt>
                        <dd className="font-display text-[26px] font-semibold leading-none tracking-[-0.03em] tabular">{f.value}</dd>
                        <dd className="mt-2 text-[12.5px] leading-snug text-ink-3">{f.text}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-6 font-mono text-[12px] leading-relaxed text-ink-3">{p.stack.join("  ·  ")}</p>

                  <a
                    href={p.repo}
                    className="group mt-7 inline-flex items-center gap-2 text-[15px] font-medium underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    <GitHub /> View the code
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  {p.variant ? (
                    <a
                      href={p.variant.repo}
                      className="group mt-3 flex w-fit items-center gap-2 text-[15px] font-medium underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      <GitHub /> {p.variant.label}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : null}
                </div>
                <div className="lg:col-span-7 lg:pt-2">
                  <ProjectMedia p={p} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Research() {
  return (
    <section id="research" className="bg-ink py-24 text-ground sm:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14`}>
        <div className="lg:col-span-5">
          <h2 className="text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1] tracking-[-0.035em]">Research</h2>
          <p className="mt-8 font-display text-[22px] font-medium leading-snug tracking-[-0.015em]">{research.title}</p>
          <p className="mt-3 text-[15px] text-[#b9c0c7]">
            Published at {research.venue}, {research.venueLong}.
          </p>
          <p className="mt-6 text-[15.5px] leading-relaxed text-[#cfd5da]">{research.text}</p>
          <p className="mt-6 font-mono text-[12px] text-[#9aa3ac]">{research.stack.join("  ·  ")}</p>
        </div>
        <figure className="lg:col-span-7">
          <Crowd />
          <figcaption className="mt-3 font-mono text-[11px] text-[#9aa3ac]">
            Illustration of the task: some faces are too hidden to count, just like in real footage.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Toolkit() {
  return (
    <section id="toolkit" className="py-24 sm:py-32">
      <div className={wrap}>
        <h2 className="text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1] tracking-[-0.035em]">Toolkit</h2>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-ink-2">What I reach for, and what the projects above are built with.</p>
        <dl className="mt-14 border-t border-line">
          {toolkit.map((g) => (
            <div key={g.group} className="grid gap-3 border-b border-line py-6 sm:grid-cols-[180px_1fr] sm:gap-8">
              <dt className="pt-1.5 font-mono text-[12px] text-ink-3">{g.group}</dt>
              <dd className="flex flex-wrap gap-x-2 gap-y-2 font-display text-[clamp(1.25rem,2.2vw,1.65rem)] font-medium tracking-[-0.02em]">
                {g.items.map((item, i) => (
                  <span key={item} className="whitespace-nowrap">
                    <span className="rounded-[2px] px-1 outline outline-[1.5px] outline-transparent transition-[outline-color,background-color] duration-200 hover:bg-detect-soft hover:outline-detect">
                      {item}
                    </span>
                    {i < g.items.length - 1 ? <span className="pl-2 text-line">/</span> : null}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Background() {
  return (
    <section id="background" className="border-t border-line py-24 sm:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <h2 className="text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1] tracking-[-0.035em] lg:col-span-4">Background</h2>
        <ol className="lg:col-span-8">
          {education.map((e) => (
            <li key={e.title} className="grid gap-2 border-b border-line py-6 first:pt-0 sm:grid-cols-[130px_1fr_auto] sm:gap-8">
              <span className="pt-1 font-mono text-[12px] text-ink-3 tabular">{e.years}</span>
              <div>
                <div className="font-display text-[20px] font-semibold tracking-[-0.015em]">{e.title}</div>
                <div className="mt-1 text-[15px] text-ink-2">{e.place}</div>
              </div>
              {e.note ? <span className="font-mono text-[13px] tabular text-ink-2 sm:pt-1">{e.note}</span> : <span />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-line pb-14 pt-24 sm:pt-32">
      <div className={wrap}>
        <h2 className="max-w-[16ch] text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
          Hiring a full‑stack developer?
        </h2>
        <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-ink-2">
          Tell me about the role, the team or the problem you are solving. The fastest way to reach me is email.
        </p>
        <div className="mt-12">
          <Detect label="contact" score="1.00" pad={10}>
            <a
              href={`mailto:${profile.email}`}
              className="break-all font-display text-[clamp(1.35rem,3.6vw,2.6rem)] font-medium tracking-[-0.02em] underline decoration-[1.5px] decoration-line underline-offset-[0.18em] transition-colors hover:decoration-ink"
            >
              {profile.email}
            </a>
          </Detect>
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <a href={profile.linkedin} className="inline-flex items-center gap-2 rounded-[3px] border border-ink px-5 py-3 text-[15px] font-medium transition-colors hover:bg-ink hover:text-ground">
            <LinkedIn /> LinkedIn
          </a>
          <a href={profile.github} className="inline-flex items-center gap-2 rounded-[3px] border border-ink px-5 py-3 text-[15px] font-medium transition-colors hover:bg-ink hover:text-ground">
            <GitHub /> GitHub
          </a>
        </div>

        <footer className="mt-28 flex flex-wrap justify-between gap-4 border-t border-line pt-6 font-mono text-[11px] text-ink-3">
          <span>© {YEAR} {profile.name}</span>
          <a href="https://github.com/A-yogendra/A-yogendra.github.io" className="hover:text-ink">
            Built with React, TypeScript and Tailwind CSS · source
          </a>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-ground">
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Research />
        <Toolkit />
        <Background />
        <Contact />
      </main>
    </>
  );
}
