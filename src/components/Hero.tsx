import { ArrowRight, Asterisk, MeetIcon, Sparkle } from "./ui";
import { CountUp } from "./CountUp";

const ribbonImages = [
  "/assets/ribbon/live-00.webp",
  "/assets/ribbon/live-01.webp",
  "/assets/ribbon/live-02.webp",
  "/assets/ribbon/live-03.webp",
  "/assets/ribbon/live-04.webp",
  "/assets/ribbon/live-05.webp",
  "/assets/ribbon/live-06.webp",
  "/assets/ribbon/live-07.webp",
  "/assets/ribbon/live-08.webp",
  "/assets/ribbon/live-09.webp",
  "/assets/ribbon/live-01.webp",
  "/assets/ribbon/live-06.webp",
];

function Ribbon({ images, down, offset = 0 }: { images: string[]; down?: boolean; offset?: number }) {
  const doubled = [...images, ...images];
  return (
    <div className="ribbon-wrap h-full w-full overflow-hidden">
      <div
        className={`ribbon-col ${down ? "ribbon-col--down" : ""}`}
        style={{ marginTop: offset }}
      >
        {doubled.map((src, index) => (
          <img key={`${src}-${index}`} src={src} alt="" loading={index < 3 ? "eager" : "lazy"} decoding="async" />
        ))}
      </div>
    </div>
  );
}

export function Hero({ onBook }: { onBook: () => void }) {
  const left = ribbonImages.slice(0, 6);
  const right = ribbonImages.slice(6);

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-28 pt-14 sm:px-8 sm:pt-16">
      <div className="hero-fx" aria-hidden>
        <span className="hero-orbit" />
        <span className="hero-orbit hero-orbit--two" />
        <span className="scan-line" />
      </div>
      <div className="hero-grain pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[120%] w-[92%] max-w-[1000px] -translate-x-1/2 -translate-y-1/2"
        style={{ background: "radial-gradient(ellipse at center, #fff 30%, rgb(255 255 255 / 0.86) 52%, rgb(255 255 255 / 0) 72%)" }}
        aria-hidden
      />

      <div className="ribbon-mask pointer-events-none absolute -left-8 top-0 z-0 hidden h-full w-[168px] rotate-[-7deg] opacity-90 lg:block xl:left-6 xl:w-[196px]" aria-hidden>
        <Ribbon images={left} />
      </div>
      <div className="ribbon-mask pointer-events-none absolute -right-8 top-0 z-0 hidden h-full w-[168px] rotate-[7deg] opacity-90 lg:block xl:right-6 xl:w-[196px]" aria-hidden>
        <Ribbon images={right} down offset={-90} />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[820px] flex-col items-center text-center">
        <div className="profile-orb relative">
          <span className="profile-ring" aria-hidden />
          <span className="relative block h-[116px] w-[116px] overflow-hidden rounded-full bg-surface shadow-[0_1px_2px_rgb(20_22_40_/_0.08),0_18px_40px_-14px_rgb(20_22_40_/_0.38)] ring-4 ring-white sm:h-[136px] sm:w-[136px]">
            <img src="/assets/avatar.webp" alt="Shariyar Nasim, portrait" width={136} height={136} fetchPriority="high" className="h-full w-full object-cover" />
          </span>
          <span className="absolute bottom-2 right-2 z-10 h-4 w-4 rounded-full border-[2.5px] border-white bg-lamp shadow-[0_0_0_4px_rgb(34_197_94_/_0.16)]" aria-hidden />
        </div>

        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[16px] text-ink sm:mt-5">
          <span>Shariyar Nasim</span>
          <a href="#work" className="tag group">
            <span className="lamp" />
            Available for work
            <ArrowRight size={13} className="text-soft transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </p>

        <h1 className="h-display relative mt-4 max-w-[13ch] text-[clamp(40px,7.4vw,72px)] leading-[1.02] sm:mt-5">
          <svg
            className="absolute -left-10 top-1/2 hidden h-10 w-10 -translate-y-1/2 text-hot xl:block"
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth={4}
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M24 5v38M6.5 14.5l35 19M41.5 14.5l-35 19" />
          </svg>
          Developer <span className="whitespace-nowrap">&amp; product</span> engineer
          <Sparkle className="absolute -right-6 -top-2 hidden h-5 w-5 text-cyan xl:block" />
        </h1>

        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[14px] text-muted sm:mt-5">
          <span className="mono">Independent</span>
          <span className="text-line-strong" aria-hidden>
            /
          </span>
          <span className="mono">UTC+6</span>
          <span className="text-line-strong" aria-hidden>
            /
          </span>
          <span className="mono">Dhaka · working worldwide</span>
          <span className="text-line-strong" aria-hidden>
            /
          </span>
          <span className="mono inline-flex items-center gap-1.5">
            <span className="live-dot" />
            10 live apps
          </span>
        </p>

        <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
          <button type="button" onClick={onBook} className="btn btn-dark w-full sm:w-auto">
            <MeetIcon size={16} />
            Book a call
          </button>
          <a href="#work" className="btn btn-soft group w-full sm:w-auto">
            Preview the apps
            <ArrowRight size={16} className="text-muted transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-7 grid w-full max-w-[430px] grid-cols-3 gap-2" data-reveal>
          {[
            { value: 10, suffix: "", label: "live apps" },
            { value: 180, suffix: "+", label: "destinations" },
            { value: 2026, suffix: "", label: "latest build" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-[16px] border border-line/70 bg-white/70 px-2 py-2.5 text-center shadow-[0_1px_2px_rgb(20_22_40_/_0.04)] backdrop-blur"
            >
              <p className="stat-num text-[19px] font-medium leading-none tracking-[-0.02em]">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mono mt-1.5 text-[9px] uppercase tracking-[0.1em] text-soft">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[92px] z-10 hidden justify-center sm:flex" aria-hidden>
        <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-soft">
          <span className="grid h-6 w-4 place-items-start rounded-full border border-line-strong p-0.5">
            <span className="h-1.5 w-0.5 animate-bounce rounded-full bg-soft" style={{ animationDuration: "2.4s" }} />
          </span>
          Scroll to explore
        </span>
      </div>

      <div className="pointer-events-none absolute right-[8%] top-[26%] hidden items-center gap-1.5 2xl:flex" aria-hidden>
        <svg width="17" height="20" viewBox="0 0 17 20" fill="none" className="drop-shadow-sm">
          <path d="M1.5 1.4 15 10.1l-6 1.2-3.2 6L1.5 1.4Z" fill="#16161a" stroke="#fff" strokeWidth="1.4" />
        </svg>
        <span className="rounded-[6px] rounded-tl-none bg-[#ffe600] px-2 py-1 text-[11px] font-medium leading-none text-[#4c4d61] shadow-sm">Shariyar</span>
      </div>

      <div className="pointer-events-none absolute bottom-[19%] left-[7%] hidden h-16 w-16 rotate-[-12deg] flex-col items-center justify-center rounded-full bg-surface text-center 2xl:flex" aria-hidden>
        <Asterisk size={16} className="text-hot" />
        <span className="mt-0.5 font-mono text-[9px] uppercase leading-tight tracking-[0.06em] text-muted">10 apps</span>
      </div>
    </section>
  );
}
