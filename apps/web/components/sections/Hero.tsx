"use client";

import { motion } from "framer-motion";
import type { HomePage } from "@portfolio/types";
import { fadeUp } from "@/lib/animations";

interface HeroProps {
  data: Pick<HomePage, "heroName" | "heroTagline" | "heroSubtext"> | null;
}

export default function Hero({ data }: HeroProps) {
  return (
    <motion.section className="pt-16 md:pt-24 lg:pt-32 mb-40" {...fadeUp}>
      {data?.heroName && (
        <h1 className="hero-name serif-italic font-extralight -ml-2 mb-16">
          {data.heroName}
        </h1>
      )}

      <div className="grid md:grid-cols-12 gap-12 items-start">
        {data?.heroTagline && (
          <div className="md:col-span-7">
            <p className="text-5xl md:text-6xl font-newsreader leading-[1.1] tracking-tight text-brand-text">
              {data.heroTagline}
            </p>
          </div>
        )}

        {data?.heroSubtext && (
          <div className="md:col-span-5 flex flex-col items-start md:items-end pt-0 md:pt-4">
            <div className="w-full h-[1px] bg-brand-border mb-8" />
            <p className="text-[13px] text-brand-muted max-w-sm text-left md:text-right leading-relaxed font-inter">
              {data.heroSubtext}
            </p>
          </div>
        )}
      </div>
    </motion.section>
  );
}
