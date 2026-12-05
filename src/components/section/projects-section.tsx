/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";

const projectSrcSet = (src: string) =>
  `${src.replace("-1280.webp", "-640.webp")} 640w, ${src} 1280w`;

export default function ProjectsSection() {
  const [active, setActive] = useState<
    (typeof DATA.projects)[number] | boolean | null
  >(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(false);
      }
    }

    if (active && typeof active === "object") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <section>
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">
                My Projects
              </span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2
              id="projects-heading"
              className="text-3xl font-bold tracking-tighter sm:text-4xl"
            >
              Check out my latest work
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              I&apos;ve worked on a variety of projects, from simple websites to
              complex web applications. Here are a few of my favorites.
            </p>
          </div>
        </div>

        {/* Expandable overlay backdrop & modal rendered via portal to escape BlurFade filter/transform containing block */}
        {mounted &&
          createPortal(
            <>
              <AnimatePresence>
                {active && typeof active === "object" && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/40 h-full w-full z-[90]"
                  />
                )}
              </AnimatePresence>

              <AnimatePresence>
                {active && typeof active === "object" ? (
                  <div className="fixed inset-0 grid place-items-center z-[100] p-4">
                    <motion.button
                      type="button"
                      key={`button-${active.title}-${id}`}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{
                        opacity: 0,
                        transition: { duration: 0.05 },
                      }}
                      className="flex absolute top-4 right-4 items-center justify-center bg-white rounded-full h-9 w-9 z-10 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      onClick={() => setActive(null)}
                      aria-label="Close project details"
                      autoFocus
                    >
                      <CloseIcon />
                    </motion.button>
                    <motion.div
                      layoutId={`card-${active.title}-${id}`}
                      ref={ref}
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby={`project-dialog-title-${id}`}
                      className="w-full max-w-2xl h-fit max-h-[95vh] flex flex-col bg-white dark:bg-neutral-900 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl"
                    >
                      <motion.div layoutId={`image-${active.title}-${id}`}>
                        <img
                          width={600}
                          height={300}
                          src={active.src}
                          srcSet={projectSrcSet(active.src)}
                          sizes="(max-width: 768px) 100vw, 672px"
                          alt={`Screenshot of ${active.title}`}
                          decoding="async"
                          className="w-full h-56 sm:h-64 sm:rounded-tr-lg sm:rounded-tl-lg object-cover object-top bg-neutral-100 dark:bg-neutral-800"
                        />
                      </motion.div>

                      <div>
                        <div className="flex justify-between items-start gap-4 p-6 pb-3">
                          <div className="">
                            <motion.h3
                              id={`project-dialog-title-${id}`}
                              layoutId={`title-${active.title}-${id}`}
                              className="font-semibold text-neutral-800 dark:text-neutral-100 text-lg"
                            >
                              {active.title}
                            </motion.h3>
                            <motion.p
                              layoutId={`description-${active.shortDescription}-${id}`}
                              className="text-neutral-600 dark:text-neutral-400 text-sm"
                            >
                              {active.shortDescription}
                            </motion.p>
                          </div>

                          {active.links && active.links.length > 0 && (
                            <div className="flex flex-wrap gap-2 shrink-0">
                              {active.links.map((link, idx) => (
                                <motion.a
                                  key={idx}
                                  layout
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-4 py-2 text-xs sm:text-sm rounded-full font-bold bg-green-500 hover:bg-green-600 text-white transition-colors"
                                >
                                  {link.type}
                                </motion.a>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="pt-2 relative px-6 pb-6">
                          <motion.div
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-neutral-600 text-xs md:text-sm flex flex-col items-start gap-4 dark:text-neutral-400 leading-relaxed"
                          >
                            {/* Introduction */}
                            {active.introduction && (
                              <div>
                                <h4 className="font-semibold text-neutral-800 dark:text-neutral-200 mb-1">
                                  About
                                </h4>
                                <p>{active.introduction}</p>
                              </div>
                            )}

                            {/* My Role */}
                            {active.role && (
                              <div>
                                <h4 className="font-semibold text-neutral-800 dark:text-neutral-200 mb-1">
                                  My Role
                                </h4>
                                <p>{active.role}</p>
                              </div>
                            )}

                            {/* Tech Stack */}
                            {active.technologies &&
                              active.technologies.length > 0 && (
                                <div>
                                  <h4 className="font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                                    Tech Stack
                                  </h4>
                                  <div className="flex flex-wrap gap-1.5">
                                    {active.technologies.map((tech) => (
                                      <Badge
                                        key={tech}
                                        className="text-[11px] font-medium border border-neutral-300 dark:border-neutral-600 h-6 w-fit px-2"
                                        variant="outline"
                                      >
                                        {tech}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              )}
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ) : null}
              </AnimatePresence>
            </>,
            document.body
          )}

        {/* Card grid */}
        <ul className="max-w-2xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 items-start gap-4">
          {DATA.projects.map((project) => (
            <motion.li
              layoutId={`card-${project.title}-${id}`}
              key={project.title}
              onClick={() => setActive(project)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActive(project);
                }
              }}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`View ${project.title} — ${project.shortDescription}`}
              className="p-4 flex flex-col hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <div className="flex gap-4 flex-col w-full">
                <motion.div layoutId={`image-${project.title}-${id}`}>
                  <img
                    width={600}
                    height={330}
                    src={project.src}
                    srcSet={projectSrcSet(project.src)}
                    sizes="(max-width: 768px) 82vw, 320px"
                    alt={`Screenshot of ${project.title}`}
                    loading="lazy"
                    decoding="async"
                    className="h-60 w-full rounded-lg object-cover object-top"
                  />
                </motion.div>
                <div className="flex justify-center items-center flex-col">
                  <motion.h3
                    layoutId={`title-${project.title}-${id}`}
                    className="font-medium text-neutral-800 dark:text-neutral-200 text-center md:text-left text-base"
                  >
                    {project.title}
                  </motion.h3>
                  <motion.p
                    layoutId={`description-${project.shortDescription}-${id}`}
                    className="text-neutral-600 dark:text-neutral-400 text-center md:text-left text-base"
                  >
                    {project.shortDescription}
                  </motion.p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const CloseIcon = () => {
  return (
    <motion.svg
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.05 },
      }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-black"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </motion.svg>
  );
};
