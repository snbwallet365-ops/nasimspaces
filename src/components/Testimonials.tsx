import { useEffect, useState } from "react";
import { testimonials } from "@/data";
import { cn } from "@/utils/cn";
import { ArrowLeft, ArrowRight, QuoteMark } from "./ui";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = testimonials[index];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % testimonials.length), 8000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const go = (direction: number) => setIndex((value) => (value + direction + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="section-tight">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5" data-reveal>
          <div>
            <p className="eyebrow">In their words</p>
            <h2 className="h-section mt-3 max-w-[16ch] text-[clamp(28px,3vw,40px)]">Good work, better people.</h2>
            <p className="mt-3 max-w-[46ch] text-[15.5px] leading-relaxed text-muted">
              Founders, CTOs and design leaders on what it's actually like to work together.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid h-11 w-11 place-items-center rounded-full bg-surface text-ink transition-all hover:bg-white hover:text-ink-deep hover:shadow-soft"
            >
              <ArrowLeft size={17} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid h-11 w-11 place-items-center rounded-full bg-surface text-ink transition-all hover:bg-white hover:text-ink-deep hover:shadow-soft"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <div
          className="relative mt-7 overflow-hidden rounded-[30px] bg-night p-6 text-white shadow-[0_30px_80px_-40px_rgb(16_16_19_/_0.7)] sm:p-10 lg:p-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          data-reveal
        >
          <div className="dotted-map pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden />
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
            style={{ background: "radial-gradient(circle, #6c5ce7 0%, transparent 68%)" }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #34d1a4 0%, transparent 68%)" }}
            aria-hidden
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <QuoteMark size={36} className="text-white/20" />
              <span className="mono text-[10.5px] uppercase tracking-[0.16em] text-white/40">
                {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
              </span>
            </div>

            <blockquote
              key={index}
              className="step-enter mt-5 min-h-[4.2em] max-w-[900px] text-balance text-[clamp(21px,2.7vw,33px)] font-normal leading-[1.34] tracking-[-0.02em] text-white/95 sm:mt-7"
            >
              “{current.quote}”
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-5">
              <div key={`author-${index}`} className="step-enter flex items-center gap-3.5">
                <span className="relative block h-12 w-12 overflow-hidden rounded-full bg-white/10 ring-1 ring-white/20">
                  <img src={current.avatar} alt="" width={48} height={48} className="h-full w-full object-cover" />
                </span>
                <span>
                  <span className="block text-[15px] font-medium leading-tight text-white">{current.name}</span>
                  <span className="mt-1 block text-[12.5px] leading-tight text-white/50">{current.role}</span>
                </span>
              </div>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose a testimonial">
                {testimonials.map((testimonial, testimonialIndex) => (
                  <button
                    key={testimonial.name}
                    type="button"
                    role="tab"
                    aria-selected={testimonialIndex === index}
                    aria-label={`Testimonial from ${testimonial.name}`}
                    onClick={() => setIndex(testimonialIndex)}
                    className={cn(
                      "relative h-9 overflow-hidden rounded-full transition-all duration-300",
                      testimonialIndex === index ? "w-[64px] ring-1 ring-white/50" : "w-9 opacity-55 ring-1 ring-white/20 hover:opacity-90",
                    )}
                  >
                    <img src={testimonial.avatar} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
