import { useState } from "react";
import { experience, skills } from "@/data";
import { cn } from "@/utils/cn";
import { ArrowRight, ArrowUpRight, Check, MeetIcon } from "./ui";

const monograms: Record<string, { text: string; bg: string; fg: string }> = {
  click: { text: "CM", bg: "#ee3a12", fg: "#ffffff" },
  eoc: { text: "E", bg: "#e8452c", fg: "#ffffff" },
  gangdom: { text: "GD", bg: "#f0480f", fg: "#ffffff" },
  reporter: { text: "স", bg: "#c9d0ea", fg: "#2a2f55" },
  freelancer: { text: "F", bg: "#0b0b0f", fg: "#5ec8ff" },
  fiverr: { text: "fi", bg: "#0d5b2a", fg: "#ffffff" },
};

export function Experience({ onBook }: { onBook: () => void }) {
  const [active, setActive] = useState(0);
  const current = experience[active];
  const brand = monograms[current.id] ?? monograms.click;

  return (
    <section id="experience" className="section-tight">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5" data-reveal>
          <div>
            <p className="eyebrow">Experience</p>
            <h2 className="h-section mt-3 max-w-[20ch]">
              Real work. <span className="text-soft">Since 2016.</span>
            </h2>
          </div>
          <p className="mono pb-1 text-[10.5px] uppercase tracking-[0.1em] text-soft">6 roles · 2016 — now</p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-8" data-reveal>
          <div className="self-start rounded-[24px] bg-surface p-2 sm:p-3 lg:sticky lg:top-6">
            <ul className="border-t border-line">
              {experience.map((item, index) => {
                const itemBrand = monograms[item.id] ?? monograms.click;
                const isActive = index === active;
                return (
                  <li key={item.id} className="border-b border-line last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      aria-pressed={isActive}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-[14px] px-2.5 py-3.5 text-left transition-all duration-300",
                        isActive ? "bg-white shadow-[0_1px_2px_rgb(20_22_40_/_0.06),0_8px_20px_-12px_rgb(20_22_40_/_0.2)]" : "hover:bg-white/50",
                      )}
                    >
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-[11px] text-[12.5px] font-semibold tracking-tight"
                        style={{ background: itemBrand.bg, color: itemBrand.fg }}
                        aria-hidden
                      >
                        {itemBrand.text}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={cn("block truncate text-[15px] leading-tight transition-colors", isActive ? "text-ink-deep" : "text-ink")}>{item.company}</span>
                        <span className="mt-1 block truncate text-[12px] leading-tight text-muted">{item.role}</span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block font-mono text-[10px] text-soft">{item.period}</span>
                        <span className="mt-1 block max-w-[100px] truncate text-[10.5px] text-soft">{item.location}</span>
                      </span>
                      <ArrowRight
                        size={13}
                        className={cn("shrink-0 transition-all duration-300", isActive ? "text-ink-deep opacity-100" : "text-soft opacity-0")}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div key={current.id} className="step-enter overflow-hidden rounded-[26px] bg-white shadow-[inset_0_0_0_1px_var(--color-line),0_20px_60px_-40px_rgb(20_22_40_/_0.35)]">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line p-5 sm:p-7">
              <div className="flex items-center gap-3.5">
                <span
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-[16px] text-[17px] font-semibold tracking-tight"
                  style={{ background: brand.bg, color: brand.fg }}
                  aria-hidden
                >
                  {brand.text}
                </span>
                <div>
                  <h3 className="h-card">{current.company}</h3>
                  <p className="mt-1 text-[13.5px] text-muted">
                    {current.role} · {current.location}
                  </p>
                </div>
              </div>
              <span className="tag">{current.period}</span>
            </div>

            <div className="p-5 sm:p-7">
              <p className="mono mb-3 text-[10px] uppercase tracking-[0.12em] text-soft">About the role</p>
              <ul className="grid gap-2.5">
                {current.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink">
                    <span className="mt-[3px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-surface text-[#2b9c63]">
                      <Check size={11} />
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {current.chips.map((chip) => (
                  <span key={chip} className="chip">
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2">
                {current.shots.map((shot, index) => (
                  <div
                    key={shot}
                    className={cn(
                      "overflow-hidden rounded-[14px] bg-surface transition-transform duration-500 hover:!rotate-0 hover:scale-[1.01]",
                      index === 0 ? "rotate-[-1.1deg]" : "rotate-[1.1deg]",
                    )}
                  >
                    <img src={shot} alt={`${current.company} work`} loading="lazy" decoding="async" className="aspect-[16/11] w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 grid gap-2 rounded-[26px] bg-surface p-5 sm:p-7" data-reveal>
          <div>
            <p className="mono mb-3 text-[10px] uppercase tracking-[0.14em] text-soft">Skills and tools I work with</p>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span key={skill} className="chip">
                  <span className="h-1.5 w-1.5 rounded-full bg-line-strong" aria-hidden />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-button p-5 text-white sm:p-6" data-reveal>
          <div className="flex items-center gap-3">
            <img src="/assets/avatar.webp" alt="" className="h-11 w-11 rounded-full object-cover ring-2 ring-white/20" />
            <div>
              <p className="text-[15px] leading-tight">Want the full story?</p>
              <p className="mt-1 text-[13px] text-white/50">Any project, 30 minutes.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={onBook} className="btn btn-light btn-sm">
              <MeetIcon size={14} />
              Book a call
              <ArrowUpRight size={13} />
            </button>
            <a href="#inquiry" className="btn btn-sm border border-white/15 px-4 text-white/80 transition-colors hover:bg-white/10 hover:text-white">
              Send a brief
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
