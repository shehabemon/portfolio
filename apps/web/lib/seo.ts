import type { Metadata } from "next";
import type { SEO } from "@portfolio/types";
import { urlFor } from "./sanity";


export function buildMetadata(seo?: SEO | null): Metadata {
  if (!seo) return {};

  const { metaTitle, metaDescription, ogImage, noIndex } = seo;

  const built: Metadata = {
    ...(metaTitle && { title: metaTitle }),
    ...(metaDescription && { description: metaDescription }),
    ...(noIndex && { robots: { index: false, follow: false } }),
    openGraph: {
      type: "website",
      ...(metaTitle && { title: metaTitle }),
      ...(metaDescription && { description: metaDescription }),
      ...(ogImage?.asset && {
        images: [
          {
            url: urlFor(ogImage).width(1200).height(630).url(),
            width: 1200,
            height: 630,
            ...(ogImage.alt && { alt: ogImage.alt }),
          },
        ],
      }),
    },
  };

  return built;
}
