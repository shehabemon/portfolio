import type { SanityProject } from "@portfolio/types";

export function getNextProject(
  projects: SanityProject[],
  currentSlug: string
): SanityProject | null {
  if (projects.length <= 1) return null;
  const index = projects.findIndex((p) => p.slug === currentSlug);
  return projects[index + 1] ?? projects[0];
}
