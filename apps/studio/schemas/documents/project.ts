import { defineField, defineType } from "sanity";


export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "overview", title: "Overview", default: true },
    { name: "casestudy", title: "Case Study" },
    { name: "media", title: "Media" },
    { name: "meta", title: "Meta" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    // ── Overview ─────────────────────────────────────────────────────────────
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      group: "overview",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      group: "overview",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      description: "One-liner shown in project list rows and preview cards.",
      group: "overview",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      description: "Longer summary used in meta descriptions when SEO fields are empty.",
      group: "overview",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "overview",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
      group: "overview",
      validation: (Rule) => Rule.required().min(2010).max(2030),
    }),

    // ── Case Study copy ───────────────────────────────────────────────────────
    defineField({
      name: "problem",
      title: "01. The Problem",
      type: "array",
      of: [{ type: "block" }],
      description: "Rich text description of the problem.",
      group: "casestudy",
    }),
    defineField({
      name: "approachIntro",
      title: "02. Approach — Intro",
      type: "array",
      of: [{ type: "block" }],
      description: "Optional introductory text shown above the phase cards.",
      group: "casestudy",
    }),
    defineField({
      name: "approach",
      title: "02. Approach (Phases)",
      type: "array",
      of: [{ type: "approachPhase" }],
      description:
        "Add as many phases as needed. Drag to reorder. Displayed as cards in the case study.",
      group: "casestudy",
    }),
    defineField({
      name: "projectVideo",
      title: "02b. Video Section",
      type: "projectVideo",
      description:
        'The "Motion & Logic / Technical Demo" block between Approach and Solution.',
      group: "casestudy",
    }),
    defineField({
      name: "solution",
      title: "03. Solution",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "code",
          options: {
            withFilename: true,
          }
        }
      ],
      description: "Rich text description of the solution. You can embed code blocks here.",
      group: "casestudy",
    }),
    defineField({
      name: "solutionSteps",
      title: "03b. Solution — Numbered Steps",
      type: "array",
      of: [{ type: "solutionStep" }],
      description:
        'Numbered steps displayed below the solution text (e.g. "01 / Modular Grid"). Drag to reorder.',
      group: "casestudy",
    }),
    defineField({
      name: "outcome",
      title: "04. Outcome / Results",
      type: "array",
      of: [{ type: "block" }],
      description: "Rich text description of the outcome and results.",
      group: "casestudy",
    }),
    defineField({
      name: "outcomeStats",
      title: "04b. Outcome — Stat Boxes",
      type: "array",
      of: [{ type: "statCard" }],
      description:
        'Metric boxes displayed in a grid below the outcome text (e.g. "142%" / "Retention Increase").',
      group: "casestudy",
    }),

    // ── Media ─────────────────────────────────────────────────────────────────
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      description:
        "Hero image for the case study page (16:9 recommended). Also used as hover thumbnail in project lists.",
      group: "media",
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Required for accessibility and SEO.",
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: "galleryImages",
      title: "Gallery Images",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Alt text", type: "string" }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
          ],
        },
      ],
      description: "Additional screenshots or mockups shown in the case study.",
      group: "media",
    }),

    // ── Meta ──────────────────────────────────────────────────────────────────
    defineField({
      name: "stack",
      title: "Tech Stack",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      description: "e.g. Next.js, TypeScript, Sanity, Vercel.",
      group: "meta",
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      initialValue: "Lead Frontend Engineer",
      description: "Your role on this project.",
      group: "meta",
    }),
    defineField({
      name: "liveUrl",
      title: "Live URL",
      type: "url",
      group: "meta",
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub URL",
      type: "url",
      group: "meta",
    }),
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      description:
        "Lower = first. Used for manual ordering within the same year. Leave blank to sort by year only.",
      group: "meta",
    }),

    // ── SEO ───────────────────────────────────────────────────────────────────
    defineField({
      name: "seo",
      title: "SEO & Social",
      type: "seo",
      group: "seo",
    }),
  ],

  // ── Studio preview ─────────────────────────────────────────────────────────
  preview: {
    select: {
      title: "title",
      subtitle: "tagline",
      media: "coverImage",
      year: "year",
      category: "category",
    },
    prepare({ title, subtitle, media, year, category }) {
      return {
        title,
        subtitle: `${year ?? "—"} · ${category ?? "—"} · ${subtitle ?? ""}`,
        media,
      };
    },
  },

  // ── Default orderings ───────────────────────────────────────────────────────
  orderings: [
    {
      title: "Year, Newest First",
      name: "yearDesc",
      by: [
        { field: "year", direction: "desc" },
        { field: "order", direction: "asc" },
      ],
    },
    {
      title: "Title A–Z",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
});
