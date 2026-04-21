"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ProjectRow from "@/components/ui/ProjectRow";
import type { SanityProject } from "@portfolio/types";
import { fadeUpOnView } from "@/lib/animations";

interface FeaturedWorkProps {
  projects: SanityProject[];
}

export default function FeaturedWork({ projects }: FeaturedWorkProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      ref={ref}
      className="mb-40"
      {...fadeUpOnView}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
    >
      <div className="flex justify-between items-end mb-12 border-b border-brand-border pb-6">
        <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted">
          Featured Work / 01—{String(projects.length).padStart(2, "0")}
        </h2>
        <Link
          href="/projects"
          className="text-sm font-newsreader italic hover:text-brand-accent transition-colors"
        >
          View all work →
        </Link>
      </div>

      <div className="divide-y divide-brand-border">
        {projects.map((project, i) => (
          <ProjectRow
            key={project._id}
            project={project}
            index={i}
            isLast={i === projects.length - 1}
          />
        ))}
      </div>
    </motion.section>
  );
}
