import { defineField, defineType } from "sanity";

export const approachPhase = defineType({
  name: "approachPhase",
  title: "Approach Phase",
  type: "object",
  fields: [
    defineField({
      name: "phase",
      title: "Phase Label",
      type: "string",
      description: 'e.g. "PHASE A", "DISCOVERY", "IMPLEMENTATION"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "array",
      of: [{ type: "block" }],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: "phase", subtitle: "content.0.children.0.text" },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle: subtitle?.slice(0, 80) + (subtitle?.length > 80 ? "…" : ""),
      };
    },
  },
});
