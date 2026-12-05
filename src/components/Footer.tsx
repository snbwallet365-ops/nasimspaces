import { socials } from "@/data";
import { ArrowUpRight, Mail, MeetIcon, SocialGlyph } from "./ui";

export function Footer({ onBook, onPrivacy, onBlog }: { onBook: () => void; onPrivacy: () => void; onBlog: () => void }) {
  return (
    <footer className="relative mt-6 overflow-hidden bg-night text-white">
      <div className="dotted-map pointer-events-none absolute inset-0 opacity-25" aria-hidden />
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #6c5ce7 0%, transparent 68%)" }}
        aria-hidden
      />
      <div className="wrap relative z-10 pb-36 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-16">
          <div>
            <p className="eyebrow eyebrow--lamp !text-white/50">Available for work · Q3 2026</p>
            <a href="mailto:visamotion365@gmail.com" className="group mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="text-[clamp(34px,5.2vw,62px)] font-normal leading-none tracking-[-0.035em] text-white">Let's connect</span>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-white group-hover:text-night sm:h-13 sm:w-13">
                <ArrowUpRight size={20} />
              </span>
            </a>
            <p className="mt-4 max-w-[46ch] text-[14.5px] leading-relaxed text-white/50">
              Tell me what you're building and what needs to change. I'll reply with honest thoughts, a rough scope and a fixed price — usually within a day.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button type="button" onClick={onBook} className="btn btn-light btn-sm">
                <MeetIcon size={14} />
                Book a call
              </button>
              <a href="mailto:visamotion365@gmail.com" className="btn btn-sm border border-white/15 px-4 text-white/80 transition-colors hover:bg-white/10 hover:text-white">
                <Mail size={14} />
                visamotion365@gmail.com
              </a>
            </div>

            <div className="mt-7 flex items-center gap-3">
              <img src="/assets/avatar.webp" alt="" className="h-10 w-10 rounded-full object-cover ring-2 ring-white/15" />
              <div>
                <p className="text-[13.5px] leading-tight text-white/85">Shariyar Nasim</p>
                <p className="mt-1 text-[11.5px] leading-tight text-white/40">Developer · VisaMOTion · Dhaka, BD</p>
              </div>
              <div className="ml-2 flex items-center gap-1.5">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid h-8 w-8 place-items-center rounded-[9px] text-white transition-all duration-300 hover:-translate-y-1 hover:rotate-[-5deg]"
                    style={{ background: social.bg, color: social.fg }}
                  >
                    <SocialGlyph label={social.label} className="h-3.5 w-3.5 text-[11px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.14em] text-white/35">Explore</p>
              <ul className="mt-3 grid gap-2 text-[13.5px] text-white/60">
                {[
                  { label: "Selected work", href: "#work" },
                  { label: "About", href: "#about" },
                  { label: "Process", href: "#process" },
                  { label: "Experience", href: "#experience" },
                  { label: "FAQ", href: "#faq" },
                ].map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition-colors hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={onBlog} className="transition-colors hover:text-white">
                    Notes
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.14em] text-white/35">Elsewhere</p>
              <ul className="mt-3 grid gap-2 text-[13.5px] text-white/60">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a href={social.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 transition-colors hover:text-white">
                      {social.label}
                      <ArrowUpRight size={10} className="text-white/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/70" />
                    </a>
                  </li>
                ))}
                <li>
                  <a href="mailto:visamotion365@gmail.com" className="transition-colors hover:text-white">
                    Email
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/12039936052" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 transition-colors hover:text-white">
                    WhatsApp
                    <ArrowUpRight size={10} className="text-white/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/70" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 ring-1 ring-white/15">
              <img src="/assets/logo.svg" alt="" className="h-5 w-5 object-contain" />
            </span>
            <p className="text-[11.5px] text-white/35">
              Designed &amp; built by Shariyar Nasim <span className="mx-1.5 text-white/20">·</span> © 2026
              <span className="mx-1.5 text-white/20">·</span>
              <button type="button" onClick={onPrivacy} className="underline decoration-white/20 underline-offset-2 transition-colors hover:text-white/70">
                Privacy
              </button>
            </p>
          </div>
          <a href="#top" className="group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-white/40 transition-colors hover:text-white">
            Back to top
            <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
