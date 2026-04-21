import Image from "next/image";
import { urlFor } from "@/lib/sanity";
import type { SanityProject } from "@portfolio/types";

interface ProjectCoverCardProps {
  project: SanityProject;
  className?: string;
  imageWidth?: number;
  isThumbnail?: boolean;
}

export default function ProjectCoverCard({
  project,
  className = "",
  imageWidth = 1920,
  isThumbnail = false,
}: ProjectCoverCardProps) {
  const innerRadius = isThumbnail ? "rounded-t-lg" : "rounded-t-lg sm:rounded-t-2xl";
  const fallbackPadding = isThumbnail ? "p-5" : "p-4 lg:p-8";

  const dims = project.coverImage?.asset._ref?.match(/-(\d+)x(\d+)-/);
  const imgWidth = dims?.[1] ? parseInt(dims[1], 10) : imageWidth;
  const imgHeight = dims?.[2] ? parseInt(dims[2], 10) : Math.round(imageWidth * (9 / 16));

  return (
    <div className={`bg-brand-accent relative block overflow-hidden rounded-sm ${className}`}>
      {project.coverImage?.asset ? (
        <div className={`w-full ${innerRadius} shadow-2xl overflow-hidden`}>
          <Image
            src={urlFor(project.coverImage).width(imageWidth).auto("format").url()}
            alt={project.coverImage.alt ?? project.title}
            width={imgWidth}
            height={imgHeight}
            className="w-full h-auto block shrink-0"
            priority={!isThumbnail}
            sizes={isThumbnail ? `${imageWidth}px` : "(max-width: 1400px) 100vw, 1400px"}
            placeholder={project.coverImage?.lqip ? "blur" : "empty"}
            blurDataURL={project.coverImage?.lqip}
          />
        </div>
      ) : (
        <div className={`w-full h-full bg-gradient-to-br from-card-bg via-brand-border to-brand-text/10 flex ${isThumbnail ? "flex-col justify-end" : "items-end"} ${fallbackPadding} ${innerRadius} shadow-2xl relative`}>
          {isThumbnail ? (
            <>
              <span
                className="absolute top-2 right-4 font-newsreader italic leading-none select-none"
                style={{ fontSize: "6rem", color: "rgba(255,255,255,0.07)" }}
                aria-hidden
              >
                {project.title[0]}
              </span>
              <span className="text-brand-text/40 text-[9px] uppercase tracking-[0.3em] font-medium mb-2">
                {project.category}
              </span>
              <span className="text-brand-text font-newsreader italic text-[1.35rem] leading-tight z-10">
                {project.title}
              </span>
            </>
          ) : (
            <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-brand-muted/50">
              {project.title} — {project.category ?? "Product"}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
