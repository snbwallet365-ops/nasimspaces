import { useCallback, useEffect, useRef, useState } from "react";
import { works, type Work } from "@/data";
import { ArrowLeft, ArrowRight, Check, Close } from "./ui";

const DEVICES = [
  { id: "phone", label: "iPhone", width: 390, height: 844 },
  { id: "ipad", label: "iPad", width: 834, height: 1112 },
  { id: "desktop", label: "Desktop", width: 1440, height: 900 },
] as const;

type DeviceId = (typeof DEVICES)[number]["id"];

function domainOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function PreviewStage({
  work,
  onClose,
  onStart,
}: {
  work: Work;
  onClose: () => void;
  onStart: () => void;
}) {
  const [device, setDevice] = useState<DeviceId>(() =>
    typeof window !== "undefined" && window.innerWidth < 720 ? "phone" : "desktop",
  );
  const [scale, setScale] = useState(0.6);
  const [loaded, setLoaded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [details, setDetails] = useState(false);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  const spec = DEVICES.find((item) => item.id === device) ?? DEVICES[2];
  const current = works.findIndex((item) => item.id === work.id);
  const blocked = Boolean(work.noFrame);

  const fit = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    const availW = el.clientWidth - 16;
    const availH = el.clientHeight - 16;
    setScale(Math.min(availW / spec.width, availH / spec.height, 1));
  }, [spec.height, spec.width]);

  useEffect(() => {
    fit();
    const observer = new ResizeObserver(fit);
    if (stageRef.current) observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, [fit]);

  useEffect(() => {
    setLoaded(false);
    setProgress(8);
    const tick = window.setInterval(() => setProgress((value) => (value >= 86 ? value : value + 9)), 220);
    return () => window.clearInterval(tick);
  }, [work.id, device, reloadKey]);

  useEffect(() => {
    if (!loaded) return;
    setProgress(100);
    const timer = window.setTimeout(() => setProgress(0), 700);
    return () => window.clearTimeout(timer);
  }, [loaded]);

  const step = useCallback(
    (direction: number) => {
      const next = works[(current + direction + works.length) % works.length];
      window.dispatchEvent(new CustomEvent("preview:go", { detail: next.id }));
    },
    [current],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (details) setDetails(false);
        else onClose();
      }
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [details, onClose, step]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const copyUrl = async () => {
    if (!work.external) return;
    try {
      await navigator.clipboard.writeText(work.external);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="ios-stage" role="dialog" aria-modal="true" aria-label={`${work.name} — in-app browser`}>
      <div className="ios-stage-glow" aria-hidden />

      <header className="ios-topbar">
        <button type="button" onClick={onClose} className="ios-text-btn">
          Done
        </button>

        <div className="ios-urlpill" title={work.external ?? work.name}>
          <span className="ios-lock" aria-hidden>
            <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.4">
              <rect x="5" y="10" width="14" height="10" rx="2.5" />
              <path d="M8.5 10V7.8a3.5 3.5 0 0 1 7 0V10" />
            </svg>
          </span>
          <span className="ios-domain">{work.external ? domainOf(work.external) : work.name}</span>
        </div>

        <button
          type="button"
          onClick={() => setReloadKey((value) => value + 1)}
          className="ios-icon-btn"
          aria-label="Reload page"
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M20 11a8 8 0 1 0-2.34 5.66" />
            <path d="M20 5.5V11h-5.5" />
          </svg>
        </button>
      </header>

      <div className="ios-progress" aria-hidden>
        <span style={{ transform: `scaleX(${progress / 100})`, opacity: progress ? 1 : 0 }} />
      </div>

      <div ref={stageRef} className="ios-viewport">
        <div className="ios-chrome" data-device={device}>
          <div
            className="ios-screen"
            data-device={device}
            style={{ width: spec.width, height: spec.height, transform: `translate(-50%, -50%) scale(${scale})` }}
          >
            <img src={work.image} alt="" aria-hidden className="ios-poster" />
            {work.external && !blocked ? (
              <iframe
                key={`${work.id}-${device}-${reloadKey}`}
                src={work.external}
                title={`${work.name} live app inside the portfolio`}
                onLoad={() => setLoaded(true)}
                className="ios-frame"
                style={{ opacity: loaded ? 1 : 0 }}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals allow-downloads"
              />
            ) : null}

            {!loaded && !blocked ? (
              <div className="ios-boot" aria-hidden>
                <span className="ios-boot-ring" />
                <p className="mono text-[9.5px] uppercase tracking-[0.16em] text-white/40">Loading {work.name}</p>
              </div>
            ) : null}

            {blocked ? (
              <div className="ios-boot">
                <p className="mono text-[9px] uppercase tracking-[0.16em] text-white/40">Screenshot preview</p>
                <p className="mt-2 max-w-[30ch] text-center text-[12.5px] leading-relaxed text-white/65">
                  {work.name} blocks being framed, so this shows its real screenshot. Everything else runs live right here.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <footer className="ios-toolbar">
        <button type="button" onClick={() => step(-1)} className="ios-icon-btn" aria-label="Previous app">
          <ArrowLeft size={17} />
        </button>

        <div className="ios-seg" role="group" aria-label="Preview width">
          {DEVICES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={device === item.id}
              onClick={() => setDevice(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button type="button" onClick={() => step(1)} className="ios-icon-btn" aria-label="Next app">
          <ArrowRight size={17} />
        </button>

        <button type="button" onClick={copyUrl} className="ios-icon-btn" aria-label="Copy app link">
          {copied ? <Check size={16} /> : <span className="mono text-[9.5px] tracking-[0.06em]">URL</span>}
        </button>

        <button
          type="button"
          onClick={() => setDetails((value) => !value)}
          aria-expanded={details}
          className={details ? "ios-icon-btn is-on" : "ios-icon-btn"}
          aria-label="Project details"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h10" />
          </svg>
        </button>
      </footer>

      <aside className={details ? "ios-drawer is-open" : "ios-drawer"} aria-hidden={!details}>
        <div className="ios-grabber" aria-hidden />
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mono text-[9px] uppercase tracking-[0.14em] text-white/40">{work.role}</p>
            <h3 className="mt-1.5 text-[20px] font-normal leading-tight text-white">{work.name}</h3>
          </div>
          <button type="button" onClick={() => setDetails(false)} className="ios-icon-btn" aria-label="Close details">
            <Close size={15} />
          </button>
        </div>

        <p className="mt-3 text-[13px] leading-relaxed text-white/60">{work.summary}</p>

        <ul className="mt-4 grid gap-2">
          {work.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[12.5px] leading-snug text-white/70">
              <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-white/10 text-white/70">
                <Check size={9} />
              </span>
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {work.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-white/55">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onStart();
            }}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-white text-[13.5px] font-medium text-[#101013] transition-transform duration-300 hover:-translate-y-0.5"
          >
            Start a project like this
            <ArrowRight size={14} />
          </button>
          {work.repo ? (
            <a
              href={work.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-white/10 text-[13px] text-white/80 shadow-[inset_0_0_0_1px_rgb(255_255_255_/_0.12)] transition-colors hover:bg-white/16"
            >
              Source on GitHub
            </a>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
