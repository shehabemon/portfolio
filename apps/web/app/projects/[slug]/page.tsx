import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProjectDetail from "@/components/sections/ProjectDetail";
import {
  getAllProjects,
  getProjectBySlug,
  getAllProjectSlugs,
} from "@/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { getNextProject } from "@/lib/projects";

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  const base = buildMetadata(project.seo);
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article" },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getAllProjects(),
  ]);

  if (!project) notFound();

  const projectIndex = allProjects.findIndex((p) => p.slug === slug);
  const nextProject = getNextProject(allProjects, slug);

  return (
    <ProjectDetail
      project={project}
      index={projectIndex >= 0 ? projectIndex : 0}
      nextProject={nextProject}
    />
  );
}
