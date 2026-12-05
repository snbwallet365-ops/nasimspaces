import { useEffect, useRef, useState } from "react";
import { works as worksData, type Work as WorkType } from "@/data";
import { ArrowRight, ArrowUpRight, Check, Modal, Plus } from "./ui";

function LiveFrame({ src, label, image, noFrame }: { src: string; label: string; image: string; noFrame?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    setCompact(window.innerWidth < 640);
  }, []);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const resize = () => setScale(el.clientWidth / 1440);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    const timer = window.setTimeout(() => setFailed((previous) => previous || !loaded), 6000);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [loaded]);

  return (
    <div ref={boxRef} className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
      <img src={image} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
      {!compact && !noFrame && (
        <iframe
          src={src}
          title={`${label} live preview`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className="absolute left-0 top-0 origin-top-left border-0 bg-white transition-opacity duration-500"
          style={{ width: 1440, height: 900, transform: `scale(${scale})`, opacity: loaded && !failed ? 1 : 0 }}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        />
      )}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/35 to-transparent" aria-hidden />
      <span className="absolute left-4 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-deep shadow-sm backdrop-blur">
        <span className="lamp" />
        Live preview
      </span>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-4 top-3.5 inline-flex items-center gap-1 rounded-full bg-[#16161a]/85 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-white shadow-sm backdrop-blur transition-opacity hover:opacity-90"
      >
        Open live
        <ArrowUpRight size={11} />
      </a>
      {(failed || compact || noFrame) && (
        <span className="absolute left-4 top-12 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-soft shadow-sm backdrop-blur">
          {failed || noFrame ? "Screenshot preview · open live for the app" : "Tap open live for the real app"}
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" aria-hidden />
      <div className="absolute bottom-4 left-5 flex flex-wrap gap-1.5">
        {label.split("·").map((tag) => (
          <span key={tag} className="glass-tag">
            {tag.trim()}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectDetail({ work, onClose, onStart }: { work: WorkType; onClose: () => void; onStart: () => void }) {
  return (
    <Modal open onClose={onClose} label={`${work.name} case study`} className="max-w-[860px]">
      {work.external ? (
        <LiveFrame src={work.external} label={work.tags.join(" · ")} image={work.image} noFrame={work.noFrame} />
      ) : (
        <div className="relative">
          <img src={work.image} alt={`${work.name} — ${work.tags.join(", ")}`} className="aspect-[16/10] w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" aria-hidden />
          <div className="absolute bottom-4 left-5 flex flex-wrap gap-1.5">
            {work.tags.map((tag) => (
              <span key={tag} className="glass-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="p-5 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 className="text-[clamp(28px,4vw,38px)] font-normal leading-none tracking-[-0.03em] text-ink-deep">{work.name}</h2>
          <span className="mono pt-1 text-soft">{work.year}</span>
        </div>
        <p className="mt-2 text-[13.5px] text-muted">{work.role}</p>
        <p className="mt-5 text-[16px] leading-relaxed text-ink">{work.summary}</p>

        <div className="mt-6 rounded-[18px] bg-surface p-4 sm:p-5">
          <p className="mono mb-3 text-[10.5px] uppercase tracking-[0.12em] text-soft">What changed</p>
          <ul className="grid gap-2.5">
            {work.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2.5 text-[14.5px] text-ink">
                <span className="mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-white text-[#2b9c63] shadow-[inset_0_0_0_1px_var(--color-line)]">
                  <Check size={11} />
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <button type="button" onClick={onStart} className="btn btn-dark group">
            Start a similar project
            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          {work.external && (
            <a href={work.external} target="_blank" rel="noopener noreferrer" className="btn btn-soft group">
              {work.externalLabel ?? "Live app"}
              <ArrowUpRight size={15} className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
          {work.repo && (
            <a href={work.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost group">
              Source on GitHub
              <ArrowUpRight size={15} className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      </div>
    </Modal>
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

  return (
    <section id="work" className="relative pb-6 pt-2 sm:pt-6">
      <div className="wrap-wide">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 px-1" data-reveal>
          <div>
            <p className="eyebrow eyebrow--lamp">Case studies</p>
            <h2 className="mt-2 text-[clamp(24px,2.4vw,32px)] font-normal tracking-[-0.02em] text-ink">Live products</h2>
          </div>
          <p className="mono text-[11px] uppercase tracking-[0.08em] text-soft">2018 — 2026 · 8 selected projects</p>
        </div>

        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          {visible.map((work) => (
            <button key={work.id} type="button" onClick={() => setActive(work)} className="work-card group" aria-label={`${work.name} case study`}>
              <img src={work.image} alt={`${work.name} — ${work.tags.join(", ")}`} loading="lazy" decoding="async" />
              <span className="work-go" aria-hidden>
                {work.external ? "Live preview" : "Case study"}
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
              <p className="mono text-[10.5px] uppercase tracking-[0.1em] text-soft">Every card opens the real app, running now</p>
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

      {active && <ProjectDetail work={active} onClose={() => setActive(null)} onStart={startProject} />}
    </section>
  );
}
