import Image from "next/image";
import type { ReactNode } from "react";

/** One numbered row of a project case study (Overview, Problem, …). */
export function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-hairline py-7 md:grid-cols-[200px_1fr] md:gap-8">
      <div>
        <p className="text-[11px] font-medium text-body">{n}</p>
        <h2 className="heading mt-0.5 text-[19px] leading-[1.15]">{title}</h2>
      </div>
      <div className="case-body max-w-[620px] text-[14.5px] leading-[1.65] text-body">{children}</div>
    </section>
  );
}

/** Numbered workflow steps. Each direct child <li> becomes a step. */
export function Steps({ children }: { children: ReactNode }) {
  return <ol className="steps mt-4 border-t border-hairline">{children}</ol>;
}

export function Gallery({ children }: { children: ReactNode }) {
  return <div className="mt-5 grid gap-4 sm:grid-cols-2">{children}</div>;
}

export function Shot({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="!mt-0">
      <a href={src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg border border-hairline">
        <Image src={src} alt={alt} width={1600} height={993} sizes="(min-width: 768px) 310px, 100vw" className="h-auto w-full" />
      </a>
      {caption && <figcaption className="mt-1.5 text-[12px] leading-[1.4] text-muted">{caption}</figcaption>}
    </figure>
  );
}

/** A single phone screenshot, shown at phone size rather than full column width. */
export function PhoneShot({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="mt-5 max-w-[280px]">
      <a href={src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-[20px] border border-hairline">
        <Image src={src} alt={alt} width={640} height={1387} sizes="280px" className="h-auto w-full" />
      </a>
      {caption && <figcaption className="mt-1.5 text-[12px] leading-[1.4] text-muted">{caption}</figcaption>}
    </figure>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return <p className="text-muted">[ {children} ]</p>;
}

/** Bordered folder map. Children are <Folder> rows. */
export function FolderMap({ children }: { children: ReactNode }) {
  return <div className="!mt-4 rounded-xl border border-hairline bg-card px-4 py-1">{children}</div>;
}

/**
 * One folder row. `sub` indents it as a subfolder; `agent` names the agent that
 * reads (`dir="in"`, accent) or writes (`dir="out"`, bold) it; `gate` marks a review gate.
 */
export function Folder({
  name,
  note,
  agent,
  dir,
  gate,
  sub,
}: {
  name: string;
  note?: string;
  agent?: string;
  dir?: "in" | "out";
  gate?: string;
  sub?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-hairline py-2 last:border-b-0">
      <span className={`font-mono text-[12px] ${sub ? "pl-5 text-body" : "font-bold text-ink"}`}>
        {sub && <span className="mr-1.5 text-muted">└</span>}
        {name}
      </span>
      <span className="text-right text-[12px] text-muted">
        {note}
        {agent && dir === "in" && (
          <strong className={`${note ? "ml-1" : ""} !font-semibold !text-accent-ink ${sub ? "font-mono" : ""}`}>→ {agent}</strong>
        )}
        {agent && dir === "out" && (
          <strong className={`${note ? "ml-1" : ""} !font-semibold ${sub ? "font-mono" : ""}`}>{agent} →</strong>
        )}
        {gate && <strong className="font-mono !font-semibold !text-accent-ink">{gate}</strong>}
      </span>
    </div>
  );
}

/**
 * Monospace excerpt block (e.g. a rules document) with an optional caption.
 * MDX strips leading indentation inside JSX attributes, so lines may start with a
 * "|" margin marker; it is removed and everything after it is kept verbatim.
 */
export function Excerpt({ text, caption }: { text: string; caption?: string }) {
  return (
    <figure className="!mt-5">
      <pre className="overflow-x-auto rounded-xl bg-placeholder px-4 py-4 font-mono text-[11.5px] leading-[1.6] text-ink">{text.replace(/^\n/, "").replace(/^\s*\|/gm, "")}</pre>
      {caption && <figcaption className="mt-1.5 text-[11.5px] text-muted">{caption}</figcaption>}
    </figure>
  );
}
