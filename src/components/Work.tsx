import { useEffect, useRef, useState } from "react";
import { works as worksData, type Work as WorkType } from "@/data";
import { ArrowUpRight, Plus } from "./ui";
import { PreviewStage } from "./PreviewStage";

function TiltCard({ work, index, onOpen }: { work: WorkType; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);

  const move = (event: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);
    el.style.setProperty("--rx", `${((0.5 - py) * 3.4).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * 4.6).toFixed(2)}deg`);
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      onMouseMove={move}
      onMouseLeave={reset}
      className="work-card tilt-card group"
      data-reveal
      style={{ transitionDelay: `${Math.min(index, 6) * 45}ms` }}
      aria-label={`Preview ${work.name} inside this page`}
    >
      <img src={work.image} alt={`${work.name} — ${work.tags.join(", ")}`} loading="lazy" decoding="async" />
      <span className="tilt-shine" aria-hidden />
      <span className="tilt-glow" aria-hidden />
      <span className="work-go" aria-hidden>
        <span className="live-dot" />
        Preview in app
        <ArrowUpRight size={13} />
      </span>
      <span className="work-cap">
        <span className="work-name">{work.name}</span>
        <span className="flex flex-wrap gap-1.5">
          {work.tags.map((tag) => (
            <span key={tag} className="glass-tag">
              {tag}
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}

export function Work() {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<WorkType | null>(null);
  const visible = expanded ? worksData : worksData.slice(0, 4);

  const startProject = () => {
    setActive(null);
    window.setTimeout(() => document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
  };

  useEffect(() => {
    const onGo = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const next = worksData.find((item) => item.id === id);
      if (next) setActive(next);
    };
    window.addEventListener("preview:go", onGo);
    return () => window.removeEventListener("preview:go", onGo);
  }, []);

  return (
    <section id="work" className="relative pb-6 pt-2 sm:pt-6">
      <div className="wrap-wide">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 px-1" data-reveal>
          <div>
            <p className="eyebrow eyebrow--lamp">Live products</p>
            <h2 className="mt-2 text-[clamp(24px,2.4vw,32px)] font-normal tracking-[-0.02em] text-ink">
              Ten apps, running <span className="text-shimmer">right now</span>
            </h2>
          </div>
          <p className="mono text-[11px] uppercase tracking-[0.08em] text-soft">
            2019 — 2026 · {worksData.length} live products
          </p>
        </div>

        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          {visible.map((work, index) => (
            <TiltCard key={work.id} work={work} index={index} onOpen={() => setActive(work)} />
          ))}
        </div>

        {!expanded && (
          <div className="relative mt-1">
            <div className="pointer-events-none relative -mt-24 h-24 bg-gradient-to-b from-transparent via-white/85 to-white" aria-hidden />
            <div className="relative flex flex-col items-center gap-2 pb-2">
              <button type="button" onClick={() => setExpanded(true)} className="btn btn-soft">
                <Plus size={16} className="text-muted" />
                Show all {worksData.length} projects
              </button>
              <p className="mono text-[10.5px] uppercase tracking-[0.1em] text-soft">
                Every card boots the real app inside this page
              </p>
            </div>
          </div>
        )}
        {expanded && (
          <div className="flex justify-center pb-2 pt-5">
            <button type="button" onClick={() => setExpanded(false)} className="btn btn-ghost">
              Show less
            </button>
          </div>
        )}
      </div>

      {active && <PreviewStage work={active} onClose={() => setActive(null)} onStart={startProject} />}
    </section>
  );
}
