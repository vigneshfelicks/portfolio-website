"use client"

import { motion } from "framer-motion"
import { Award, Briefcase, GraduationCap } from "lucide-react"
import { SectionHeading } from "@/components/portfolio/section-heading"
import { certifications, education, experience } from "@/lib/data"

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-y border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Background"
          title="Experience & Education"
          description="Training, academics, and certifications that shaped my backend engineering foundation."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Training / Internship */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Briefcase className="size-5" />
              </span>
              <h3 className="font-heading text-lg font-semibold">Training & Internship</h3>
            </div>

            <div className="relative border-l border-border pl-5">
              <span className="absolute -left-[6px] top-1.5 size-3 rounded-full bg-primary ring-4 ring-primary/15" />
              <p className="font-heading font-semibold">{experience.title}</p>
              <p className="mt-1 text-sm text-primary">{experience.organization}</p>
              <p className="mt-0.5 font-mono text-xs text-muted-foreground">{experience.duration}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {experience.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {experience.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-secondary/50 px-2 py-0.5 text-[11px] font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education + Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6"
          >
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCap className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-semibold">Education</h3>
              </div>
              <p className="font-heading font-semibold">{education.degree}</p>
              <p className="mt-1 text-sm text-primary">{education.institution}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{education.university}</p>
              <div className="mt-3 flex gap-4 font-mono text-xs text-muted-foreground">
                <span>Graduated {education.year}</span>
                <span>CGPA {education.cgpa}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Award className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-semibold">Certifications</h3>
              </div>
              {certifications.map((c) => (
                <div key={c.title} className="border-l border-border pl-5">
                  <p className="font-medium">{c.title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{c.issuer}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
