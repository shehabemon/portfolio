import { defineField, defineType } from "sanity";

/**
 * SEO object — reused on every page document and on project.
 * Max lengths enforce Google's display limits.
 */
export const seo = defineType({
  name: "seo",
  title: "SEO & Social",
  type: "object",
  fields: [
    defineField({
      name: "metaTitle",
      title: "Meta Title",
      type: "string",
      description: "60 chars max — leave blank to inherit the page/project title.",
      validation: (Rule) => Rule.max(60).warning("Over 60 chars will be truncated by Google."),
    }),
    defineField({
      name: "metaDescription",
      title: "Meta Description",
      type: "text",
      rows: 3,
      description: "155 chars max — shown in search results.",
      validation: (Rule) =>
        Rule.max(155).warning("Over 155 chars will be truncated by Google."),
    }),
    defineField({
      name: "ogImage",
      title: "Social Share Image (OG Image)",
      type: "image",
      description: "1200 × 630 px recommended. Used for Twitter/X, LinkedIn, etc.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "noIndex",
      title: "Hide from search engines (noindex)",
      type: "boolean",
      initialValue: false,
      description: "Enable only for draft or private pages.",
    }),
  ],
});
