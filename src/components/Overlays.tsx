import { useEffect, useState } from "react";
import { posts } from "@/data";
import { cn } from "@/utils/cn";
import { ArrowRight, ArrowUpRight, Calendar, Check, ChevronDown, Clock, MeetIcon, Modal, Plus, Sparkle } from "./ui";

const pad = (value: number) => String(value).padStart(2, "0");

function upcomingDays(count: number) {
  const days: Date[] = [];
  const cursor = new Date();
  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    if (cursor.getDay() !== 0 && cursor.getDay() !== 6) days.push(new Date(cursor));
  }
  return days;
}

const slotTimes = ["10:00", "14:30", "18:00"];

export function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [dayIndex, setDayIndex] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [booked, setBooked] = useState(false);
  const days = upcomingDays(5);
  const day = days[dayIndex];

  useEffect(() => {
    if (!open) return;
    setBooked(false);
    setSlot(null);
    setError("");
  }, [open]);

  const confirm = () => {
    if (!slot || !name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setError("Pick a time and add your name and email.");
      return;
    }
    setError("");
    const text = [
      "Intro call request — " + name,
      "Email: " + email,
      "Preferred: " + new Intl.DateTimeFormat("en-US", { weekday: "long", month: "short", day: "numeric" }).format(day) + " at " + slot + " (UTC+6)",
    ].join("\n");
    window.open("https://wa.me/12039936052?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
    setBooked(true);
  };

  const addToCalendar = () => {
    if (!slot) return;
    const [hours, minutes] = slot.split(":").map(Number);
    const startDay = `${day.getFullYear()}${pad(day.getMonth() + 1)}${pad(day.getDate())}`;
    const end = new Date(day);
    end.setHours(hours, minutes + 30, 0, 0);
    const endDay = `${end.getFullYear()}${pad(end.getMonth() + 1)}${pad(end.getDate())}`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Shariyar Nasim//Intro call//EN",
      "BEGIN:VEVENT",
      `UID:${Date.now()}@aboichuk.com`,
      `DTSTART;TZID=Asia/Dhaka:${startDay}T${pad(hours)}${pad(minutes)}00`,
      `DTEND;TZID=Asia/Dhaka:${endDay}T${pad(end.getHours())}${pad(end.getMinutes())}00`,
      "SUMMARY:Intro call — Shariyar Nasim",
      "DESCRIPTION:30-minute Google Meet intro call.",
      "LOCATION:Google Meet",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "intro-call-shariyar-nasim.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const dayLabel = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "short", day: "numeric" }).format(day);

  return (
    <Modal open={open} onClose={onClose} label="Book an intro call" className="max-w-[640px]">
      <div className="relative overflow-hidden bg-night p-6 pr-14 text-white sm:p-8 sm:pr-16">
        <div className="dotted-map pointer-events-none absolute inset-0 opacity-25" aria-hidden />
        <div className="relative z-10">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
            <span className="lamp" />
            Available for new builds
          </div>
          <h2 className="mt-3 text-[26px] font-normal leading-tight tracking-[-0.025em] sm:text-[30px]">Book a 30-minute intro call</h2>
          <p className="mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-white/55">
            Google Meet, camera optional. Bring the rough idea, the deadline and one honest question.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="tag-on-glass inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[11px]">
              <MeetIcon size={12} /> Google Meet
            </span>
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-white/10 px-2.5 font-mono text-[10px] text-white/70 ring-1 ring-white/15">
              <Clock size={11} /> 30 min · UTC+6
            </span>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        {booked ? (
          <div className="flex flex-col items-center py-3 text-center">
            <span className="spark grid h-14 w-14 place-items-center rounded-full bg-[#e9fbf0] text-[#1c9c58]">
              <Check size={25} />
            </span>
            <h3 className="mt-4 text-[24px] font-normal tracking-[-0.02em] text-ink-deep">You're booked.</h3>
            <p className="mt-1.5 text-[13.5px] text-muted">Your request is on its way — you will get a confirmation on WhatsApp or email.</p>
            <div className="mt-5 w-full max-w-[340px] rounded-[16px] bg-surface p-4 text-left">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink shadow-[inset_0_0_0_1px_var(--color-line)]">
                  <Calendar size={16} />
                </span>
                <div>
                  <p className="text-[13.5px] font-medium text-ink-deep">{dayLabel}</p>
                  <p className="text-[12px] text-muted">
                    {slot} · 30 minutes
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
                <img src="/assets/avatar.webp" alt="" className="h-7 w-7 rounded-full object-cover" />
                <div>
                  <p className="text-[12px] font-medium leading-tight text-ink">Shariyar Nasim</p>
                  <p className="text-[10.5px] leading-tight text-soft">Developer · host</p>
                </div>
                <span className="ml-auto font-mono text-[9px] uppercase text-soft">30 min</span>
              </div>
            </div>
            <div className="mt-5 flex w-full max-w-[340px] flex-col gap-2">
              <button type="button" onClick={addToCalendar} className="btn btn-dark w-full">
                <Calendar size={15} />
                Add to calendar
              </button>
              <button type="button" onClick={onClose} className="btn btn-soft w-full">
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="mono text-[10px] uppercase tracking-[0.12em] text-soft">Pick a day</p>
            <div className="mt-2 grid grid-cols-5 gap-1.5">
              {days.map((item, index) => (
                <button
                  key={item.toISOString()}
                  type="button"
                  onClick={() => setDayIndex(index)}
                  aria-pressed={index === dayIndex}
                  className={cn(
                    "flex flex-col items-center gap-0.5 rounded-[12px] py-2.5 transition-all duration-300",
                    index === dayIndex ? "bg-button text-white shadow-sm" : "bg-surface text-ink hover:bg-surface-strong",
                  )}
                >
                  <span className={cn("font-mono text-[9px] uppercase", index === dayIndex ? "text-white/60" : "text-soft")}>
                    {new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(item)}
                  </span>
                  <span className="text-[18px] leading-tight">{item.getDate()}</span>
                  <span className={cn("font-mono text-[8.5px] uppercase", index === dayIndex ? "text-white/50" : "text-soft")}>
                    {new Intl.DateTimeFormat("en-US", { month: "short" }).format(item)}
                  </span>
                </button>
              ))}
            </div>

            <p className="mono mt-4 text-[10px] uppercase tracking-[0.12em] text-soft">Pick a time · UTC+6</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {slotTimes.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSlot(time)}
                  aria-pressed={slot === time}
                  className={cn(
                    "rounded-[11px] py-2.5 font-mono text-[12px] transition-all duration-300",
                    slot === time ? "bg-button text-white" : "bg-surface text-ink hover:bg-surface-strong",
                  )}
                >
                  {time}
                </button>
              ))}
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <div>
                <label htmlFor="book-name" className="field-label">
                  Name
                </label>
                <input
                  id="book-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  placeholder="Your name"
                  className="field-input"
                />
              </div>
              <div>
                <label htmlFor="book-email" className="field-label">
                  Email
                </label>
                <input
                  id="book-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="field-input"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-2.5 text-[12.5px] text-[#b42318]">
                {error}
              </p>
            )}

            <button type="button" onClick={confirm} className="btn btn-dark mt-4 w-full">
              Confirm {slot ? `· ${slot}` : "call"}
              <ArrowRight size={15} />
            </button>
            <p className="mt-2.5 text-center text-[11.5px] text-soft">No pitch deck needed. Reschedule via Telegram anytime.</p>
          </div>
        )}
      </div>
    </Modal>
  );
}

export function BlogModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [openPost, setOpenPost] = useState<number | null>(0);

  return (
    <Modal open={open} onClose={onClose} label="Notes on design" className="max-w-[700px]">
      <div className="border-b border-line bg-surface p-6 pr-14 sm:p-8 sm:pr-16">
        <div className="flex items-center gap-2">
          <span className="eyebrow">Notes</span>
          <span className="ml-auto mono text-[10px] uppercase tracking-[0.08em] text-soft">04 essays</span>
        </div>
        <h2 className="mt-3 text-[clamp(25px,4vw,32px)] font-normal leading-tight tracking-[-0.025em] text-ink-deep">Thinking in public.</h2>
        <p className="mt-2 max-w-[48ch] text-[13.5px] leading-relaxed text-muted">
          Loose notes on product design, AI tooling and shipping good work fast. Written between projects, mostly with coffee.
        </p>
      </div>

      <ul className="divide-y divide-line">
        {posts.map((post, index) => {
          const isOpen = openPost === index;
          return (
            <li key={post.title}>
              <button
                type="button"
                onClick={() => setOpenPost(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="group flex w-full items-start gap-4 p-5 text-left transition-colors hover:bg-surface/60 sm:px-8"
              >
                <span className="mt-1 flex w-[62px] shrink-0 flex-col gap-1">
                  <span className="rounded-full bg-surface px-2 py-0.5 text-center font-mono text-[9px] uppercase tracking-[0.05em] text-muted">{post.category}</span>
                  <span className="text-center font-mono text-[8.5px] uppercase tracking-[0.04em] text-soft">{post.date}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[16px] font-medium leading-snug text-ink-deep">{post.title}</span>
                  {!isOpen && <span className="mt-1 block truncate text-[12.5px] text-muted">{post.excerpt}</span>}
                  <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.08em] text-soft">{post.read}</span>
                </span>
                <span className={cn("mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full transition-all", isOpen ? "rotate-45 bg-button text-white" : "bg-surface text-ink")}>
                  <Plus size={13} />
                </span>
              </button>
              {isOpen && (
                <div className="step-enter px-5 pb-5 sm:px-8">
                  <p className="border-l-2 border-line pl-4 text-[13.5px] leading-relaxed text-muted">{post.body}</p>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between gap-3 border-t border-line p-5 sm:px-8">
        <p className="text-[11.5px] text-soft">New notes go out when a project teaches me something.</p>
        <a href="https://aboichuk.com/blog/" target="_blank" rel="noopener noreferrer" className="group inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-ink-deep">
          Full blog
          <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </Modal>
  );
}

export function PrivacyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} label="Privacy notice" className="max-w-[560px]">
      <div className="p-6 pr-14 sm:p-8 sm:pr-16">
        <p className="eyebrow">Privacy</p>
        <h2 className="mt-3 text-[26px] font-normal tracking-[-0.025em] text-ink-deep">The short version.</h2>
        <div className="mt-4 grid gap-3 text-[13.5px] leading-relaxed text-muted">
          <p>
            This is the working portfolio of Shariyar Nasim. It does not use analytics, cookies or third-party trackers, and nothing you type
            into the brief or booking forms is submitted, stored or shared.
          </p>
          <p>
            Buttons that point to external services — Dribbble, Behance, Telegram, LinkedIn, X, Cal.com and the AI assistants — open those services,
            which have their own privacy policies. Add-to-calendar files are generated locally in your browser.
          </p>
          <div className="rounded-[14px] bg-surface p-3.5">
            <p className="flex items-start gap-2 text-ink">
              <Sparkle size={14} className="mt-0.5 shrink-0 text-[#c7b300]" />
              The calendar booking is simulated for demonstration. For a real call, use{" "}
              <a href="https://cal.com/andrii-boichuk/intro" target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2">
                cal.com/andrii-boichuk/intro
              </a>
              .
            </p>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-soft">Updated June 2026</span>
          <a href="mailto:hello@aboichuk.com" className="inline-flex items-center gap-1.5 text-[13px] text-ink-deep underline underline-offset-4">
            Contact
            <ChevronDown size={12} className="-rotate-90" />
          </a>
        </div>
      </div>
    </Modal>
  );
}
