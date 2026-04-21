"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { MotionValue } from "framer-motion";
import type { SanityProject } from "@portfolio/types";
import ProjectCoverCard from "@/components/ui/ProjectCoverCard";

interface HoverThumbnailProps {
  project: SanityProject;
  isHovered: boolean;
  x: MotionValue<number>;
  y: MotionValue<number>;
}

const thumbVariants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1 },
};

export default function HoverThumbnail({
  project,
  isHovered,
  x,
  y,
}: HoverThumbnailProps) {
  return (
    <AnimatePresence>
      {isHovered && (
        <motion.div
          className="absolute hidden lg:block pointer-events-none z-50"
          style={{ x, y, top: 0, left: 0 }}
          variants={thumbVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          transition={{
            opacity: { duration: 0.22, ease: "easeOut" },
            scale: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <ProjectCoverCard
            project={project}
            isThumbnail
            imageWidth={600}
            className="w-[360px] h-[190px] pt-8 px-8 shadow-2xl"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
