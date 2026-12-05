import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { socials } from "@/data";
import { ArrowUpRight, Mail, MeetIcon, Menu, SocialGlyph } from "./ui";

const links = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Blog", modal: true },
];

const sectionIds = ["work", "process"];

export function Nav({ onBook, onBlog }: { onBook: () => void; onBlog: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [section, setSection] = useState("");

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 120);
      const delta = y - last;
      if (Math.abs(delta) > 8) {
        setHidden(delta > 0 && y > 480);
        last = y;
      }
      const mid = window.innerHeight * 0.45;
      let found = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom >= mid) found = id;
      }
      setSection(found);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      {open && (
        <div
          className="modal-overlay fixed inset-0 z-[60] bg-[rgb(16_16_19_/_0.32)] backdrop-blur-[2px] sm:hidden"
          onClick={close}
          aria-hidden
        />
      )}
      <header data-hidden={hidden && !open ? "true" : "false"} className="nav-dock fixed inset-x-0 bottom-[max(14px,env(safe-area-inset-bottom))] z-[70] flex justify-center px-3 sm:bottom-5 sm:px-4">
        <div className="relative w-full max-w-[640px]">
          {open && (
            <div
              id="nav-sheet"
              className="modal-panel mb-2 rounded-[24px] border border-white/70 bg-white/95 p-3 shadow-[0_24px_70px_-16px_rgb(20_22_40_/_0.3)] backdrop-blur-xl sm:hidden"
            >
              <div className="mb-2 flex items-center justify-between px-2 py-1">
                <span className="tag">
                  <span className="lamp" />
                  Available for work
                </span>
                <span className="mono text-soft">UTC+6</span>
              </div>
              <nav aria-label="Mobile" className="grid gap-0.5">
                <a
                  href="#work"
                  onClick={close}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-[17px] text-ink-deep transition-colors hover:bg-surface"
                >
                  Work <ArrowUpRight size={15} className="text-soft" />
                </a>
                <a
                  href="#about"
                  onClick={close}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-[17px] text-ink-deep transition-colors hover:bg-surface"
                >
                  About <ArrowUpRight size={15} className="text-soft" />
                </a>
                <a
                  href="#process"
                  onClick={close}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-[17px] text-ink-deep transition-colors hover:bg-surface"
                >
                  Process
                  <ArrowUpRight size={15} className="text-soft" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    close();
                    onBlog();
                  }}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-left text-[17px] text-ink-deep transition-colors hover:bg-surface"
                >
                  Notes
                  <ArrowUpRight size={15} className="text-soft" />
                </button>
              </nav>
              <div className="mt-2 flex items-center justify-between border-t border-line px-2 pb-1 pt-3">
                <span className="mono text-soft">Say hello</span>
                <div className="flex items-center gap-2">
                  {socials.slice(0, 4).map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="grid h-8 w-8 place-items-center rounded-[9px] text-white"
                      style={{ background: social.bg, color: social.fg }}
                    >
                      <SocialGlyph label={social.label} className="h-3.5 w-3.5 text-[11px]" />
                    </a>
                  ))}
                  <a
                    href="mailto:visamotion365@gmail.com"
                    aria-label="Email"
                    className="grid h-8 w-8 place-items-center rounded-[9px] bg-surface text-ink"
                  >
                    <Mail size={15} />
                  </a>
                </div>
              </div>
            </div>
          )}

          <nav
            aria-label="Main"
            className={cn(
              "flex items-center gap-1 rounded-full border border-white/70 bg-[rgb(255_255_255_/_0.82)] p-1.5 pl-2 backdrop-blur-xl transition-shadow duration-500",
              scrolled
                ? "shadow-[0_10px_40px_-12px_rgb(20_22_40_/_0.28),0_2px_6px_rgb(20_22_40_/_0.06)]"
                : "shadow-[0_2px_10px_rgb(20_22_40_/_0.06),0_18px_50px_-18px_rgb(20_22_40_/_0.25)]",
            )}
          >
            <a
              href="#top"
              aria-label="Shariyar Nasim — home"
              className="mr-1 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-button transition-transform duration-300 hover:rotate-[-8deg]"
            >
              <img src="/assets/logo.svg" alt="" width={26} height={26} className="h-[26px] w-[26px] object-contain" />
            </a>

            <ul className="hidden items-center gap-0.5 sm:flex">
              {links.map((link) =>
                link.modal ? (
                  <li key={link.label}>
                    <button type="button" onClick={onBlog} className="flex h-9 items-center rounded-full px-3.5 text-[14px] text-ink transition-colors hover:bg-surface hover:text-ink-deep">
                      {link.label}
                    </button>
                  </li>
                ) : (
                  <li key={link.label}>
                    <a href={link.href} className={cn("flex h-9 items-center rounded-full px-3.5 text-[14px] text-ink transition-colors hover:bg-surface hover:text-ink-deep", section === (link.href ?? "").slice(1) && "nav-link-active")}>
                      {link.label}
                    </a>
                  </li>
                ),
              )}
            </ul>

            <span className="ml-auto hidden items-center gap-1.5 pr-1 md:flex" aria-hidden>
              <span className="lamp" />
              <span className="mono text-[11px] text-muted">Available</span>
            </span>

            <button type="button" onClick={onBook} className="btn btn-dark ml-auto h-10 px-3.5 text-[13px] sm:ml-1 sm:px-4 sm:text-[13.5px]">
              <MeetIcon size={15} />
              <span>Book a call</span>
            </button>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="nav-sheet"
              aria-label="Menu"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink transition-colors hover:bg-surface sm:hidden"
            >
              <Menu size={18} />
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}
