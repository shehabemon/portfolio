import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shehab Emon",
    short_name: "Shehab",
    description: "Design-led frontend engineer crafting thoughtful digital experiences.",
    start_url: "/",
    display: "standalone",
    background_color: "#f9f9f8",
    theme_color: "#2d3433",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
