"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/portfolio/icons";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { projects, type Project } from "@/lib/data";

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6"
    >
      <SectionHeading
        eyebrow="My Work"
        title="Featured Projects"
        description="Real-world backend applications showcasing secure authentication, REST API design, and clean architecture."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.1 }}
            className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} on GitHub`}
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <GithubIcon className="size-5" />
              </a>
            </div>

            <h3 className="font-heading text-lg font-semibold text-balance transition-colors group-hover:text-primary">
              {project.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 5).map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary"
                >
                  {t}
                </span>
              ))}
              {project.technologies.length > 5 && (
                <span className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                  +{project.technologies.length - 5}
                </span>
              )}
            </div>

            <div className="mt-5 flex gap-2">
              <Button
                size="sm"
                variant="outline"
                className="flex-1 rounded-full"
                onClick={() =>
                  window.open(project.github, "_blank", "noopener,noreferrer")
                }
              >
                <GithubIcon className="size-4" />
                GitHub
              </Button>
              <Button
                size="sm"
                className="flex-1 rounded-full"
                onClick={() => setActive(project)}
              >
                View Details
              </Button>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-end justify-center bg-background/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title} details`}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.98 }}
              transition={{ type: "spring", damping: 26, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-border bg-card p-6 shadow-2xl sm:rounded-3xl sm:p-8"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="size-5" />
              </button>

              <h3 className="pr-10 font-heading text-2xl font-bold text-balance">
                {active.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {active.description}
              </p>

              <div className="mt-5">
                <p className="mb-2 text-sm font-semibold">Technologies</p>
                <div className="flex flex-wrap gap-1.5">
                  {active.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs font-medium text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="mb-2 text-sm font-semibold">Key Features</p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {active.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                className="mt-6 w-full rounded-full"
                onClick={() =>
                  window.open(active.github, "_blank", "noopener,noreferrer")
                }
              >
                View on GitHub
                <ExternalLink className="size-4" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
