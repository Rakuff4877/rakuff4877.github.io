"use client";

import { useState } from "react";
import { ProjectCard } from "./ProjectCard";
import type { ProjectMeta } from "@/lib/projects";

export const FILTERS = [
  "All",
  "Tax Research",
  "Legal Research",
  "Prompt Design",
  "Scheduled AI Task",
  "Multi-Agent Workflow",
  "Verification",
  "Concept Submission",
  "Product Build",
] as const;

export function ProjectGrid({ projects }: { projects: ProjectMeta[] }) {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");
  const match = (p: ProjectMeta) => active === "All" || p.tags.includes(active);
  const main = projects.filter((p) => p.section === "main" && match(p));
  const other = projects.filter((p) => p.section === "other" && match(p));

  return (
    <>
      <div role="group" aria-label="Filter projects by tag" className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <div className="flex w-max gap-2 py-1 sm:w-auto sm:flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={active === f}
              onClick={() => setActive(f)}
              data-filter={f}
              className={`h-9 whitespace-nowrap rounded-full border px-4 text-[13px] font-medium transition-colors ${
                active === f
                  ? "border-ink bg-ink text-white"
                  : "border-hairline text-ink hover:border-ink"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite">
        {main.length > 0 && (
          <div className="mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {main.map((p) => (
              <div key={p.slug} data-tags={p.tags.join("|")}>
                <ProjectCard project={p} showSummary />
              </div>
            ))}
          </div>
        )}

        {other.length > 0 && (
          <section data-other aria-labelledby="other-builds" className="mt-16 border-t border-hairline pt-7">
            <h2 id="other-builds" className="heading text-[22px]">
              Other builds
            </h2>
            <p className="mt-1 max-w-[520px] text-[14px] text-muted">
              Full AI products outside law and tax.
            </p>
            <div className="mt-6 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {other.map((p) => (
                <div key={p.slug} data-tags={p.tags.join("|")}>
                <ProjectCard project={p} showSummary />
              </div>
              ))}
            </div>
          </section>
        )}

        {main.length + other.length === 0 && (
          <p className="mt-12 text-[14px] text-muted">No projects with this tag yet.</p>
        )}
      </div>
    </>
  );
}
