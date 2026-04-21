import { defineField, defineType } from "sanity";

/** Singleton for the 404 page. */
export const notFoundPage = defineType({
  name: "notFoundPage",
  title: "404 Page",
  type: "document",
  groups: [
    { name: "content", title: "Content" },
    { name: "seo",     title: "SEO" },
  ],
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      initialValue: "404 — Page not found",
      group: "content",
    }),
    defineField({
      name: "subtext",
      title: "Sub-text",
      type: "string",
      description: "Short message below the heading.",
      group: "content",
    }),
    defineField({
      name: "cta",
      title: "CTA Link",
      type: "link",
      description: 'e.g. { label: "Back to home", href: "/" }',
      group: "content",
    }),
    defineField({
      name: "seo",
      title: "SEO & Social",
      type: "seo",
      group: "seo",
    }),
  ],
  preview: {
    prepare: () => ({ title: "404 Page" }),
  },
});
