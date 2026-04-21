"use client";

import { motion } from "framer-motion";
import type { SyntaxHighlighterProps } from "react-syntax-highlighter";
import dynamic from "next/dynamic";
import { vscDarkPlus } from "react-syntax-highlighter/dist/cjs/styles/prism";
import type { SanityProject, CodeBlock } from "@portfolio/types";
import { urlFor } from "@/lib/sanity";
import Container from "@/components/ui/Container";
import ProjectCoverCard from "@/components/ui/ProjectCoverCard";
import { PortableText } from "@portabletext/react";
import RichText from "@/components/ui/RichText";
import NextProjectBand from "@/components/sections/NextProjectBand";
import { getEmbedUrl } from "@/lib/utils";
import { fadeIn } from "@/lib/animations";

const SyntaxHighlighter = dynamic<SyntaxHighlighterProps>(
  () =>
    import("react-syntax-highlighter").then((mod) => ({ default: mod.Prism }))
);

const solutionComponents = {
  types: {
    code: ({ value }: { value: CodeBlock }) => (
      <div className="my-8 lg:my-10 shadow-xl overflow-hidden rounded-md bg-[#1e1e1e]">
        {value.filename && (
          <div className="bg-[#2d2d2d] text-[#A3A3A3] text-[9px] tracking-[0.2em] uppercase px-4 lg:px-6 py-2.5 border-b border-black/40">
            {value.filename}
          </div>
        )}
        <div className="overflow-x-auto">
          <SyntaxHighlighter
            language={value.language || "javascript"}
            style={vscDarkPlus}
            customStyle={{
              margin: 0,
              padding: "1.5rem",
              background: "transparent",
              fontSize: "13px",
              lineHeight: "1.6",
            }}
          >
            {value.code}
          </SyntaxHighlighter>
        </div>
      </div>
    ),
  },
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="text-[15px] leading-relaxed text-brand-text mb-4">
        {children}
      </p>
    ),
  },
};

interface ProjectDetailProps {
  project: SanityProject;
  index: number;
  nextProject: SanityProject | null;
}

export default function ProjectDetail({
  project,
  index,
  nextProject,
}: ProjectDetailProps) {
  const caseNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.div {...fadeIn}>
      <Container as="main" className="pt-16 md:pt-24 lg:pt-32 flex-grow">
        <header className="flex flex-col lg:grid lg:grid-cols-[7fr_5fr] lg:items-end gap-8 lg:gap-12 mb-12 lg:mb-24">
          <div>
            <span className="block text-[9px] tracking-[0.4em] font-bold text-brand-muted/60 mb-4 lg:mb-8 uppercase">
              CASE STUDY {caseNumber}
            </span>
            <h1 className="text-[clamp(2.5rem,8vw,7.5rem)] leading-[0.88] font-newsreader italic tracking-tight">
              {project.title}
            </h1>
          </div>

          <div className="pt-6 lg:pt-0 pb-4 lg:pb-6 border-t lg:border-t-0 lg:border-l border-brand-text/20 lg:pl-10">
            <p className="text-[14px] leading-relaxed text-brand-text mb-6 lg:mb-8 max-w-sm">
              {project.tagline}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-[9px] tracking-widest font-bold uppercase border-b border-brand-border pb-1 hover:border-brand-text transition-colors"
                >
                  VIEW LIVE ↗
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-[9px] tracking-widest font-bold uppercase border-b border-brand-border pb-1 hover:border-brand-text transition-colors"
                >
                  SOURCE CODE ↗
                </a>
              )}
              {!project.liveUrl && !project.githubUrl && (
                <span className="text-[9px] tracking-widest font-bold uppercase text-brand-muted/50">
                  PRIVATE PROJECT
                </span>
              )}
            </div>
          </div>
        </header>

        <section className="mb-12 lg:mb-32">
          <ProjectCoverCard
            project={project}
            className="w-full h-[220px] sm:h-[350px] md:h-[450px] lg:h-[550px] xl:h-[650px] pt-6 px-4 sm:pt-10 sm:px-8 md:pt-16 md:px-16 lg:pt-24 lg:px-24"
          />
        </section>

        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_2fr] lg:items-start gap-12 lg:gap-12 mb-16 lg:mb-48">
          <aside className="pt-0 lg:pt-2">
            <div className="block lg:hidden h-px bg-brand-border mb-8" />
            <div className="flex flex-row flex-wrap lg:flex-col gap-8 lg:gap-16">
              {project.stack && project.stack.length > 0 && (
                <div className="w-full">
                  <h3 className="text-[10px] tracking-[0.3em] font-bold text-brand-muted/60 mb-4 md:mb-6 uppercase">
                    TECH STACK
                  </h3>
                  <div className="flex flex-wrap gap-2 items-start">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] uppercase tracking-[0.05em] px-3 py-1.5 bg-brand-border text-brand-text font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-8 lg:flex-col lg:gap-16">
                {project.role && (
                  <div>
                    <h3 className="text-[10px] tracking-[0.3em] font-bold text-brand-muted/60 mb-3 md:mb-4 uppercase">
                      ROLE
                    </h3>
                    <p className="text-base md:text-xl font-newsreader italic">
                      {project.role}
                    </p>
                  </div>
                )}

                {project.year && (
                  <div>
                    <h3 className="text-[10px] tracking-[0.3em] font-bold text-brand-muted/60 mb-3 md:mb-4 uppercase">
                      YEAR
                    </h3>
                    <p className="text-base md:text-xl font-newsreader italic">
                      {project.year}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </aside>

          <article className="space-y-14 lg:space-y-32 min-w-0 w-full">
            {project.problem && project.problem.length > 0 && (
              <section>
                <h2 className="text-[1.5rem] lg:text-4xl font-newsreader italic mb-6 lg:mb-12">
                  <span className="mr-3">01.</span> The Problem
                </h2>
                <RichText value={project.problem} />
              </section>
            )}

            {((project.approach && project.approach.length > 0) ||
              (project.projectVideo &&
                (project.projectVideo.videoUrl ||
                  project.projectVideo.videoFileUrl))) && (
              <section>
                {project.approach && project.approach.length > 0 && (
                  <>
                    <h2 className="text-[1.5rem] lg:text-4xl font-newsreader italic mb-6 lg:mb-12">
                      <span className="mr-3">02.</span> Approach
                    </h2>

                    {project.approachIntro &&
                      project.approachIntro.length > 0 && (
                        <RichText
                          value={project.approachIntro}
                          className="mb-8 lg:mb-12"
                        />
                      )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-10 lg:mb-16">
                      {project.approach.map((phase, i) => (
                        <div
                          key={phase._key}
                          className={`bg-card-bg p-5 lg:p-8 ${
                            i === 0 ? "border-l-2 border-brand-muted/40" : ""
                          }`}
                        >
                          <span className="block text-[8px] tracking-widest font-bold text-brand-muted/60 mb-3 uppercase">
                            {phase.phase}
                          </span>
                          <RichText
                            value={phase.content}
                            className="[&_p]:text-[13px] [&_p]:text-brand-muted [&_li]:text-[13px] [&_li]:text-brand-muted [&_ul]:pl-4"
                          />
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {project.projectVideo &&
                  (project.projectVideo.videoUrl ||
                    project.projectVideo.videoFileUrl) && (
                    <div className="pt-2 lg:pt-8 w-full">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-2 mb-4 lg:mb-6">
                        <h3 className="text-xl lg:text-3xl font-newsreader italic">
                          {project.projectVideo.sectionTitle || "Demo Video"}
                        </h3>
                      </div>

                      <div className="relative w-full pt-[56.25%] overflow-hidden rounded-md shadow-lg group bg-black">
                        {project.projectVideo.videoFileUrl ? (
                          <video
                            src={project.projectVideo.videoFileUrl}
                            controls
                            playsInline
                            autoPlay
                            muted
                            loop
                            className="absolute top-0 left-0 w-full h-full object-cover"
                            poster={
                              project.projectVideo.posterImage?.asset
                                ? urlFor(project.projectVideo.posterImage)
                                    .width(1920)
                                    .auto("format")
                                    .url()
                                : undefined
                            }
                          />
                        ) : project.projectVideo.videoUrl ? (
                          <iframe
                            src={getEmbedUrl(project.projectVideo.videoUrl)}
                            className="absolute top-0 left-0 w-full h-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-muted/60 to-brand-text opacity-60">
                            <span className="opacity-50 tracking-[0.2em] text-[10px] text-white font-bold uppercase">
                              No Video Media
                            </span>
                          </div>
                        )}
                      </div>

                      {project.projectVideo.caption && (
                        <p className="mt-4 text-[13px] leading-relaxed text-brand-muted">
                          {project.projectVideo.caption}
                        </p>
                      )}
                    </div>
                  )}
              </section>
            )}

            {project.solution && project.solution.length > 0 && (
              <section className="w-full max-w-full min-w-0">
                <h2 className="text-[1.5rem] lg:text-4xl font-newsreader italic mb-6 lg:mb-12">
                  <span className="mr-3">03.</span> Solution
                </h2>
                <div className="space-y-6 lg:space-y-8 w-full max-w-full min-w-0">
                  <PortableText
                    value={project.solution}
                    components={solutionComponents}
                  />
                </div>

                {project.solutionSteps && project.solutionSteps.length > 0 && (
                  <div className="space-y-0 mt-10 lg:mt-14">
                    {project.solutionSteps.map((step) => (
                      <div
                        key={step._key}
                        className="border-t border-brand-border pt-5 pb-5"
                      >
                        <span className="block text-[9px] tracking-[0.3em] font-bold text-brand-muted/70 uppercase mb-2">
                          {step.label}
                        </span>
                        <p className="text-[14px] leading-relaxed text-brand-text">
                          {step.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {((project.outcome && project.outcome.length > 0) ||
              (project.outcomeStats &&
                project.outcomeStats.length > 0)) && (
              <section>
                <h2 className="text-[1.5rem] lg:text-4xl font-newsreader italic mb-6 lg:mb-12">
                  <span className="mr-3">04.</span> Outcome
                </h2>

                {project.outcome && project.outcome.length > 0 && (
                  <RichText value={project.outcome} className="mb-8 lg:mb-12" />
                )}

                {project.outcomeStats && project.outcomeStats.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 lg:gap-6 mt-4">
                    {project.outcomeStats.map((stat) => (
                      <div
                        key={stat._key}
                        className="p-6 lg:p-8 border border-brand-border"
                      >
                        <span className="block text-3xl lg:text-4xl font-newsreader italic mb-2 text-brand-text">
                          {stat.value}
                        </span>
                        <span className="block text-[9px] tracking-[0.3em] font-bold text-brand-muted/70 uppercase">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
          </article>

        </div>
      </Container>

      {nextProject && <NextProjectBand project={nextProject} />}
    </motion.div>
  );
}
