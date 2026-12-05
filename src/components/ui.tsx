import { useEffect, useRef, type ReactNode, type SVGProps } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/utils/cn";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

export function ArrowUpRight({ size = 16, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowRight({ size = 16, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}

export function ArrowLeft({ size = 16, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M20 12H4M11 5l-7 7 7 7" />
    </svg>
  );
}

export function ChevronDown({ size = 16, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Plus({ size = 16, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Close({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function Check({ size = 16, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  );
}

export function Sparkle({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden {...props}>
      <path d="M12 0c.6 6.3 5.1 10.8 12 12-6.9 1.2-11.4 5.7-12 12-.6-6.3-5.1-10.8-12-12C6.9 10.8 11.4 6.3 12 0Z" />
    </svg>
  );
}

export function Asterisk({ size = 40, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" aria-hidden {...props}>
      <path d="M24 5v38M6.5 14.5l35 19M41.5 14.5l-35 19" />
    </svg>
  );
}

export function Calendar({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </svg>
  );
}

export function Clock({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function GlobeIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" aria-hidden {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.6 3.9 5.7 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.7-3.9-9s1.3-6.4 3.9-9Z" />
    </svg>
  );
}

export function Mail({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function PaperPlane({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden {...props}>
      <path d="M22 2.5 2.6 10.2l6.2 2.3L19 4.6l-8.5 9.7-.4 5.6 3.2-3.3 4.1 2.8L22 2.5Z" />
    </svg>
  );
}

export function Menu({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden {...props}>
      <path d="M4 8h16M4 16h16" />
    </svg>
  );
}

export function QuoteMark({ size = 34, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 36" width={size} height={size * 0.75} fill="currentColor" aria-hidden {...props}>
      <path d="M0 36V22.5C0 10.1 5.1 2.6 15.3 0l3 5.6C12 8 8.8 12.1 8.6 18H18v18H0Zm27 0V22.5C27 10.1 32.1 2.6 42.3 0l3 5.6C39 8 35.8 12.1 35.6 18H45v18H27Z" />
    </svg>
  );
}

export function MeetIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden {...props}>
      <rect x="1.5" y="4" width="14" height="16" rx="3" fill="#00832d" />
      <path d="M15.5 9.2 21 6v12l-5.5-3.2V9.2Z" fill="#00ac47" />
      <path d="M1.5 8h8v8h-8z" fill="#0066da" opacity="0" />
      <path d="M4.5 8.5h7v7h-7z" fill="#fff" opacity="0.92" />
      <path d="m6.6 10.2 5 1.8-5 1.8v-3.6Z" fill="#00832d" />
    </svg>
  );
}

export function SocialGlyph({ label, className }: { label: string; className?: string }) {
  if (label === "Dribbble") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M18.4 7.2A11 11 0 0 1 5.9 9.8M8.2 4.4A12.5 12.5 0 0 1 15.2 19.6M7.7 18.8A12.4 12.4 0 0 1 20.4 11.6" />
      </svg>
    );
  }
  if (label === "Telegram") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
        <path d="M22 3 2 10.9l6.1 2.2L20 5.3l-8.4 9.2-.4 5.4 3.1-3.2 4.2 3L22 3Z" />
      </svg>
    );
  }
  if (label === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    );
  }
  if (label === "WhatsApp") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.3 4.7 4.83-1.26A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.13 15.06l-.3-.18-2.86.75.77-2.79-.19-.3A8.1 8.1 0 0 1 12.04 3.8Zm-3.5 4c-.2 0-.5.07-.75.35-.26.28-.98.96-.98 2.34 0 1.38 1 2.71 1.14 2.9.14.19 1.94 3.1 4.75 4.2 2.33.92 2.8.74 3.3.69.5-.05 1.63-.66 1.86-1.31.23-.65.23-1.2.16-1.32-.07-.12-.26-.19-.54-.33-.28-.14-1.63-.8-1.88-.9-.25-.09-.43-.14-.61.14-.18.28-.7.9-.86 1.08-.16.19-.32.21-.6.07-.28-.14-1.18-.44-2.24-1.39-.83-.74-1.38-1.65-1.54-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.46.09-.19.05-.35-.02-.49-.07-.14-.62-1.5-.85-2.05-.2-.48-.4-.42-.55-.42h-.47Z" />
      </svg>
    );
  }
  if (label === "Mail") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m4 7 8 5.5L20 7" />
      </svg>
    );
  }
  if (label === "X") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
        <path d="M17.6 3H21l-7.2 8.2L22 21h-6.6l-4.6-6-5.3 6H2l7.7-8.8L2 3h6.8l4.1 5.4L17.6 3Zm-1.1 16h1.8L7.9 4.9H6L16.5 19Z" />
      </svg>
    );
  }
  return <span className={cn("font-semibold tracking-tight", className)}>{label === "Behance" ? "Bē" : label.slice(0, 2)}</span>;
}

export function SocialTile({
  label,
  href,
  bg,
  fg,
  size = "md",
  tooltip,
}: {
  label: string;
  href: string;
  bg: string;
  fg: string;
  size?: "sm" | "md";
  tooltip?: string;
}) {
  return (
    <span className="group relative inline-flex flex-col items-center">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={cn(
          "grid place-items-center rounded-[13px] shadow-[inset_0_0_0_1px_rgb(255_255_255_/_0.28),0_4px_12px_-6px_rgb(20_22_40_/_0.4)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-4deg]",
          size === "md" ? "h-12 w-12" : "h-10 w-10 rounded-[11px]",
        )}
        style={{ background: bg, color: fg }}
      >
        <SocialGlyph label={label} className={size === "md" ? "h-5 w-5 text-[15px]" : "h-4 w-4 text-[13px]"} />
      </a>
      {tooltip && (
        <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-ink-deep px-2 py-1 text-[11px] text-white opacity-0 shadow-sm transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
          {tooltip}
        </span>
      )}
      <span className="mt-1.5 text-[11px] text-soft transition-colors group-hover:text-ink">{label}</span>
    </span>
  );
}

export function Modal({
  open,
  onClose,
  children,
  className,
  label,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  label: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => panelRef.current?.focus(), 30);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      window.clearTimeout(timer);
      previous?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="modal-overlay fixed inset-0 z-[120] flex items-end justify-center overflow-y-auto bg-[rgb(16_16_19_/_0.55)] p-0 backdrop-blur-[6px] sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={cn(
          "modal-panel relative max-h-[92svh] w-full max-w-[580px] overflow-y-auto rounded-t-[28px] bg-white shadow-[0_40px_120px_-20px_rgb(0_0_0_/_0.5)] outline-none sm:rounded-[28px]",
          className,
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-ink shadow-[0_1px_2px_rgb(20_22_40_/_0.12),inset_0_0_0_1px_rgb(20_22_40_/_0.06)] backdrop-blur transition-colors hover:bg-white hover:text-ink-deep"
        >
          <Close size={17} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}

export function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}
