"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { SiteSettings } from "@portfolio/types";
import Container from "@/components/ui/Container";
import { fadeUpOnView } from "@/lib/animations";

interface ContactFooterProps {
  data: SiteSettings | null;
}

const CURRENT_YEAR = new Date().getFullYear();

export default function Contact({ data }: ContactFooterProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const socialLinks = data?.footerSocialLinks ?? [];

  return (
    <motion.footer
      ref={ref}
      className="border-t border-brand-border py-12"
      {...fadeUpOnView}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
    >
      <Container className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-1">
          {data?.footerBrandName && (
            <div className="text-2xl font-newsreader italic tracking-tighter mb-2">
              {data.footerBrandName}
            </div>
          )}
          {data?.footerTagline && (
            <p className="text-[11px] text-brand-muted font-medium mb-1">
              {data.footerTagline}
            </p>
          )}
          {data?.footerBrandName && (
            <p className="text-[10px] uppercase tracking-[0.2em] text-brand-muted font-medium">
              © {CURRENT_YEAR} Shehab. All rights reserved.
            </p>
          )}
        </div>

        {socialLinks.length > 0 && (
          <div className="flex gap-12 text-[11px] uppercase tracking-[0.2em] font-semibold">
            {socialLinks.map(({ platform, label, href }) => (
              <a
                key={href}
                href={href}
                className="hover:text-brand-accent transition-colors"
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {label ?? platform}
              </a>
            ))}
          </div>
        )}
      </Container>
    </motion.footer>
  );
}
