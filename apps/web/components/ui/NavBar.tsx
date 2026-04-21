"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import type { SiteSettings } from "@portfolio/types";
import Container from "@/components/ui/Container";

interface NavBarProps {
  data: SiteSettings | null;
}

const overlayVariants = {
  closed: { opacity: 0 },
  open: { opacity: 1 },
};

const panelVariants = {
  closed: { y: "-100%", opacity: 0 },
  open: { y: "0%", opacity: 1 },
};

const linkVariants = {
  closed: { opacity: 0, y: 24 },
  open: { opacity: 1, y: 0 },
};

const ctaVariants = {
  closed: { opacity: 0, y: 16 },
  open: { opacity: 1, y: 0 },
};

function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <div className="w-6 h-[18px] relative flex flex-col justify-between">
      <motion.span
        className="block h-[1.5px] w-full bg-brand-text origin-left"
        animate={isOpen ? { rotate: 45, y: 0, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.span
        className="block h-[1.5px] bg-brand-text origin-left"
        animate={isOpen ? { opacity: 0, width: 0 } : { opacity: 1, width: "75%" }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="block h-[1.5px] w-full bg-brand-text origin-left"
        animate={isOpen ? { rotate: -45, y: 0, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

function isActive(href: string, pathname: string): boolean {
  const path = href.split("#")[0];
  return path.length > 1 ? pathname.startsWith(path) : pathname === path;
}

export default function NavBar({ data }: NavBarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const pageLinks = data?.navLinks?.filter((l) => !l.external) ?? [];
  const socialLinks = data?.navLinks?.filter((l) => l.external) ?? [];
  const cvLabel = data?.cvLabel ?? "Download CV";
  const cvUrl = data?.cvFileUrl ?? null;

  useEffect(() => { setMenuOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <Container as="header" className="relative z-50 py-6 md:py-8 flex justify-between items-center">
        <div className="text-2xl md:text-3xl font-newsreader italic tracking-tighter">
          <Link href="/" onClick={() => setMenuOpen(false)}>
            {data?.logoText}
          </Link>
        </div>

        {pageLinks.length > 0 && (
          <nav className="hidden md:flex items-center gap-12 font-newsreader italic text-lg">
            {pageLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={
                  isActive(href, pathname)
                    ? "text-brand-accent transition-colors"
                    : "text-brand-text/50 hover:text-brand-text transition-colors"
                }
              >
                {label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-4">
          {cvUrl && (
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-block bg-brand-accent text-white px-8 py-3 text-[11px] uppercase tracking-[0.2em] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap rounded"
            >
              {cvLabel}
            </a>
          )}

          <button
            className="md:hidden p-1 flex items-center justify-center"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <HamburgerIcon isOpen={menuOpen} />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="overlay-backdrop"
              className="fixed inset-0 z-40 bg-brand-bg/60 backdrop-blur-sm md:hidden"
              variants={overlayVariants}
              initial="closed"
              animate="open"
              exit="closed"
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              key="overlay-panel"
              className="fixed inset-x-0 top-0 z-40 md:hidden bg-brand-bg border-b border-brand-border"
              variants={panelVariants}
              initial="closed"
              animate="open"
              exit="closed"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="min-h-[100svh] flex flex-col px-5 sm:px-8 pt-24 pb-12">
                <nav className="flex flex-col gap-2 flex-grow">
                  {pageLinks.map(({ label, href }, i) => (
                    <motion.div
                      key={href}
                      variants={linkVariants}
                      initial="closed"
                      animate="open"
                      exit="closed"
                      transition={{
                        delay: 0.15 + i * 0.07,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
                      }}
                    >
                      <Link
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        className={`
                          block py-5 border-b border-brand-border
                          text-[2.5rem] sm:text-[3.5rem] font-newsreader italic tracking-tight leading-none
                          transition-colors duration-200
                          ${isActive(href, pathname) ? "text-brand-accent" : "text-brand-text hover:text-brand-accent"}
                        `}
                      >
                        {label}
                        {isActive(href, pathname) && (
                          <span className="ml-3 text-[1rem] not-italic align-middle">←</span>
                        )}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <motion.div
                  variants={ctaVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  transition={{ delay: 0.38, duration: 0.4, ease: "easeOut" }}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-10"
                >
                  {cvUrl && (
                    <a
                      href={cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="bg-brand-accent text-white px-8 py-4 text-[11px] uppercase tracking-[0.2em] font-semibold hover:opacity-90 transition-opacity"
                    >
                      {cvLabel}
                    </a>
                  )}

                  {socialLinks.length > 0 && (
                    <div className="flex gap-6 text-[10px] uppercase tracking-widest font-semibold text-brand-muted">
                      {socialLinks.map(({ label, href }) => (
                        <a
                          key={href}
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="hover:text-brand-text transition-colors"
                          onClick={() => setMenuOpen(false)}
                        >
                          {label}
                        </a>
                      ))}
                    </div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
