import { useState } from "react";
import { cities, photos, services } from "@/data";
import { cn } from "@/utils/cn";
import { ArrowRight, Check, GlobeIcon, Sparkle } from "./ui";

function GlobeCard() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-night p-6 text-white sm:p-8">
      <div className="dotted-map pointer-events-none absolute inset-0 opacity-30" aria-hidden />
      <div
        className="pointer-events-none absolute -left-16 top-1/3 h-72 w-72 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, #4653ff 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="mono text-[10px] uppercase tracking-[0.14em] text-white/40">Clients</p>
          <p className="mt-1 text-[19px] leading-tight text-white">50+ worldwide</p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/60">
          <GlobeIcon size={18} />
        </span>
      </div>

      <div className="relative z-10 my-7 grid flex-1 place-items-center sm:my-9">
        <div className="relative">
          <div className="globe">
            <span className="globe-ring" style={{ height: "36%", width: "146%" }} />
            <span className="globe-ring" style={{ height: "70%", width: "112%", rotate: "-18deg" }} />
            <span className="globe-ring" style={{ height: "96%", width: "48%", rotate: "8deg" }} />
            <span className="globe-ring" style={{ height: "100%", width: "100%", opacity: 0.6 }} />
            {cities.map((city) => (
              <button
                key={city.name}
                type="button"
                className="globe-pin group"
                style={{ left: `${city.x}%`, top: `${city.y}%` }}
                aria-label={city.name}
              >
                <span className={city.x > 55 ? "right-aligned" : undefined}>{city.name}</span>
              </button>
            ))}
          </div>

          <div className="pointer-events-none absolute -left-10 top-2 hidden items-center gap-1.5 sm:flex float-slow" aria-hidden>
            <span className="globe-chip">
              <img src="/assets/ribbon/live-02.webp" alt="" />
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.08em] text-white/70 backdrop-blur">
              Web3
            </span>
          </div>
          <div className="pointer-events-none absolute -right-8 top-1/3 hidden items-center gap-1.5 sm:flex float-slow" style={{ animationDelay: "1.2s" }} aria-hidden>
            <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.08em] text-white/70 backdrop-blur">
              AI
            </span>
            <span className="globe-chip">
              <img src="/assets/ribbon/live-05.webp" alt="" />
            </span>
          </div>
          <div className="pointer-events-none absolute -bottom-3 left-4 hidden items-center gap-1.5 sm:flex float-slow" style={{ animationDelay: "2.1s" }} aria-hidden>
            <span className="globe-chip">
              <img src="/assets/ribbon/live-08.webp" alt="" />
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.08em] text-white/70 backdrop-blur">
              SaaS
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 pt-4">
        <p className="max-w-[42ch] text-[13.5px] leading-relaxed text-white/55">
          50+ clients worldwide have shaped how I adapt, communicate, and work across cultures.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {["Dhaka", "Dubai", "Singapore", "London", "New York"].map((city) => (
            <span key={city} className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-white/35">
              {city}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Ideas() {
  const [activeService, setActiveService] = useState(0);
  const service = services[activeService];

  return (
    <section id="ideas" className="section-tight">
      <div className="wrap">
        <div className="max-w-[760px]" data-reveal>
          <p className="eyebrow">Areas of practice</p>
          <h2 className="h-section mt-3">
            The ideas and experience that shape <span className="text-soft">the way I design</span>
          </h2>
        </div>

        <div className="mt-8 grid gap-2 lg:grid-cols-2">
          <div className="flex flex-col rounded-[28px] bg-surface p-5 sm:p-8" data-reveal>
            <div className="flex items-center justify-between">
              <p className="mono text-[10px] uppercase tracking-[0.14em] text-soft">What I can help with</p>
              <span className="mono text-[10px] text-soft">{service.items.length} steps</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {services.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveService(index)}
                  aria-pressed={index === activeService}
                  className={cn(
                    "min-h-[34px] rounded-full px-3.5 text-[13px] transition-all duration-300",
                    index === activeService
                      ? "bg-button text-white shadow-[inset_0_1px_0_rgb(255_255_255_/_0.16)]"
                      : "bg-white text-ink shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-white/60",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div key={service.id} className="step-enter mt-6 flex flex-1 flex-col">
              <p className="text-[19px] leading-snug tracking-[-0.01em] text-ink">{service.blurb}</p>
              <ol className="mt-5 grid gap-0">
                {service.items.map((item, index) => (
                  <li key={item} className="relative flex items-start gap-3 pb-3 last:pb-0">
                    {index !== service.items.length - 1 && <span className="absolute left-[10px] top-6 h-full w-px bg-line-strong/70" aria-hidden />}
                    <span className="relative z-[1] mt-0.5 grid h-[21px] w-[21px] shrink-0 place-items-center rounded-full bg-white font-mono text-[9px] text-soft shadow-[inset_0_0_0_1px_var(--color-line)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="pt-px text-[14.5px] leading-snug text-ink">{item}</span>
                    <Check size={12} className="ml-auto mt-1 shrink-0 text-line-strong" />
                  </li>
                ))}
              </ol>

              <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#b9a300] shadow-[inset_0_0_0_1px_var(--color-line)]">
                  <Sparkle size={12} />
                </span>
                <p className="flex-1 text-[13px] leading-snug text-muted">{service.outcome}</p>
                <a href="#inquiry" aria-label={`Start a ${service.label} project`} className="group inline-flex items-center gap-1 text-[13px] font-medium text-ink-deep">
                  Start
                  <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>

          <div data-reveal style={{ transitionDelay: "100ms" }}>
            <GlobeCard />
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-[28px] bg-surface px-4 py-7 sm:px-8 sm:py-9" data-reveal>
          <div className="flex flex-wrap items-end justify-between gap-2 px-1">
            <div>
              <p className="eyebrow">Off the screen</p>
              <h3 className="mt-2 text-[clamp(22px,2.2vw,28px)] font-normal tracking-[-0.02em] text-ink">The desk behind the work</h3>
            </div>
            <p className="mono pb-1 text-[10px] uppercase tracking-[0.1em] text-soft">Dhaka · 2026</p>
          </div>

          <div className="hide-scrollbar mt-6 flex items-end gap-3 overflow-x-auto pb-1 sm:justify-center sm:gap-5">
            {photos.map((photo, index) => {
              const rotations = ["-rotate-[4deg]", "rotate-[2.5deg]", "-rotate-[2deg]", "rotate-[3.5deg]", "-rotate-[2.5deg]", "rotate-[2deg]"];
              return (
                <figure
                  key={photo.caption}
                  className={cn(
                    "group w-[132px] shrink-0 transition-transform duration-500 hover:z-10 hover:-translate-y-2 hover:rotate-0 sm:w-[150px]",
                    rotations[index % rotations.length],
                  )}
                >
                  <div className="rounded-[5px] bg-white p-1.5 pb-6 shadow-[0_1px_2px_rgb(20_22_40_/_0.1),0_12px_24px_-14px_rgb(20_22_40_/_0.4)]">
                    <img src={photo.src} alt={photo.caption} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-[3px] object-cover" />
                  </div>
                  <figcaption className="mt-2.5 text-center font-mono text-[9px] uppercase leading-snug tracking-[0.06em] text-soft">
                    {photo.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <p className="mt-5 text-center font-mono text-[9.5px] uppercase tracking-[0.1em] text-soft">
            Six frames from an ordinary week · scroll to see them all
          </p>
        </div>
      </div>
    </section>
  );
}
