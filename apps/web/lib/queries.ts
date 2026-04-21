import { cache } from "react";
import { sanityClient } from "./sanity";
import type {
  SanityProject,
  SiteSettings,
  HomePage,
  ProjectListPage,
  ContactPage,
  NotFoundPage,
} from "@portfolio/types";

const PROJECT_FIELDS = `
  _id,
  title,
  "slug": slug.current,
  tagline,
  description,
  "category": category->title,
  year,
  order,
  problem,
  approachIntro,
  approach[] {
    _key,
    phase,
    content[] { ... }
  },
  projectVideo {
    sectionTitle,
    sectionSubtitle,
    "videoFileUrl": videoFile.asset->url,
    videoUrl,
    posterImage { ..., "alt": alt },
    caption
  },
  solution,
  solutionSteps[] { _key, label, body },
  outcome,
  outcomeStats[] { _key, label, value },
  coverImage { ..., "alt": alt, "lqip": asset->metadata.lqip },
  galleryImages[] { ..., "alt": alt, caption },
  stack,
  role,
  liveUrl,
  githubUrl,
  seo {
    metaTitle,
    metaDescription,
    ogImage { ..., "alt": alt },
    noIndex
  }
`;

const PROJECT_LIST_FIELDS = `
  _id,
  title,
  "slug": slug.current,
  tagline,
  "category": category->title,
  year,
  order,
  stack,
  coverImage { ..., "alt": alt, "lqip": asset->metadata.lqip }
`;

export const getAllProjects = cache(async (): Promise<SanityProject[]> => {
  return sanityClient.fetch(
    `*[_type == "project"] | order(coalesce(order, 9999) asc, year desc) { ${PROJECT_LIST_FIELDS} }`,
    {},
    { next: { revalidate: 30 } }
  );
});

export const getProjectBySlug = cache(
  async (slug: string): Promise<SanityProject | null> => {
    return sanityClient.fetch(
      `*[_type == "project" && slug.current == $slug][0] { ${PROJECT_FIELDS} }`,
      { slug },
      { next: { revalidate: 30 } }
    );
  }
);

export const getAllProjectSlugs = cache(async (): Promise<string[]> => {
  const results: { slug: string }[] = await sanityClient.fetch(
    `*[_type == "project"] { "slug": slug.current }`,
    {},
    { next: { revalidate: 30 } }
  );
  return results.map((r) => r.slug);
});

export const getAllCategories = cache(async (): Promise<string[]> => {
  const results: { title: string }[] = await sanityClient.fetch(
    `*[_type == "category"] | order(order asc, title asc) { title }`,
    {},
    { next: { revalidate: 30 } }
  );
  return results.map((r) => r.title);
});

export const getHomePage = cache(async (): Promise<HomePage | null> => {
  return sanityClient.fetch(
    `*[_type == "homePage" && _id == "homePage"][0] {
      ...,
      featuredProjects[]-> | order(coalesce(order, 9999) asc, year desc) { ${PROJECT_LIST_FIELDS} },
      seo { metaTitle, metaDescription, ogImage { ..., "alt": alt }, noIndex }
    }`,
    {},
    { next: { revalidate: 30 } }
  );
});

export const getSiteSettings = cache(async (): Promise<SiteSettings | null> => {
  return sanityClient.fetch(
    `*[_type == "siteSettings" && _id == "siteSettings"][0] {
      logoText,
      navLinks,
      "cvFileUrl": cvFile.asset->url,
      cvLabel,
      footerBrandName,
      footerTagline,
      footerSocialLinks
    }`,
    {},
    { next: { revalidate: 30 } }
  );
});

export const getProjectListPage = cache(
  async (): Promise<ProjectListPage | null> => {
    return sanityClient.fetch(
      `*[_type == "projectListPage" && _id == "projectListPage"][0]`,
      {},
      { next: { revalidate: 30 } }
    );
  }
);

export const getContactPage = cache(async (): Promise<ContactPage | null> => {
  return sanityClient.fetch(
    `*[_type == "contactPage" && _id == "contactPage"][0]`,
    {},
    { next: { revalidate: 30 } }
  );
});

export const getNotFoundPage = cache(async (): Promise<NotFoundPage | null> => {
  return sanityClient.fetch(
    `*[_type == "notFoundPage" && _id == "notFoundPage"][0]`,
    {},
    { next: { revalidate: 30 } }
  );
});
