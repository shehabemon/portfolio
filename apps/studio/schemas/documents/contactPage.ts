import { defineField, defineType } from "sanity";

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact Page",
  type: "document",
  groups: [
    { name: "content", title: "Content" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    // ── Intro ────────────────────────────────────────────────────────────────
    defineField({
      name: "heading",
      title: "Page Heading",
      type: "string",
      description: 'e.g. "Let\'s connect"',
      group: "content",
    }),
    defineField({
      name: "intro",
      title: "Intro Text",
      type: "text",
      rows: 4,
      description: "Opening paragraph on the contact page.",
      group: "content",
    }),

    // ── Availability ─────────────────────────────────────────────────────────
    defineField({
      name: "availabilityNote",
      title: "Availability Note",
      type: "string",
      description: 'e.g. "Accepting projects for Q3 2025"',
      group: "content",
    }),
    defineField({
      name: "availabilityStatus",
      title: "Availability Status",
      type: "string",
      options: {
        list: [
          { title: "✅ Available", value: "available" },
          { title: "⏳ Limited Availability", value: "limited" },
          { title: "🔴 Not Available", value: "unavailable" },
        ],
        layout: "radio",
      },
      initialValue: "available",
      group: "content",
    }),

    // ── Contact details ───────────────────────────────────────────────────────
    defineField({
      name: "email",
      title: "Contact Email",
      type: "string",
      validation: (Rule) =>
        Rule.regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { name: "email" }).error(
          "Must be a valid email address."
        ),
      group: "content",
    }),

    // ── Location ─────────────────────────────────────────────────────────────
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: 'e.g. "Based in London, UK"',
      group: "content",
    }),
    defineField({
      name: "locationNote",
      title: "Location Note",
      type: "string",
      description: 'e.g. "Open to remote work worldwide"',
      group: "content",
    }),

    // ── Social links ──────────────────────────────────────────────────────────
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      of: [{ type: "socialLink" }],
      group: "content",
    }),

    // ── SEO ──────────────────────────────────────────────────────────────────
    defineField({
      name: "seo",
      title: "SEO & Social",
      type: "seo",
      group: "seo",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Contact Page" }),
  },
});
