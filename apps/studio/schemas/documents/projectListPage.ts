import { defineField, defineType } from "sanity";

export const projectListPage = defineType({
  name: "projectListPage",
  title: "Projects Page",
  type: "document",
  groups: [
    { name: "content", title: "Content" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "heading",
      title: "Page Heading",
      type: "string",
      initialValue: "Archive of Projects",
      group: "content",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subheading",
      title: "Sub-heading / Description",
      type: "text",
      rows: 3,
      group: "content",
      description: "Short paragraph below the heading.",
    }),
    defineField({
      name: "seo",
      title: "SEO & Social",
      type: "seo",
      group: "seo",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Projects Page" }),
  },
});
