"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const WIDE = ["lawtaxaiverify", "researchbriefs", "memostoolscode", "primarysources"];
const NARROW = ["lawtaxaive", "primarysrc"];
const POOL = "abcdefghijklmnopqrstuvwxyz";

function useScramble(rows: string[]) {
  const [display, setDisplay] = useState(rows);
  const frame = useRef<number | null>(null);

  const run = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    const start = performance.now();
    const DURATION = 700;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setDisplay(
        rows.map((row) =>
          row
            .split("")
            .map((ch, i) => (i / row.length < t ? ch : POOL[Math.floor(Math.random() * POOL.length)]))
            .join(""),
        ),
      );
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [rows]);

  useEffect(() => {
    setDisplay(rows);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [rows]);

  return [display, run] as const;
}

function Letters({ rows, className }: { rows: string[]; className: string }) {
  const lineAfter = rows.length / 2 - 1;
  return (
    <div aria-hidden className={`min-w-0 flex-1 font-sans text-[11.5px] font-medium text-accent ${className}`}>
      {rows.map((row, r) => (
        <div
          key={r}
          className={`flex justify-between py-[4px] ${r === lineAfter ? "border-b border-accent" : ""}`}
        >
          {row.split("").map((ch, i) => (
            <span key={i} className="w-3 text-center">
              {ch}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function DiscoverGrid() {
  const [wide, scramble] = useScramble(WIDE);

  return (
    <div className="flex items-center" onMouseEnter={scramble}>
      <Link
        href="/projects"
        onFocus={scramble}
        className="relative z-10 grid size-[86px] shrink-0 place-items-center rounded-full border border-accent bg-card text-[13px] font-semibold text-ink transition-colors hover:bg-accent hover:text-white md:size-[88px]"
      >
        Discover
        <span className="sr-only"> projects</span>
      </Link>
      {/* connector line from the circle into the grid */}
      <span aria-hidden className="hidden h-px w-6 bg-accent md:block" />
      <Letters rows={wide} className="hidden md:block" />
    </div>
  );
}

/** Mobile-only 2-row version shown under the photo row. */
export function DiscoverGridNarrow() {
  const [narrow, scramble] = useScramble(NARROW);
  return (
    <div onTouchStart={scramble} onMouseEnter={scramble}>
      <Letters rows={narrow} className="block" />
    </div>
  );
}
