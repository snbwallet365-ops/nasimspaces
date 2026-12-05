import { useEffect, useRef, useState, type FormEvent } from "react";
import { cn } from "@/utils/cn";
import { ArrowLeft, ArrowRight, Check, Close, MeetIcon, Sparkle } from "./ui";

const needs = ["UX audit", "Landing page", "Website redesign", "AI MVP", "Ongoing product design", "Something else"];
const starts = ["As soon as possible", "Within a month", "In 1 to 3 months", "Just exploring"];
const budgets = ["Under $2K", "$2K to $5K", "$5K+", "Not sure yet"];

type Answers = {
  need: string;
  start: string;
  budget: string;
  name: string;
  email: string;
  message: string;
};

const emptyAnswers: Answers = { need: "", start: "", budget: "", name: "", email: "", message: "" };

function ChoiceList({
  legend,
  options,
  onSelect,
}: {
  legend: string;
  options: string[];
  onSelect: (value: string) => void;
}) {
  return (
    <fieldset className="min-w-0 border-0 p-0">
      <legend className="text-[19px] font-medium leading-snug tracking-[-0.015em] text-ink-deep sm:text-[21px]">{legend}</legend>
      <div className="mt-4 grid gap-1.5 sm:grid-cols-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            className="group flex items-center justify-between gap-3 rounded-[13px] bg-white px-4 py-3 text-left text-[14.5px] text-ink shadow-[inset_0_0_0_1px_var(--color-line)] transition-all duration-300 hover:-translate-y-0.5 hover:text-ink-deep hover:shadow-[inset_0_0_0_1px_var(--color-line-strong),0_8px_20px_-12px_rgb(20_22_40_/_0.25)]"
          >
            {option}
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line-strong text-transparent transition-colors group-hover:border-ink-deep group-hover:text-ink-deep">
              <Check size={10} />
            </span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Inquiry({ onBook }: { onBook: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const timer = useRef<number | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const choose = (key: "need" | "start" | "budget", value: string, next: number) => {
    setAnswers((previous) => ({ ...previous, [key]: value }));
    setError("");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStep(next), 200);
  };

  const back = () => {
    setError("");
    setStep((value) => Math.max(0, value - 1));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!answers.name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(answers.email.trim())) {
      setError("Add your name and a working email.");
      return;
    }
    setError("");
    setSending(true);
    const lines = [
      "New project brief — " + answers.name,
      "Email: " + answers.email,
      answers.need ? "Need: " + answers.need : "",
      answers.start ? "Start: " + answers.start : "",
      answers.budget ? "Budget: " + answers.budget : "",
      answers.message ? "Details: " + answers.message : "",
    ].filter(Boolean);
    const body = lines.join("\n");
    const whatsapp = "https://wa.me/12039936052?text=" + encodeURIComponent(body);
    window.open(whatsapp, "_blank", "noopener,noreferrer");
    timer.current = window.setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 700);
  };

  const reset = () => {
    setAnswers(emptyAnswers);
    setStep(0);
    setSent(false);
    setError("");
    setSending(false);
  };

  const picked = [
    { key: "need", label: answers.need, step: 0 },
    { key: "start", label: answers.start, step: 1 },
    { key: "budget", label: answers.budget, step: 2 },
  ].filter((item) => item.label);

  return (
    <section id="inquiry" className="section">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <div className="lg:sticky lg:top-8 lg:self-start" data-reveal>
            <p className="eyebrow eyebrow--lamp">Start a project</p>
            <h2 className="h-section mt-3 max-w-[15ch]">
              <span className="text-ink">Have a project in mind?</span> <span className="text-soft">Tell me in 4 quick steps.</span>
            </h2>
            <p className="mt-3 text-[16px] text-muted">No call needed to start.</p>

            <div className="mt-7 flex items-start gap-3">
              <img src="/assets/avatar.webp" alt="" className="h-10 w-10 rounded-full object-cover ring-1 ring-line" />
              <div>
                <p className="max-w-[300px] rounded-[16px] rounded-tl-[5px] bg-surface px-4 py-3 text-[13.5px] leading-relaxed text-ink">
                  I read every brief myself.
                  <br />
                  You'll hear back within 24 hours.
                </p>
                <span className="mt-1.5 flex items-center gap-1.5 pl-1 font-mono text-[10px] uppercase tracking-[0.08em] text-soft">
                  Shariyar
                  <span className="flex items-center gap-0.5 typing" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-7 grid max-w-[380px] grid-cols-2 gap-1.5">
              <div className="rounded-[12px] bg-surface p-3">
                <p className="mono text-[9px] uppercase tracking-[0.1em] text-soft">Rate</p>
                <p className="mt-1 text-[13px] leading-tight text-ink">Fixed scope</p>
                <p className="text-[13px] leading-tight text-muted">Weekly builds</p>
              </div>
              <div className="rounded-[12px] bg-surface p-3">
                <p className="mono text-[9px] uppercase tracking-[0.1em] text-soft">Replying</p>
                <p className="mt-1 text-[13px] leading-tight text-ink">Within 24 hours</p>
                <p className="text-[13px] leading-tight text-muted">UTC+6 · Dhaka</p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["/assets/work/first-fly-crm.webp", "/assets/work/axiom-visa.webp", "/assets/work/visahobe-os.webp"].map((src) => (
                  <img key={src} src={src} alt="" className="h-7 w-7 rounded-full object-cover ring-2 ring-white" />
                ))}
              </div>
              <p className="text-[12.5px] leading-snug text-muted">
                Briefs go straight to my phone. <br className="hidden sm:block" />
                WhatsApp opens with your answers filled in.
              </p>
            </div>
          </div>

          <div ref={cardRef} className="rounded-[28px] bg-surface p-5 sm:p-7 lg:p-9" data-reveal style={{ transitionDelay: "80ms" }}>
            {sent ? (
              <div className="flex min-h-[430px] flex-col items-center justify-center py-6 text-center">
                <div className="spark relative grid h-[72px] w-[72px] place-items-center rounded-full bg-[#e9fbf0] text-[#1c9c58]">
                  <Check size={30} />
                  {[0, 45, 90, 135].map((angle) => (
                    <span
                      key={angle}
                      className="absolute left-1/2 top-1/2"
                      style={{ transform: `rotate(${angle}deg) translateX(52px)` }}
                      aria-hidden
                    >
                      <Sparkle size={9} className="text-[#34d1a4]" />
                    </span>
                  ))}
                </div>
                <h3 className="mt-6 text-[26px] font-normal tracking-[-0.02em] text-ink-deep">Brief sent. Thank you!</h3>
                <div className="mt-5 flex w-full max-w-[380px] items-start gap-2.5 text-left">
                  <img src="/assets/avatar.webp" alt="" className="h-9 w-9 rounded-full object-cover" />
                  <div>
                    <p className="rounded-[16px] rounded-tl-[5px] bg-white px-4 py-3 text-[13.5px] leading-relaxed text-ink shadow-[inset_0_0_0_1px_var(--color-line)]">
                      Thanks {answers.name.trim().split(" ")[0] || "there"}! I'll reply within 24 hours.
                    </p>
                    <p className="mt-1.5 pl-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-soft">Delivered · just now</p>
                  </div>
                </div>
                <p className="mt-5 text-[13px] text-muted">I reply within 24 hours (UTC+6).</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                  <button type="button" onClick={onBook} className="btn btn-dark btn-sm">
                    <MeetIcon size={14} /> Book a call instead
                  </button>
                  <button type="button" onClick={reset} className="btn btn-soft btn-sm">
                    Send another brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                <div className="flex items-center justify-between">
                  <span className="mono text-[10px] uppercase tracking-[0.12em] text-soft">Project brief</span>
                  <span className="flex items-center gap-1.5 font-mono text-[10px] text-soft">
                    <span className="lamp" />
                    {step + 1} of 4
                  </span>
                </div>

                {picked.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {picked.map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setStep(item.step)}
                        className="group inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 text-[11.5px] text-ink shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors hover:bg-surface-strong"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-lamp" aria-hidden />
                        {item.label}
                        <Close size={10} className="text-soft transition-colors group-hover:text-ink" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-6 min-h-[330px]">
                  <div key={step} className="step-enter">
                    {step === 0 && <ChoiceList legend="What can I help you with?" options={needs} onSelect={(value) => choose("need", value, 1)} />}
                    {step === 1 && <ChoiceList legend="When would you like to start?" options={starts} onSelect={(value) => choose("start", value, 2)} />}
                    {step === 2 && <ChoiceList legend="Roughly what's your budget?" options={budgets} onSelect={(value) => choose("budget", value, 3)} />}

                    {step === 3 && (
                      <div>
                        <p className="text-[19px] font-medium leading-snug tracking-[-0.015em] text-ink-deep sm:text-[21px]">Where can I reach you?</p>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          <div>
                            <label htmlFor="brief-name" className="field-label">
                              Name
                            </label>
                            <input
                              id="brief-name"
                              type="text"
                              autoComplete="name"
                              required
                              value={answers.name}
                              onChange={(event) => setAnswers((previous) => ({ ...previous, name: event.target.value }))}
                              className="field-input"
                              placeholder="Your name"
                            />
                          </div>
                          <div>
                            <label htmlFor="brief-email" className="field-label">
                              Email
                            </label>
                            <input
                              id="brief-email"
                              type="email"
                              autoComplete="email"
                              required
                              value={answers.email}
                              onChange={(event) => setAnswers((previous) => ({ ...previous, email: event.target.value }))}
                              className="field-input"
                              placeholder="you@company.com"
                            />
                          </div>
                        </div>
                        <div className="mt-3">
                          <label htmlFor="brief-message" className="field-label">
                            About your project <span className="font-normal text-soft">(optional)</span>
                          </label>
                          <textarea
                            id="brief-message"
                            rows={4}
                            value={answers.message}
                            onChange={(event) => setAnswers((previous) => ({ ...previous, message: event.target.value }))}
                            placeholder="What are you building? A link helps"
                            className="field-input resize-none"
                          />
                        </div>
                        {error && (
                          <p role="alert" className="mt-2.5 text-[12.5px] text-[#b42318]">
                            {error}
                          </p>
                        )}
                        <div className="mt-4 flex justify-center">
                          <button type="submit" disabled={sending} className="btn btn-dark w-full disabled:cursor-wait disabled:opacity-80 sm:w-auto">
                            {sending ? (
                              <>
                                <span className="h-3.5 w-3.5 animate-spin rounded-full border-[1.5px] border-white/30 border-t-white" aria-hidden />
                                Sending brief…
                              </>
                            ) : (
                              <>
                                Send a brief
                                <ArrowRight size={15} />
                              </>
                            )}
                          </button>
                        </div>
                        <p className="mt-3 text-center text-[11.5px] leading-relaxed text-muted">
                          By sending, you agree to the{" "}
                          <a href="https://aboichuk.com/privacy/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 transition-colors hover:text-ink">
                            privacy notice
                          </a>
                          .
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-[1fr_auto_1fr] items-center">
                  <button
                    type="button"
                    onClick={back}
                    disabled={step === 0}
                    className={cn(
                      "inline-flex h-9 items-center gap-1.5 justify-self-start rounded-full pl-1 pr-3 text-[12.5px] transition-colors",
                      step === 0 ? "cursor-not-allowed text-disabled" : "text-muted hover:bg-white hover:text-ink-deep",
                    )}
                  >
                    <ArrowLeft size={13} />
                    Back
                  </button>
                  <div className="flex items-center gap-1.5" aria-hidden>
                    {[0, 1, 2, 3].map((item) => (
                      <span
                        key={item}
                        className={cn(
                          "h-[3px] rounded-full transition-all duration-400",
                          item === step ? "w-6 bg-ink" : item < step ? "w-3 bg-muted" : "w-3 bg-line-strong",
                        )}
                      />
                    ))}
                  </div>
                  <span className="justify-self-end font-mono text-[10px] text-soft">{step + 1} / 4</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
