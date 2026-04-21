"use client";

import Link from "next/link";
import type { SanityProject } from "@portfolio/types";

interface NextProjectBandProps {
  project: SanityProject;
}

export default function NextProjectBand({ project }: NextProjectBandProps) {
  return (
    <section className="bg-brand-dark text-white py-16 md:py-48 text-center px-5 sm:px-8 md:px-12 overflow-hidden">
      <span className="block text-[9px] tracking-[0.4em] font-bold text-white/60 mb-6 md:mb-12 uppercase">
        UP NEXT
      </span>
      <h2 className="text-[clamp(2.5rem,10vw,7.5rem)] font-newsreader italic tracking-tight mb-8 leading-none">
        {project.title}
      </h2>
      <Link
        href={`/projects/${project.slug}`}
        className="inline-block text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.4em] font-bold uppercase border-b border-white/30 pb-2 hover:border-white transition-colors"
      >
        VIEW CASE STUDY
      </Link>
    </section>
  );
}
