import { socials } from "@/data";
import { ArrowUpRight, Mail, SocialTile } from "./ui";

export function About() {
  return (
    <section id="about" className="section-tight">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <div className="flex flex-col gap-8 lg:sticky lg:top-10 lg:self-start" data-reveal>
            <div>
              <p className="eyebrow">About</p>
              <p className="mt-4 max-w-[190px] font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-soft">
                Developer building visa-tech products from Dhaka, Bangladesh
              </p>
            </div>

            <ul className="hidden gap-2.5 text-[13.5px] text-muted lg:grid">
              {["Founder of VisaMOTion", "10 live products · 100+ repos on GitHub", "Web apps, AI agents and native iOS"].map((item) => (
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
            <div className="max-w-[800px] text-[clamp(23px,2.7vw,34px)] leading-[1.36] tracking-[-0.02em] text-ink">
              <p>
                I'm Shariyar Nasim, a developer from Dhaka. I build the software a visa agency actually runs on:
                <span className="marker"> agency CRMs</span>, eVisa platforms, AI visa assistants and native iOS apps.
              </p>
              <p className="mt-4">
                Ten of those products are live right now, from First Fly CRM with its two staff portals to Axiom Visa covering
                <span className="marker marker--blue"> 180 destinations</span>, and the VisaHOBe workspace the team opens every morning.
                Each one runs on a real database, real logins and real client data, not a demo.
              </p>
              <p className="mt-4">
                I work end to end: schema, screens, integrations, deployment and the domain. That means passport OCR that fills a client form,
                a WhatsApp Business inbox inside the CRM, and a build you can open on your phone from the
                <span className="marker marker--pink"> first week</span>.
              </p>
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
