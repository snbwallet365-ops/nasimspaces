import { useEffect, useMemo, useRef } from "react";

type Part = { text: string; mark?: "" | "blue" | "pink" };

export function WordScrub({ parts, className }: { parts: Part[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = useMemo(
    () =>
      parts.flatMap((part) =>
        part.text
          .split(/\s+/)
          .filter(Boolean)
          .map((word) => ({ word, mark: part.mark })),
      ),
    [parts],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      nodes.forEach((node) => node.style.setProperty("--p", "1"));
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.34;
      const t = Math.min(1, Math.max(0, (start - rect.top) / (start - end + rect.height * 0.6)));
      const total = nodes.length;
      nodes.forEach((node, index) => {
        const local = Math.min(1, Math.max(0, t * (total + 6) - index) / 6);
        node.style.setProperty("--p", local.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [words]);

  return (
    <p ref={ref} className={className}>
      {words.map((item, index) => (
        <span key={index}>
          <span data-w className={`scrub-word${item.mark ? ` scrub-word--${item.mark}` : ""}`}>
            {item.word}
          </span>{" "}
        </span>
      ))}
    </p>
  );
}
