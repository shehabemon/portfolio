import { defineField, defineType } from "sanity";

/** A single social platform link (GitHub, LinkedIn, Twitter/X, Dribbble, etc.) */
export const socialLink = defineType({
  name: "socialLink",
  title: "Social Link",
  type: "object",
  fields: [
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      options: {
        list: [
          { title: "GitHub", value: "GitHub" },
          { title: "LinkedIn", value: "LinkedIn" },
          { title: "Email", value: "Email" },
          { title: "Twitter / X", value: "Twitter" },
          { title: "Dribbble", value: "Dribbble" },
          { title: "Behance", value: "Behance" },
          { title: "Instagram", value: "Instagram" },
          { title: "YouTube", value: "YouTube" },
          { title: "Medium", value: "Medium" },
          { title: "Other", value: "Other" },
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "label",
      title: "Display Label",
      type: "string",
      description: "Overrides the platform name if set (e.g. '@username').",
    }),
    defineField({
      name: "href",
      title: "URL (or mailto: / tel:)",
      type: "url",
      validation: (Rule) => Rule.uri({
        scheme: ['http', 'https', 'mailto', 'tel']
      }).required(),
    }),
  ],
  preview: {
    select: { title: "platform", subtitle: "href" },
  },
});
