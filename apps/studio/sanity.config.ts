import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { codeInput } from "@sanity/code-input";
import {
  // Objects
  seo,
  link,
  socialLink,
  approachPhase,
  projectVideo,
  statCard,
  solutionStep,
  // Documents
  siteSettings,
  homePage,
  projectListPage,
  contactPage,
  notFoundPage,
  project,
  category,
} from "./schemas";

// ─────────────────────────────────────────────────────────────────────────────
// Singletons — documents that should always exist as exactly ONE instance.
// Excluded from "New Document" button; accessed only through sidebar.
// ─────────────────────────────────────────────────────────────────────────────
const SINGLETONS = [
  "siteSettings",
  "homePage",
  "projectListPage",
  "contactPage",
  "notFoundPage",
] as const;

type SingletonType = (typeof SINGLETONS)[number];

export default defineConfig({
  name: "portfolio",
  title: "Portfolio Studio",

  // ─── Replace with your Sanity project ID ─────────────────────────────────
  // Go to https://sanity.io/manage → your project → copy Project ID
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "REPLACE_ME",
  dataset:   process.env.SANITY_STUDIO_DATASET   ?? "production",
  // ─────────────────────────────────────────────────────────────────────────

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // ── Pages ────────────────────────────────────────────────────────
            S.listItem()
              .title("Pages")
              .child(
                S.list()
                  .title("Pages")
                  .items([
                    S.listItem()
                      .title("Home Page")
                      .child(
                        S.document()
                          .schemaType("homePage")
                          .documentId("homePage")
                      ),
                    S.listItem()
                      .title("Projects Page")
                      .child(
                        S.document()
                          .schemaType("projectListPage")
                          .documentId("projectListPage")
                      ),
                    S.listItem()
                      .title("Contact Page")
                      .child(
                        S.document()
                          .schemaType("contactPage")
                          .documentId("contactPage")
                      ),
                    S.listItem()
                      .title("404 Page")
                      .child(
                        S.document()
                          .schemaType("notFoundPage")
                          .documentId("notFoundPage")
                      ),
                  ])
              ),

            S.divider(),

            // ── Projects ─────────────────────────────────────────────────────
            S.listItem()
              .title("Projects")
              .child(
                S.list()
                  .title("Projects")
                  .items([
                    S.documentTypeListItem("category").title("Categories"),
                    S.documentTypeListItem("project").title("Projects"),
                  ])
              ),

            S.divider(),

            // ── Global settings ───────────────────────────────────────────────
            S.listItem()
              .title("Site Settings")
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId("siteSettings")
              ),
          ]),
    }),

    // GROQ Vision — run queries directly in Studio for debugging
    visionTool(),
    // Code block input support for Portable Text
    codeInput(),
  ],

  schema: {
    types: [
      // Objects first — documents reference them
      seo,
      link,
      socialLink,
      approachPhase,
      projectVideo,
      statCard,
      solutionStep,
      // Documents
      siteSettings,
      homePage,
      projectListPage,
      contactPage,
      notFoundPage,
      project,
      category,
    ],
    // Prevent creating a second copy of any singleton via "New Document"
    templates: (templates) =>
      templates.filter(
        ({ schemaType }) => !SINGLETONS.includes(schemaType as SingletonType)
      ),
  },
});
