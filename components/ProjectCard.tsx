import Image from "next/image";
import Link from "next/link";
import type { ProjectMeta } from "@/lib/projects";

export function ProjectCard({ project, showSummary = false }: { project: ProjectMeta; showSummary?: boolean }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-placeholder">
        {project.coverSvg ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03] [&>svg]:size-full"
            dangerouslySetInnerHTML={{ __html: project.coverSvg }}
          />
        ) : project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-[12px] text-muted">[ thumbnail ]</span>
        )}
      </div>
      {project.number && <p className="mt-3 text-[11px] font-medium text-muted">{project.number}</p>}
      <h3 className={`${project.number ? "mt-0.5" : "mt-3"} text-[17px] font-semibold tracking-[-0.01em] text-ink underline-offset-4 group-hover:underline`}>
        {project.cardTitle ?? project.title}
      </h3>
      {showSummary && <p className="mt-1.5 text-[14px] leading-[1.5] text-body">{project.summary}</p>}
      <p className="mt-1 text-[13px] leading-[1.4] text-muted">{project.tags.join(", ")}</p>
    </Link>
  );
}
