"use client";

import { useRef, type ReactNode } from "react";
import { ArrowIcon } from "./icons";

/** Scroll-snapping row. The progress line is driven by CSS scroll-timeline. */
export function Rail({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.75, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="rail-scope">
      <ul
        ref={ref}
        aria-label={label}
        className="rail no-scrollbar flex snap-x snap-mandatory scroll-px-[clamp(1rem,4vw,3.5rem)] gap-4 overflow-x-auto px-[clamp(1rem,4vw,3.5rem)] md:gap-6"
      >
        {children}
      </ul>
      <div className="wrap mt-8 flex items-center gap-6">
        <div className="h-px flex-1 bg-line">
          <div className="rail-progress h-px bg-ink" />
        </div>
        <div className="flex">
          <button type="button" aria-label="Previous pieces" className="grid size-11 place-items-center hover:text-signal" onClick={() => move(-1)}><ArrowIcon back /></button>
          <button type="button" aria-label="Next pieces" className="grid size-11 place-items-center hover:text-signal" onClick={() => move(1)}><ArrowIcon /></button>
        </div>
      </div>
    </div>
  );
}
