import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectGrid } from "@/components/ProjectGrid";
import { getProjectMetas } from "@/lib/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const projects = getProjectMetas();
  return (
    <>
      <PageHeader
        title="Projects"
        intro="AI workflows and tools I've built across law and tax. Each one shows the tools, the workflow and how the output was checked."
      />
      <div className="mt-7">
        <ProjectGrid projects={projects} />
      </div>
    </>
  );
}
