import { defineField, defineType } from "sanity";

export const solutionStep = defineType({
  name: "solutionStep",
  title: "Solution Step",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Step Label",
      type: "string",
      description: 'e.g. "01 / Modular Grid"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "body",
      title: "Body Text",
      type: "text",
      rows: 3,
      description: "Short description of this solution step.",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "body" },
  },
});
