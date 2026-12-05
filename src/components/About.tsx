import { socials } from "@/data";
import { ArrowUpRight, Mail, SocialTile } from "./ui";
import { WordScrub } from "./WordScrub";

export function About() {
  return (
    <section id="about" className="section-tight">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14">
          <div className="flex min-w-0 flex-col gap-8 lg:sticky lg:top-10 lg:self-start" data-reveal>
            <div className="profile-card">
              <img src="/assets/portrait.webp" alt="Shariyar Nasim at the beach in an orange tee and life vest" width={720} height={900} loading="lazy" decoding="async" />
              <div className="profile-card-cap">
                <p className="text-[17px] leading-tight text-white">Shariyar Nasim</p>
                <p className="mono mt-1 text-[10px] uppercase tracking-[0.12em] text-white/70">Founder · Developer · Dhaka</p>
              </div>
              <span className="profile-card-live"><span className="live-dot" />Available</span>
            </div>

            <ul className="hidden gap-2.5 text-[13.5px] text-muted lg:grid">
              {["Founder of VisaMOTion", "10 live products", "Web apps, AI agents, native iOS"].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong" />
                  {item}
                </li>
              ))}
            </ul>

            <div>
              <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-soft">Elsewhere</p>
              <div className="flex flex-wrap gap-2.5">
                {socials.map((social) => (
                  <SocialTile key={social.label} {...social} tooltip={social.handle} size="sm" />
                ))}
                <span className="group relative inline-flex flex-col items-center">
                  <a
                    href="mailto:visamotion365@gmail.com"
                    aria-label="Email"
                    className="grid h-10 w-10 place-items-center rounded-[11px] bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-line)] transition-all duration-300 hover:-translate-y-1 hover:rotate-[-4deg] hover:bg-white hover:shadow-soft"
                  >
                    <Mail size={17} />
                  </a>
                  <span className="mt-1.5 text-[11px] text-soft">Email</span>
                </span>
              </div>
            </div>
          </div>

          <div data-reveal style={{ transitionDelay: "90ms" }}>
            <div className="max-w-[720px] text-[clamp(23px,2.7vw,34px)] leading-[1.34] tracking-[-0.02em]">
              <WordScrub
                parts={[
                  { text: "I'm Shariyar Nasim, a" },
                  { text: "founder and developer", mark: "blue" },
                  { text: "from Savar, Dhaka. I lead Click Marketing, Easy Online Care and GangDom, and I build visa-tech software at VisaMOTion." },
                ]}
              />
              <WordScrub
                className="mt-4"
                parts={[
                  { text: "I started in 2016 as a web designer on Fiverr, grew into design and illustration for clients abroad, and report for a national daily. Today ten of my products run" },
                  { text: "live.", mark: "pink" },
                ]}
              />
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-5">
              <a href="mailto:visamotion365@gmail.com" className="btn btn-soft group">
                Let's talk
                <ArrowUpRight size={16} className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <span className="flex items-center gap-2 text-[13.5px] text-muted">
                <span className="lamp" />
                Open for new builds
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
