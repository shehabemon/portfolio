import { defineField, defineType } from "sanity";

/** Reusable nav/CTA link — label + href (internal path or external URL). */
export const link = defineType({
  name: "link",
  title: "Link",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "href",
      title: "URL / Path",
      type: "string",
      description: 'Internal: "/projects" — External: "https://github.com/…"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "external",
      title: "Opens in new tab",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "href" },
  },
});
