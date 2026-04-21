"use client";

import { useState, useMemo, useRef } from "react";
import type { Variants } from "framer-motion";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Link from "next/link";
import type { SanityProject } from "@portfolio/types";
import HoverThumbnail from "@/components/ui/HoverThumbnail";
import { useHoverThumbnail } from "@/hooks/useHoverThumbnail";

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
};

interface ProjectListRowProps {
  project: SanityProject;
  index: number;
}

function ProjectListRow({ project, index }: ProjectListRowProps) {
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
    <div className="relative">
      <HoverThumbnail
        project={project}
        isHovered={isHovered && hasMoved}
        x={springX}
        y={springY}
      />
      <Link
        href={`/projects/${project.slug}`}
        className="grid grid-cols-12 px-2 py-12 group transition-colors duration-300 items-baseline hover:bg-[#f5f5f2]"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
      >
        <div className="col-span-1 text-[11px] text-brand-muted/40 font-medium">
          {String(index + 1).padStart(2, "0")}
        </div>

        <div className="col-span-5">
          <span className="font-newsreader text-[40px] italic leading-none group-hover:translate-x-2 transition-transform duration-300 inline-block">
            {project.title}
          </span>
        </div>

        <div className="hidden md:block col-span-4">
          <span className="text-[10px] uppercase tracking-[0.15em] text-brand-muted font-medium">
            {project.stack?.slice(0, 3).join(", ") ?? "—"}
          </span>
        </div>

        <div className="col-span-6 md:col-span-2 text-right">
          <span className="text-[10px] text-brand-muted font-medium">
            {project.year}
          </span>
        </div>
      </Link>
    </div>
  );
}

interface ProjectListProps {
  projects: SanityProject[];
  categories?: string[];
}

export default function ProjectList({
  projects,
  categories = [],
}: ProjectListProps) {
  const uniqueCategories = useMemo(() => {
    if (categories.length > 0) return categories;
    const cats = new Set<string>();
    projects.forEach((p) => {
      if (p.category) cats.add(p.category);
    });
    return Array.from(cats).sort();
  }, [projects, categories]);

  const filters = ["All Works", ...uniqueCategories];

  const [activeFilter, setActiveFilter] = useState<string>("All Works");

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const filtered = useMemo(() => {
    if (activeFilter === "All Works") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter, projects]);

  return (
    <div ref={ref}>
      <motion.div
        className="flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-b border-brand-border py-5 mb-20"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="text-[10px] uppercase tracking-[0.2em] text-brand-muted font-medium">
          Filter By
        </div>

        {filters.map((f) => {
          const isActive = activeFilter === f;
          return (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`cursor-pointer transition-colors text-[10px] uppercase tracking-[0.2em] font-medium ${
                isActive
                  ? "text-brand-text border-b border-brand-text pb-px"
                  : "text-brand-muted hover:text-brand-text"
              }`}
            >
              {f}
            </button>
          );
        })}
      </motion.div>

      <section className="w-full">
        <motion.div
          className="grid grid-cols-12 px-2 pb-12 text-[10px] uppercase tracking-[0.25em] text-brand-muted/60 font-medium"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.35, ease: "easeOut", delay: 0.1 }}
        >
          <div className="col-span-1">ID</div>
          <div className="col-span-5 md:col-span-5">Project Name</div>
          <div className="hidden md:block col-span-4">Tech Stack</div>
          <div className="col-span-6 md:col-span-2 text-right">Year</div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={listVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            className="flex flex-col"
          >
            {filtered.map((project, i) => (
              <motion.div key={project._id} variants={rowVariants}>
                <ProjectListRow project={project} index={i} />
              </motion.div>
            ))}

            {filtered.length === 0 && (
              <motion.div
                variants={rowVariants}
                className="px-2 py-20 text-[13px] text-brand-muted"
              >
                No projects in this category.
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
