import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Excerpt, Folder, FolderMap, Gallery, PhoneShot, Placeholder, Section, Shot, Steps } from "@/components/CaseSection";
import { ArrowLeft, ArrowUpRight } from "@/components/icons";
import { getProject, getProjects } from "@/lib/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

function PdfButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[13px] font-semibold text-white transition-opacity hover:opacity-85"
    >
      {label} <ArrowUpRight />
    </a>
  );
}

export default async function ProjectPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const meta: [string, string][] = [
    ["Date", project.date || "—"],
    ["Tags", project.tags.join(", ")],
    ["Tools", project.tools.join(", ")],
  ];

  return (
    <article>
      <Link href="/projects" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink hover:underline">
        <ArrowLeft /> Back to projects
      </Link>

      <h1 className="display mt-8 max-w-[760px] text-[clamp(44px,7vw,80px)] leading-[0.95]">{project.title}</h1>
      {project.subtitle && <p className="mt-3 text-[13px] font-semibold text-accent-ink">{project.subtitle}</p>}

      <div className="mt-6 grid gap-6 border-t border-rule pt-5 md:grid-cols-[1fr_auto] md:gap-12">
        <p className="max-w-[460px] text-[16px] leading-[1.55] text-body">{project.summary}</p>
        <dl className="grid grid-cols-[52px_1fr] gap-x-4 gap-y-1.5 text-[12.5px]">
          {meta.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-muted">{k}</dt>
              <dd className="text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        className={`relative mt-10 overflow-hidden rounded-xl bg-placeholder ${
          project.video ? "aspect-[1600/993]" : "aspect-[2/1]"
        }`}
      >
        {project.video ? (
          <video
            controls
            playsInline
            preload="metadata"
            poster={project.cover}
            className="absolute inset-0 size-full object-cover"
            aria-label={`${project.title} walkthrough video (no sound)`}
          >
            <source src={project.video} type="video/mp4" />
          </video>
        ) : project.coverSvg ? (
          <div aria-hidden="true" className="absolute inset-0 [&>svg]:size-full" dangerouslySetInnerHTML={{ __html: project.coverSvg }} />
        ) : project.cover ? (
          <Image src={project.cover} alt={`${project.title} screenshot`} fill sizes="(min-width:1024px) 900px, 100vw" className="object-cover" priority />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-[12px] text-muted">[ cover image / screenshot ]</span>
        )}
      </div>

      {project.chapters && project.chapters.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-muted">
          <span className="font-semibold text-ink">Walkthrough</span>
          {project.chapters.map((c) => {
            const [time, ...label] = c.split(" ");
            return (
              <span key={c}>
                <span className="tabular-nums text-accent-ink">{time}</span> {label.join(" ")}
              </span>
            );
          })}
        </div>
      )}

      <div className="mt-10 border-b border-hairline">
        <MDXRemote
          source={project.body}
          components={{
            Section,
            Steps,
            PhoneShot,
            Placeholder,
            Gallery,
            Shot,
            FolderMap,
            Folder,
            Excerpt,
            PdfButton: (props: { label?: string }) =>
              project.pdf ? <PdfButton href={project.pdf} label={props.label ?? "Sample (PDF)"} /> : null,
            LinkButton: (props: { href: string; label: string; primary?: boolean }) => (
              <a
                href={props.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  props.primary
                    ? "mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[13px] font-semibold !text-white !no-underline transition-opacity hover:opacity-85"
                    : "ml-2 mt-4 inline-flex h-10 items-center gap-2 rounded-full border border-hairline px-5 text-[13px] font-semibold text-ink transition-colors hover:border-ink"
                }
              >
                {props.label} <ArrowUpRight />
              </a>
            ),
          }}
        />
      </div>
    </article>
  );
}
