"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/portfolio/icons";
import { projects, profile } from "@/lib/data";

export function GithubSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-card to-card p-8 sm:p-10"
      >
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-foreground text-background">
                <GithubIcon className="size-6" />
              </span>
              <div>
                <h2 className="font-heading text-2xl font-bold">GitHub</h2>
                <p className="text-sm text-muted-foreground">@vigneshfelicks</p>
              </div>
            </div>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              Explore my repositories to see real, working backend code — from
              JWT auth flows to layered Spring Boot architectures.
            </p>
          </div>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Button size="lg" className="rounded-full">
              <GithubIcon className="size-4" />
              View Profile
            </Button>
          </a>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {projects.map((p) => (
            <a
              key={p.title}
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl border border-border bg-card/60 p-4 transition-all hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <GithubIcon className="size-4" />
                <span className="truncate">{p.github.split("/").pop()}</span>
              </div>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                {p.description}
              </p>
              <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="size-3.5" />
                <span className="font-mono">{p.technologies[0]}</span>
              </div>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
