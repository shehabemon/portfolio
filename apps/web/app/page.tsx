import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import FeaturedWork from "@/components/sections/FeaturedWork";
import About from "@/components/sections/About";
import Container from "@/components/ui/Container";
import { getHomePage, getSiteSettings } from "@/lib/queries";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getHomePage();
  return buildMetadata(page?.seo);
}

export default async function HomePage() {
  const [page, settings] = await Promise.all([
    getHomePage(),
    getSiteSettings()
  ]);

  return (
    <Container as="main">
      <Hero data={page} />
      <FeaturedWork projects={page?.featuredProjects ?? []} />
      <About
        data={page}
        cvUrl={settings?.cvFileUrl}
        cvLabel={settings?.cvLabel}
      />
    </Container>
  );
}
