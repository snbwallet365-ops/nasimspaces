import { useState } from "react";
import { steps } from "@/data";
import { cn } from "@/utils/cn";
import { ArrowRight, Calendar, Check, Clock, MeetIcon } from "./ui";

function StepVisual({ index }: { index: number }) {
  const accent = steps[index].accent;

  if (index === 0) {
    return (
      <div className="w-full max-w-[300px] rotate-[2deg] rounded-[18px] bg-white p-4 text-ink shadow-[0_24px_50px_-24px_rgb(0_0_0_/_0.6)]">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[12px] font-medium text-ink-deep">
            <MeetIcon size={16} /> Intro call
          </span>
          <span className="rounded-full bg-surface px-2 py-1 font-mono text-[9px] uppercase text-soft">30 min</span>
        </div>
        <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.1em] text-soft">Thursday, 14:30</p>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {["10:00", "14:30", "18:00"].map((time, timeIndex) => (
            <span
              key={time}
              className={cn(
                "rounded-[8px] border py-2 text-center font-mono text-[10px]",
                timeIndex === 1 ? "border-transparent bg-ink-deep text-white" : "border-line text-muted",
              )}
            >
              {time}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-[10px] bg-surface p-2">
          <img src="/assets/avatar.webp" alt="" className="h-6 w-6 rounded-full object-cover" />
          <span className="text-[10.5px] text-ink">Shariyar + you</span>
          <span className="ml-auto h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="w-full max-w-[300px] rotate-[-2deg] rounded-[18px] bg-white p-4 text-ink shadow-[0_24px_50px_-24px_rgb(0_0_0_/_0.6)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-soft">User journey</span>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
        </div>
        <div className="mt-3 flex items-center gap-1">
          {[1, 2, 3, 4].map((node) => (
            <span key={node} className="flex flex-1 items-center gap-1">
              <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full", node === 3 ? "bg-ink-deep" : "bg-surface-strong")} />
              <span className="h-px flex-1 bg-line" />
            </span>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          <div className="rounded-[8px] bg-surface p-2">
            <span className="block h-1.5 w-3/4 rounded-full bg-surface-strong" />
            <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-surface-strong" />
          </div>
          <div className="rounded-[8px] bg-surface p-2">
            <span className="block h-1.5 w-1/2 rounded-full bg-surface-strong" />
            <span className="mt-1.5 block h-1.5 w-2/3 rounded-full bg-surface-strong" />
          </div>
          <div className="col-span-2 rounded-[8px] bg-surface p-2">
            <span className="block h-1.5 w-2/3 rounded-full bg-surface-strong" />
            <div className="mt-2 flex gap-1.5">
              <span className="h-5 flex-1 rounded-[4px] bg-ink-deep/80" />
              <span className="h-5 flex-1 rounded-[4px] bg-surface-strong" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="w-full max-w-[300px] rotate-[1.5deg] rounded-[18px] bg-white p-3.5 text-ink shadow-[0_24px_50px_-24px_rgb(0_0_0_/_0.6)]">
        <div className="flex items-center gap-1.5 border-b border-line pb-2">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span className="ml-2 h-4 flex-1 rounded-[4px] bg-surface" />
        </div>
        <div className="mt-3 flex gap-2">
          <div className="flex-1">
            <p className="font-mono text-[8.5px] uppercase tracking-[0.08em] text-soft">Onboarding</p>
            <p className="mt-1 text-[14px] font-medium leading-tight text-ink-deep">Create your replica</p>
            <div className="mt-2 grid gap-1.5">
              <span className="flex items-center gap-1.5 rounded-[5px] border border-line p-1.5 text-[8px] text-muted">
                <Check size={8} className="text-[#2b9c63]" /> Voice sample
              </span>
              <span className="flex items-center gap-1.5 rounded-[5px] border p-1.5 text-[8px] text-ink" style={{ borderColor: accent }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} /> Personality
              </span>
            </div>
          </div>
          <div className="w-[74px] rounded-[10px] border border-line bg-surface p-1.5">
            <div className="h-14 rounded-[6px] bg-white p-1">
              <span className="block h-1 w-2/3 rounded-full bg-surface-strong" />
              <span className="mt-1 block h-1 w-1/2 rounded-full bg-surface-strong" />
              <div className="mt-2 h-7 rounded-[4px]" style={{ background: `${accent}33` }} />
            </div>
            <span className="mt-1.5 block h-1 w-2/3 rounded-full bg-surface-strong" />
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between rounded-[6px] bg-ink-deep px-2 py-1.5 text-[8px] text-white">
          Continue <ArrowRight size={9} />
        </div>
      </div>
    );
  }

  if (index === 3) {
    return (
      <div className="w-full max-w-[300px] rotate-[-1.5deg] rounded-[18px] bg-white p-4 text-ink shadow-[0_24px_50px_-24px_rgb(0_0_0_/_0.6)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-soft">Design system</span>
          <span className="rounded-full bg-surface px-2 py-0.5 font-mono text-[8px] text-soft">24 components</span>
        </div>
        <div className="mt-3 flex gap-1.5">
          {[accent, "#16161a", "#e8eaf0", "#34d1a4", "#70728f"].map((color) => (
            <span key={color} className="h-6 w-6 rounded-full ring-1 ring-black/5" style={{ background: color }} />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5 text-[8.5px]">
          <span className="rounded-[6px] bg-ink-deep py-2 text-center text-white">Primary</span>
          <span className="rounded-[6px] border border-line py-2 text-center text-ink">Secondary</span>
          <span className="rounded-[6px] border border-line px-2 py-1.5 text-soft">Input field</span>
          <span className="flex items-center gap-1 rounded-[6px] border border-line px-2 py-1.5 text-muted">
            <Check size={8} className="text-[#2b9c63]" /> Toggle
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="h-1.5 flex-1 rounded-full bg-surface-strong">
            <span className="block h-full w-4/5 rounded-full" style={{ background: accent }} />
          </span>
          <span className="font-mono text-[8px] text-soft">80%</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[300px] rotate-[2deg] rounded-[18px] bg-white p-4 text-ink shadow-[0_24px_50px_-24px_rgb(0_0_0_/_0.6)]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-soft">Launch check</span>
        <span className="flex items-center gap-1 font-mono text-[8px] text-[#2b9c63]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2b9c63]" /> Live
        </span>
      </div>
      <div className="mt-3 grid gap-1.5">
        {["Desktop & mobile QA", "Empty, error, loading", "Analytics + redirects", "Handoff docs sent"].map((item) => (
          <span key={item} className="flex items-center gap-2 rounded-[6px] bg-surface px-2 py-1.5 text-[9px] text-ink">
            <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-white text-[#2b9c63]">
              <Check size={8} />
            </span>
            {item}
            <span className="ml-auto font-mono text-[7.5px] text-soft">done</span>
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-[8px] px-2 py-2 text-[9px] font-medium text-ink-deep" style={{ background: `${accent}44` }}>
        Ready for real users <ArrowRight size={10} />
      </div>
    </div>
  );
}

export function Process({ onBook }: { onBook: () => void }) {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section id="process" className="section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow">Process</p>
            <h2 className="h-section mt-3 max-w-[18ch]">5 steps from the first call to launch</h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-1 text-[13.5px] text-muted">
            <span className="flex items-center gap-2">
              <Clock size={15} className="text-soft" /> 2–6 weeks typical
            </span>
            <span className="flex items-center gap-2">
              <Calendar size={15} className="text-soft" /> Fixed scope first
            </span>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[30px] bg-night text-white shadow-[0_40px_90px_-50px_rgb(16_16_19_/_0.8)]" data-reveal>
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 sm:px-8">
            <span className="mono text-[10.5px] uppercase tracking-[0.16em] text-white/45">How we work</span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full" style={{ background: step.accent }} />
            </span>
          </div>

          <div className="grid lg:grid-cols-[320px_minmax(0,1fr)]">
            <div className="border-b border-white/10 p-3 lg:border-b-0 lg:border-r lg:p-5">
              <div className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0 hide-scrollbar" role="tablist" aria-label="The five steps">
                {steps.map((item, itemIndex) => (
                  <button
                    key={item.n}
                    type="button"
                    role="tab"
                    aria-selected={itemIndex === active}
                    aria-controls="process-panel"
                    onClick={() => setActive(itemIndex)}
                    className={cn(
                      "group flex min-w-[190px] shrink-0 items-start gap-3 rounded-[14px] p-3 text-left transition-all duration-300 lg:min-w-0",
                      itemIndex === active ? "bg-white/[0.07]" : "hover:bg-white/[0.04]",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border font-mono text-[10px] transition-colors",
                        itemIndex === active ? "border-transparent text-night" : "border-white/15 text-white/45",
                      )}
                      style={itemIndex === active ? { background: step.accent } : undefined}
                    >
                      {item.n}
                    </span>
                    <span className="min-w-0">
                      <span className={cn("block truncate text-[14px] transition-colors", itemIndex === active ? "text-white" : "text-white/60 group-hover:text-white/85")}>
                        {item.title}
                      </span>
                      <span className="mt-0.5 hidden text-[11.5px] leading-snug text-white/35 lg:block">{item.short}</span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-4 hidden items-center justify-between rounded-[12px] border border-white/10 p-3 lg:flex">
                <span className="mono text-[9.5px] uppercase tracking-[0.12em] text-white/40">Next step</span>
                <button
                  type="button"
                  onClick={() => setActive((value) => (value + 1) % steps.length)}
                  className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                  aria-label="Next step"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            <div id="process-panel" role="tabpanel" key={active} className="step-enter relative grid gap-7 p-6 sm:p-8 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-center xl:gap-8 xl:p-10">
              <div className="relative z-10">
                <p className="mono text-[10.5px] uppercase tracking-[0.16em]" style={{ color: step.accent }}>
                  Step {step.n} — {step.title}
                </p>
                <h3 className="mt-3 text-[clamp(27px,3vw,38px)] font-normal leading-[1.08] tracking-[-0.025em] text-white">{step.title}</h3>
                <p className="mt-3 max-w-[46ch] text-[16.5px] leading-relaxed text-white/55">{step.body}</p>
                <ul className="mt-5 grid gap-2.5">
                  {step.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-[14px] text-white/80">
                      <span className="mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full text-night" style={{ background: step.accent }}>
                        <Check size={11} />
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={onBook} className="btn btn-light btn-sm">
                    Start at step one
                    <ArrowRight size={14} />
                  </button>
                  <a href="#inquiry" className="text-[13.5px] text-white/55 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white">
                    Or send a brief
                  </a>
                </div>
              </div>

              <div className="relative flex justify-center xl:justify-end">
                <div
                  className="pointer-events-none absolute inset-0 -z-0 mx-auto max-w-[280px] rounded-full opacity-20 blur-3xl"
                  style={{ background: `radial-gradient(circle, ${step.accent} 0%, transparent 70%)` }}
                  aria-hidden
                />
                <div className="relative z-10">
                  <StepVisual index={active} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
