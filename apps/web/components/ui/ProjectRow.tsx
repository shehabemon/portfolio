"use client";

import Link from "next/link";
import type { SanityProject } from "@portfolio/types";
import HoverThumbnail from "@/components/ui/HoverThumbnail";
import { useHoverThumbnail } from "@/hooks/useHoverThumbnail";

interface ProjectRowProps {
  project: SanityProject;
  index: number;
  isLast?: boolean;
  compact?: boolean;
}

export default function ProjectRow({
  project,
  index,
  isLast = false,
  compact = false,
}: ProjectRowProps) {
  const displayNumber = String(index + 1).padStart(2, "00");
  const rowPadding = compact ? "py-8" : "py-20";
  const {
    isHovered,
    hasMoved,
    springX,
    springY,
    handleMouseMove,
    handleMouseEnter,
    handleMouseLeave,
  } = useHoverThumbnail();

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block group cursor-pointer relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <HoverThumbnail
        project={project}
        isHovered={isHovered && hasMoved}
        x={springX}
        y={springY}
      />

      <div
        className={`grid md:grid-cols-12 ${rowPadding} items-center${
          isLast ? " border-b border-brand-border" : ""
        }`}
      >
        <div className="hidden md:block md:col-span-1 text-[11px] font-medium text-brand-muted opacity-60">
          {displayNumber}
        </div>

        <div className="md:col-span-4 mb-3 md:mb-0">
          <h3
            className={`${
              compact ? "text-4xl md:text-5xl" : "text-5xl md:text-6xl"
            } font-newsreader italic tracking-tight group-hover:translate-x-2 transition-transform duration-300`}
          >
            {project.title}
          </h3>
          <p className="md:hidden mt-2 text-[13px] leading-relaxed text-brand-muted">
            {project.tagline}
          </p>
        </div>

        <div className="hidden md:block md:col-span-4 pr-12">
          <p className="text-[15px] leading-relaxed text-brand-text/80">
            {project.tagline}
          </p>
        </div>

        <div className="md:col-span-3 flex flex-wrap items-center justify-start md:justify-end gap-2 mt-3 md:mt-0">
          {project.stack?.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="text-[9px] uppercase tracking-wider px-3 py-1.5 bg-tag-bg border border-brand-border/50"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
