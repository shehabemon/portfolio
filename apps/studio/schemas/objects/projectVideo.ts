import { defineField, defineType } from "sanity";

export const projectVideo = defineType({
  name: "projectVideo",
  title: "Project Video",
  type: "object",
  fields: [
    defineField({
      name: "sectionTitle",
      title: "Section Title",
      type: "string",
      initialValue: "Motion & Logic",
      description: "Heading above the video player.",
    }),
    defineField({
      name: "sectionSubtitle",
      title: "Section Subtitle / Badge",
      type: "string",
      initialValue: "TECHNICAL DEMO",
      description: "Small badge rendered to the right of the section title.",
    }),
    defineField({
      name: "videoFile",
      title: "Video File (Sanity-hosted)",
      type: "file",
      options: { accept: "video/mp4,video/webm,video/ogg" },
      description: "Upload an MP4/WebM — preferred over embed URL when both are set.",
    }),
    defineField({
      name: "videoUrl",
      title: "Embed URL (YouTube / Vimeo)",
      type: "url",
      description: "Use the standard share URL, e.g. https://youtu.be/xxx or https://vimeo.com/xxx",
    }),
    defineField({
      name: "posterImage",
      title: "Poster / Thumbnail",
      type: "image",
      options: { hotspot: true },
      description: "Shown before the video plays. 16:9 ratio recommended.",
      fields: [
        defineField({ name: "alt", title: "Alt text", type: "string" }),
      ],
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "text",
      rows: 3,
      description: "Short explanatory text shown below the video player.",
    }),
  ],
  preview: {
    select: { title: "sectionTitle", subtitle: "videoUrl", media: "posterImage" },
    prepare({ title, subtitle, media }) {
      return {
        title: title ?? "Project Video",
        subtitle: subtitle ?? "File upload",
        media,
      };
    },
  },
});
