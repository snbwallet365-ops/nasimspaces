import { useState } from "react";
import { faqs } from "@/data";
import { cn } from "@/utils/cn";
import { ArrowUpRight, Mail, PaperPlane, Plus } from "./ui";

const askLinks = [
  { label: "ChatGPT", href: "https://chatgpt.com/?q=Tell%20me%20about%20Shariyar%20Nasim%2C%20a%20developer%20building%20visa-tech%20products%2C%20based%20on%20this%20portfolio" },
  { label: "Claude", href: "https://claude.ai/new?q=Tell%20me%20about%20Shariyar%20Nasim%2C%20a%20developer%20building%20visa-tech%20products%2C%20based%20on%20this%20portfolio" },
  { label: "Perplexity", href: "https://www.perplexity.ai/search?q=Tell%20me%20about%20Shariyar%20Nasim%2C%20a%20developer%20building%20visa-tech%20products%2C%20based%20on%20this%20portfolio" },
  { label: "Grok", href: "https://grok.com/?q=Tell%20me%20about%20Shariyar%20Nasim%2C%20a%20developer%20building%20visa-tech%20products%2C%20based%20on%20this%20portfolio" },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-tight">
      <div className="wrap">
        <div className="grid gap-9 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-14">
          <div className="lg:sticky lg:top-8 lg:self-start" data-reveal>
            <p className="eyebrow">FAQ</p>
            <h2 className="h-section mt-3 max-w-[13ch]">Before we start.</h2>
            <p className="mt-3 max-w-[38ch] text-[15.5px] leading-relaxed text-muted">
              The questions that come up most. If yours isn't here, ask me directly — I reply within 24 hours.
            </p>

            <div className="mt-6 flex items-start gap-3">
              <img src="/assets/avatar.webp" alt="Shariyar" className="h-10 w-10 rounded-full object-cover ring-1 ring-line" />
              <div>
                <p className="max-w-[280px] rounded-[16px] rounded-tl-[5px] bg-surface px-4 py-3 text-[13.5px] leading-relaxed text-ink">
                  Hi — I'm Shariyar. Send the rough idea, not a polished brief. We can shape it together.
                </p>
                <p className="mt-1.5 pl-1 font-mono text-[10px] uppercase tracking-[0.08em] text-soft">Replies within 24 hours</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <a href="mailto:visamotion365@gmail.com" className="btn btn-soft btn-sm">
                <Mail size={14} className="text-muted" />
                Email me
              </a>
              <a href="https://wa.me/12039936052" target="_blank" rel="noopener noreferrer" className="btn btn-soft btn-sm">
                <PaperPlane size={13} className="text-muted" />
                WhatsApp
              </a>
            </div>

            <div className="mt-7 border-t border-line pt-5">
              <p className="mono text-[10px] uppercase tracking-[0.12em] text-soft">Still curious? Ask AI about my work</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {askLinks.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="chip group">
                    {link.label}
                    <ArrowUpRight size={11} className="text-soft transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-line" data-reveal style={{ transitionDelay: "80ms" }}>
            {faqs.map((faq, index) => {
              const isOpen = open === index;
              return (
                <div key={faq.q} className={cn("faq-item border-b border-line", isOpen && "is-open")}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      className="group flex w-full items-start justify-between gap-5 py-5 text-left sm:py-6"
                    >
                      <span className="flex items-start gap-3">
                        <span className="mt-[7px] hidden font-mono text-[9.5px] text-soft sm:block">{String(index + 1).padStart(2, "0")}</span>
                        <span className={cn("text-[16px] font-medium leading-snug tracking-[-0.01em] transition-colors sm:text-[17px]", isOpen ? "text-ink-deep" : "text-ink group-hover:text-ink-deep")}>
                          {faq.q}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "faq-plus mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors",
                          isOpen ? "bg-button text-white" : "bg-surface text-ink group-hover:bg-surface-strong",
                        )}
                      >
                        <Plus size={14} />
                      </span>
                    </button>
                  </h3>
                  <div id={`faq-panel-${index}`} className="faq-answer" aria-hidden={!isOpen}>
                    <div>
                      <p className="max-w-[62ch] pb-6 text-[14.5px] leading-[1.65] text-muted sm:pl-7">{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
