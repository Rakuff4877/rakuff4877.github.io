import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ProjectMeta = {
  slug: string;
  title: string;
  /** Entry number shown on cards (only the numbered portfolio entries have one). */
  number?: string;
  /** Sort position across all projects. */
  order: number;
  summary: string;
  date: string;
  tags: string[];
  tools: string[];
  featured: boolean;
  section: "main" | "other";
  thumbnail?: string;
  cover?: string;
  pdf?: string;
  /** Walkthrough video shown in place of the cover image (cover becomes its poster). */
  video?: string;
  /** Optional chapter list for the video: "m:ss Label". */
  chapters?: string[];
  /** Short line shown under the title on the project page. */
  subtitle?: string;
  /** Title used on project cards, if different from the page title. */
  cardTitle?: string;
  /** Markup of `cover` when it is an SVG, inlined so it can use the site's fonts. */
  coverSvg?: string;
};

export type Project = ProjectMeta & { body: string };

const DIR = path.join(process.cwd(), "content", "projects");

function read(file: string): Project {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const meta = data as Omit<ProjectMeta, "slug">;
  const coverSvg = meta.cover?.endsWith(".svg")
    ? fs.readFileSync(path.join(process.cwd(), "public", meta.cover), "utf8")
    : undefined;
  return { ...meta, coverSvg, slug: file.replace(/\.mdx$/, ""), body: content };
}

export function getProjects(): Project[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(read)
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

/** Metadata only — safe to pass to client components (no MDX body). */
export function getProjectMetas(): ProjectMeta[] {
  return getProjects().map((p) => {
    const meta: Partial<Project> = { ...p };
    delete meta.body;
    return meta as ProjectMeta;
  });
}
