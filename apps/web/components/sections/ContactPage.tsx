"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ContactPage } from "@portfolio/types";
import Container from "@/components/ui/Container";

interface ContactPageProps {
  data: ContactPage | null;
}

export default function ContactPageSection({ data }: ContactPageProps) {
  return (
    <motion.main
      className="flex-grow flex flex-col justify-center py-16 md:py-24 lg:py-32 min-h-[70vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          <div className="lg:col-span-5 flex flex-col justify-between gap-12 lg:gap-0">
            <div>
              <span className="font-inter uppercase tracking-[0.05em] text-[0.75rem] font-medium text-brand-muted mb-6 block">
                Inquiries
              </span>
              {data?.heading && (
                <h1 className="text-[3.5rem] leading-[1.1] font-newsreader italic text-brand-text mb-8 tracking-tight">
                  {data.heading}
                </h1>
              )}
              {data?.intro && (
                <p className="text-lg font-inter text-brand-muted leading-relaxed max-w-md">
                  {data.intro}
                </p>
              )}
              {!data?.intro && data?.availabilityNote && (
                <p className="text-lg font-inter text-brand-muted leading-relaxed max-w-md">
                  {data.availabilityNote}
                </p>
              )}
            </div>

            {(data?.location || data?.locationNote) && (
              <div>
                <span className="font-inter uppercase tracking-[0.05em] text-[0.75rem] font-medium text-brand-muted mb-4 block">
                  Location
                </span>
                {data.location && (
                  <p className="text-lg font-newsreader italic text-brand-text">
                    {data.location}
                  </p>
                )}
                {data.locationNote && (
                  <p className="text-base font-inter text-brand-muted mt-1">
                    {data.locationNote}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 lg:col-start-7 flex flex-col justify-center">
            {data?.email && (
              <div className="mb-16 md:mb-24">
                <span className="font-inter uppercase tracking-[0.05em] text-[0.75rem] font-medium text-brand-muted mb-4 block">
                  Direct
                </span>
                <a
                  href={`mailto:${data.email}`}
                  className="text-2xl md:text-3xl lg:text-[2.5rem] font-newsreader italic text-brand-text hover:text-brand-accent transition-colors duration-300 border-b border-brand-border hover:border-brand-accent pb-2 block w-fit"
                >
                  {data.email}
                </a>
              </div>
            )}

            {data?.socialLinks && data.socialLinks.length > 0 && (
              <div>
                <span className="font-inter uppercase tracking-[0.05em] text-[0.75rem] font-medium text-brand-muted mb-8 block">
                  Network
                </span>
                <ul className="flex flex-col">
                  {data.socialLinks.map((link) => {
                    const isExternal = link.href.startsWith("http");
                    const label = link.label ?? link.platform;

                    const innerContent = (
                      <>
                        <span className="font-newsreader italic text-xl text-brand-text group-hover:text-brand-accent transition-colors duration-300">
                          {label}
                        </span>
                        <span className="text-brand-muted group-hover:text-brand-accent transition-colors duration-300">
                          ↗
                        </span>
                      </>
                    );

                    return (
                      <li key={link._key ?? link.href}>
                        {isExternal ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between border-b border-brand-border py-4 hover:border-brand-accent transition-colors duration-300"
                          >
                            {innerContent}
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="group flex items-center justify-between border-b border-brand-border py-4 hover:border-brand-accent transition-colors duration-300"
                          >
                            {innerContent}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Container>
    </motion.main>
  );
}
