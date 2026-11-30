import Image from "next/image";
import Link from "next/link";
import { DiscoverGrid, DiscoverGridNarrow } from "@/components/DiscoverGrid";
import { ProjectCard } from "@/components/ProjectCard";
import { SocialLinks } from "@/components/SocialLinks";
import { ArrowRight, ArrowUpRight, GitHubIcon } from "@/components/icons";
import { getProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const approach: [string, string][] = [
  ["Know the law first.", "AI can move a matter faster, but the work still starts with knowing the law and how it applies to the facts."],
  ["Think it through before prompting.", "I work through an issue on my own first and write down how I reached each conclusion. Then I write an AI plan that states exactly what I need from the tool. In Claude Code, that means planning before any code is written."],
  ["Check my reasoning against the model\u2019s.", "With my own analysis on paper, I can write precise prompts, compare my thinking with the model\u2019s, and improve how the tool works."],
  ["Verify and keep a record.", "When I start using a new AI system, I keep verification logs so I can measure how accurate it really is."],
  ["Go slow to go fast.", "I\u2019d rather spend time up front building a process I can trust, so the work can move quickly later."],
];

function ProfilePhoto() {
  return (
    <Image
      src="/profile.jpg"
      alt="Rapheal Akuffo"
      width={620}
      height={744}
      priority
      sizes="155px"
      className="aspect-[155/186] w-[144px] shrink-0 rounded-xl object-cover md:w-[155px]"
    />
  );
}

export default function AboutPage() {
  const featured = getProjects().filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <section aria-labelledby="hero-title">
        {/* Desktop: grid + photo side by side */}
        <div className="hidden items-end gap-6 md:flex">
          <div className="min-w-0 flex-1 pb-1">
            <DiscoverGrid />
          </div>
          <ProfilePhoto />
        </div>

        {/* Mobile: circle left, photo right, 2-row grid below */}
        <div className="md:hidden">
          <div className="flex items-end justify-between">
            <DiscoverGrid />
            <ProfilePhoto />
          </div>
          <div className="mt-6">
            <DiscoverGridNarrow />
          </div>
        </div>

        <p className="heading mt-8 max-w-[640px] text-[clamp(21px,2.4vw,25px)] leading-[1.2]">
          Hi, I&apos;m Rapha — a law student working at the intersection of
        </p>
        <h1 id="hero-title" className="display -ml-[0.04em] mt-1 text-[clamp(84px,14vw,148px)]">
          Law &amp; AI
        </h1>

        <div className="mt-10 flex flex-col-reverse gap-8 md:flex-row md:items-start md:justify-between">
          <SocialLinks />
          <div className="max-w-[320px] md:max-w-[312px]">
            <p className="text-[14.5px] leading-[1.6] text-body">
              Interested in tax law, with a background in accounting and finance before law school. Here I keep the AI projects I build —
              research workflows, briefings and tools — and how I check their work against primary sources.
            </p>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink underline underline-offset-4"
            >
              <GitHubIcon className="size-4" /> github.com/Rakuff4877 <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="approach" className="mt-16 grid gap-4 border-t border-rule pt-7 md:mt-20 md:grid-cols-[200px_1fr] md:gap-8">
        <h2 id="approach" className="heading text-[24px] leading-[1.1]">
          How I approach AI in legal work
        </h2>
        <ol className="max-w-[640px]">
          {approach.map(([title, text], i) => (
            <li key={title} className="grid grid-cols-[28px_1fr] gap-2 border-b border-hairline py-4 first:pt-0 last:border-b-0">
              <span className="pt-[3px] text-[11px] font-medium tabular-nums text-accent-ink">0{i + 1}</span>
              <p className="text-[14.5px] leading-[1.6] text-body">
                <strong className="font-semibold text-ink">{title}</strong> {text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="selected" className="mt-16 border-t border-rule pt-7 md:mt-20">
        <div className="flex items-baseline justify-between">
          <h2 id="selected" className="heading text-[24px]">
            Selected Projects
          </h2>
          <Link
            href="/projects"
            className="hidden items-center gap-1 text-[13px] font-semibold text-ink underline underline-offset-4 md:inline-flex"
          >
            View all <ArrowRight />
          </Link>
        </div>
        <div className="mt-6 grid gap-8 md:grid-cols-3 md:gap-5">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <Link
          href="/projects"
          className="mt-8 inline-flex items-center gap-1 text-[13px] font-semibold text-ink underline underline-offset-4 md:hidden"
        >
          View all projects <ArrowRight />
        </Link>
      </section>
    </>
  );
}
