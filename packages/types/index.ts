
export interface SanityImageAsset {
  _ref: string;
  _type: "reference";
}

export interface SanityImage {
  _type: "image";
  asset: SanityImageAsset;
  alt?: string;
  lqip?: string;
  hotspot?: { x: number; y: number; height: number; width: number };
}

export interface SanityFile {
  _type: "file";
  asset: { _ref: string; _type: "reference" };
}

export interface SanityBlock {
  _type: "block";
  _key: string;
  style?: string;
  children: Array<{ _type: "span"; _key: string; text: string; marks?: string[] }>;
  markDefs?: Array<{ _key: string; _type: string; [key: string]: unknown }>;
}

export interface CodeBlock {
  _type: "code";
  _key: string;
  code: string;
  language?: string;
  filename?: string;
}

export interface SolutionStep {
  _key: string;
  label: string;
  body: string;
}


export interface Link {
  _key?: string;
  label: string;
  href: string;
  external?: boolean;
}

export interface SocialLink {
  _key?: string;
  platform: string;
  label?: string;
  href: string;
}

export interface SEO {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: SanityImage;
  noIndex?: boolean;
}

export interface ApproachPhase {
  _key: string;
  phase: string;
  content: SanityBlock[];
}

export interface ProjectVideo {
  sectionTitle?: string;
  sectionSubtitle?: string;
  videoFileUrl?: string;
  videoUrl?: string;
  posterImage?: SanityImage;
  caption?: string;
}

export interface GalleryImage extends SanityImage {
  _key: string;
  caption?: string;
}


export interface SanityProject {
  _id: string;
  _type: "project";
  title: string;
  slug: string;
  tagline: string;
  description?: string;
  category: string;
  year: number;
  order?: number;
  problem?: SanityBlock[];
  approachIntro?: SanityBlock[];
  approach?: ApproachPhase[];
  projectVideo?: ProjectVideo;
  solution?: Array<SanityBlock | CodeBlock>;
  solutionSteps?: SolutionStep[];
  outcome?: SanityBlock[];
  outcomeStats?: StatCard[];
  coverImage?: SanityImage;
  galleryImages?: GalleryImage[];
  stack: string[];
  role?: string;
  liveUrl?: string;
  githubUrl?: string;
  seo?: SEO;
}

export interface SiteSettings {
  _id: "siteSettings";
  _type: "siteSettings";
  logoText: string;
  navLinks?: Link[];
  cvFileUrl?: string;
  cvLabel?: string;
  footerBrandName?: string;
  footerTagline?: string;
  footerSocialLinks?: SocialLink[];
}

export interface StatCard {
  _key: string;
  label: string;
  value: string;
}

export interface HomePage {
  _id: "homePage";
  _type: "homePage";
  heroName: string;
  heroTagline?: string;
  heroSubtext?: string;
  heroCtaLinks?: Link[];
  featuredProjects: SanityProject[];
  aboutCraftLabel?: string;
  aboutParagraph1?: string;
  aboutParagraph2?: string;
  aboutPhilosophyLabel?: string;
  aboutQuote?: string;
  aboutStatCards?: StatCard[];
  seo?: SEO;
}

export interface ProjectListPage {
  _id: "projectListPage";
  _type: "projectListPage";
  heading: string;
  subheading?: string;
  seo?: SEO;
}

export interface ContactPage {
  _id: "contactPage";
  _type: "contactPage";
  heading?: string;
  intro?: string;
  availabilityNote?: string;
  availabilityStatus?: "available" | "limited" | "unavailable";
  email?: string;
  location?: string;
  locationNote?: string;
  socialLinks?: SocialLink[];
  seo?: SEO;
}

export interface NotFoundPage {
  _id: "notFoundPage";
  _type: "notFoundPage";
  heading?: string;
  subtext?: string;
  cta?: Link;
  seo?: SEO;
}

export type AboutSectionData = Pick<
  HomePage,
  | "aboutCraftLabel"
  | "aboutParagraph1"
  | "aboutParagraph2"
  | "aboutPhilosophyLabel"
  | "aboutQuote"
  | "aboutStatCards"
>;
