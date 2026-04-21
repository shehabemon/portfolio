"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { AboutSectionData } from "@portfolio/types";
import StatCardItem from "@/components/ui/StatCard";
import { fadeUpOnView } from "@/lib/animations";

interface AboutProps {
  data: AboutSectionData | null;
  cvUrl?: string | null;
  cvLabel?: string | null;
}

export default function About({ data, cvUrl, cvLabel }: AboutProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      ref={ref}
      className="grid md:grid-cols-2 gap-24 mb-48 pt-12"
      {...fadeUpOnView}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
    >
      <div className="space-y-12">
        <div>
          {data?.aboutCraftLabel && (
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted mb-8">
              {data.aboutCraftLabel}
            </h2>
          )}
          <div className="space-y-6 text-[17px] leading-relaxed text-brand-text/90">
            {data?.aboutParagraph1 && <p>{data.aboutParagraph1}</p>}
            {data?.aboutParagraph2 && <p>{data.aboutParagraph2}</p>}
          </div>
        </div>

        {cvUrl && (
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-brand-accent text-white px-8 py-3 text-[11px] uppercase tracking-[0.2em] font-semibold hover:opacity-90 transition-opacity rounded"
          >
            {cvLabel ?? "Download CV"}
          </a>
        )}
      </div>

      <div className="space-y-12">
        <div>
          {data?.aboutPhilosophyLabel && (
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted mb-8">
              {data.aboutPhilosophyLabel}
            </h2>
          )}

          {data?.aboutQuote && (
            <p className="text-3xl font-newsreader italic leading-snug text-brand-text/70 mb-12">
              &ldquo;{data.aboutQuote}&rdquo;
            </p>
          )}

          {data?.aboutStatCards && data.aboutStatCards.length > 0 && (
            <div className="grid grid-cols-2 gap-4">
              {data.aboutStatCards.map((card) => (
                <StatCardItem
                  key={card._key}
                  label={card.label}
                  value={card.value}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
