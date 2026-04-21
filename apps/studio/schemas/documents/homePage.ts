import { defineField, defineType } from "sanity";


export const homePage = defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero" },
    { name: "featured", title: "Featured Work" },
    { name: "about", title: "About Section" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    // ── 1. Hero ──────────────────────────────────────────────────────────────
    defineField({
      name: "heroName",
      title: "Display Name",
      type: "string",
      description: "Giant italic name on the hero, e.g. 'Shehab'.",
      group: "hero",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroTagline",
      title: "Tagline",
      type: "text",
      rows: 2,
      group: "hero",
    }),
    defineField({
      name: "heroSubtext",
      title: "Sub-text",
      type: "text",
      rows: 3,
      description: "Secondary copy below the tagline.",
      group: "hero",
    }),
    defineField({
      name: "heroCtaLinks",
      title: "Hero CTA Links",
      type: "array",
      of: [{ type: "link" }],
      description: "Buttons / links rendered in the hero section.",
      group: "hero",
    }),

    // ── 2. Featured Work ─────────────────────────────────────────────────────
    defineField({
      name: "featuredProjects",
      title: "Featured Projects",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "project" }],
          options: {
            // Disallow picking the same project twice
            disableNew: false,
            filter: "defined(slug)",
          },
        },
      ],
      description:
        "Drag to reorder. Selected projects appear in the homepage 'Featured Work' section. No limit enforced — but 3–6 works best visually.",
      group: "featured",
      validation: (Rule) => Rule.unique(),
    }),

    // ── 3. About — LEFT column ("About the Craft") ────────────────────────────
    //    Section label is fixed ("About the Craft") — editable if needed later.
    defineField({
      name: "aboutCraftLabel",
      title: "Left Column — Section Label",
      type: "string",
      initialValue: "About the Craft",
      group: "about",
    }),
    defineField({
      name: "aboutParagraph1",
      title: "Left Column — Paragraph 1",
      type: "text",
      rows: 5,
      description: "First body paragraph in the left column.",
      group: "about",
    }),
    defineField({
      name: "aboutParagraph2",
      title: "Left Column — Paragraph 2",
      type: "text",
      rows: 5,
      description: "Second body paragraph in the left column.",
      group: "about",
    }),

    // Note: CV button uses the file and label from Site Settings → Header.
    // No separate URL or label needed here.

    // ── 3b. About — RIGHT column ("The Philosophy") ───────────────────────────
    defineField({
      name: "aboutPhilosophyLabel",
      title: "Right Column — Section Label",
      type: "string",
      initialValue: "The Philosophy",
      group: "about",
    }),
    defineField({
      name: "aboutQuote",
      title: "Right Column — Pull Quote",
      type: "text",
      rows: 4,
      description:
        "Large italic quote rendered in the top half of the right column. Do not include surrounding quotation marks — they are added by the UI.",
      group: "about",
    }),
    defineField({
      name: "aboutStatCards",
      title: "Right Column — Stat Cards",
      type: "array",
      of: [{ type: "statCard" }],
      description:
        "Displayed in a 2-column grid below the quote. Best with exactly 2 cards.",
      group: "about",
      validation: (Rule) => Rule.max(4),
    }),


    // ── 4. SEO ───────────────────────────────────────────────────────────────
    defineField({
      name: "seo",
      title: "SEO & Social",
      type: "seo",
      group: "seo",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Home Page" }),
  },
});
