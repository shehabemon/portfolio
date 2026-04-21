import type { Metadata } from "next";
import ProjectList from "@/components/sections/ProjectList";
import Container from "@/components/ui/Container";
import { getAllProjects, getProjectListPage, getAllCategories } from "@/lib/queries";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getProjectListPage();
  return buildMetadata(page?.seo);
}

export default async function ProjectsPage() {
  const [allProjects, page, categories] = await Promise.all([
    getAllProjects(),
    getProjectListPage(),
    getAllCategories(),
  ]);

  return (
    <Container as="main" className="pt-16 md:pt-24 lg:pt-32 pb-32">
      <header className="mb-32">
        {page?.heading && (
          <h1 className="font-newsreader text-[92px] italic tracking-tight leading-[0.9] mb-8">
            {page.heading}
          </h1>
        )}
        {page?.subheading && (
          <p className="text-brand-muted max-w-md text-sm leading-relaxed">
            {page.subheading}
          </p>
        )}
      </header>

      <ProjectList projects={allProjects} categories={categories} />
    </Container>
  );
}
