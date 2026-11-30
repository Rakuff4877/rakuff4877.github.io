import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ArrowRight } from "@/components/icons";
import { skills } from "@/content/skills";
import { getProjectMetas } from "@/lib/projects";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  const projects = new Map(getProjectMetas().map((p) => [p.slug, p]));

  return (
    <>
      <PageHeader title="Skills" intro="The AI tooling I use to build research workflows and tools." />

      <div className="mt-2">
        {skills.map((g) => {
          const related = (g.projects ?? []).map((s) => projects.get(s)).filter((p) => p !== undefined);
          return (
            <section key={g.n} className="grid gap-4 border-b border-hairline py-8 md:grid-cols-[200px_1fr] md:gap-8">
              <div>
                <p className="text-[11px] font-medium text-body">{g.n}</p>
                <h2 className="heading mt-0.5 text-[clamp(26px,3vw,34px)] leading-[1.05]">{g.title}</h2>
              </div>
              <div className="max-w-[640px]">
                {g.blurb && <p className="text-[14.5px] leading-[1.6] text-body">{g.blurb}</p>}
                <ul className={`flex flex-wrap gap-2 ${g.blurb ? "mt-4" : ""}`}>
                  {g.items.map((item) => (
                    <li key={item} className="rounded-full border border-hairline px-3.5 py-1.5 text-[13px] text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
                {related.length > 0 && (
                  <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px]">
                    <span className="text-muted">Used in</span>
                    {related.map((p) => (
                      <Link key={p.slug} href={`/projects/${p.slug}`} className="inline-flex items-center gap-1 font-semibold text-ink hover:underline">
                        {p.title} <ArrowRight />
                      </Link>
                    ))}
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
