import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  groups: [
    { name: "header", title: "Header", default: true },
    { name: "footer", title: "Footer" },
  ],
  fields: [
    // ── HEADER ────────────────────────────────────────────────────────────────
    defineField({
      name: "logoText",
      title: "Logo Text",
      type: "string",
      description: 'Displayed in the top-left of the header. e.g. "</>" or your initials.',
      group: "header",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "navLinks",
      title: "Navigation Links",
      type: "array",
      of: [{ type: "link" }],
      description:
        "Ordered page links shown in the header. Mark social/external links as 'External' — they appear in the mobile menu social row instead of the main nav.",
      group: "header",
    }),
    defineField({
      name: "cvFile",
      title: "CV / Résumé (PDF)",
      type: "file",
      options: { accept: ".pdf" },
      description: "Uploaded PDF linked from the 'Download CV' button in the header.",
      group: "header",
    }),
    defineField({
      name: "cvLabel",
      title: "CV Button Label",
      type: "string",
      initialValue: "Download CV",
      description: 'Label on the CV button. Defaults to "Download CV".',
      group: "header",
    }),

    // ── FOOTER ────────────────────────────────────────────────────────────────
    defineField({
      name: "footerBrandName",
      title: "Footer Brand Name",
      type: "string",
      description:
        'Name shown in the footer logo area. e.g. "Shehab". The copyright year is automatically generated — do not include it here.',
      group: "footer",
    }),
    defineField({
      name: "footerTagline",
      title: "Footer Tagline",
      type: "string",
      description: 'Optional short line below the brand name. e.g. "Design-led Product Engineer".',
      group: "footer",
    }),
    defineField({
      name: "footerSocialLinks",
      title: "Footer Social Links",
      type: "array",
      of: [{ type: "socialLink" }],
      description: "Social / external links shown in the footer. These are separate from the header nav links.",
      group: "footer",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site Settings" }),
  },
});
