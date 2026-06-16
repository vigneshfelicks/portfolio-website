"use client"

import { motion } from "framer-motion"
import {
  Boxes,
  Braces,
  Code2,
  Database,
  GitBranch,
  Hammer,
  Layout,
  Wrench,
} from "lucide-react"
import { SectionHeading } from "@/components/portfolio/section-heading"
import { skillGroups } from "@/lib/data"

const icons: Record<string, typeof Code2> = {
  "Programming Languages": Code2,
  "Backend Development": Boxes,
  Database: Database,
  "Version Control": GitBranch,
  "Build Tools": Hammer,
  Frontend: Layout,
  "Core Java": Braces,
  Tools: Wrench,
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-y border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills & Technologies"
          description="A focused backend toolkit centered on Java and the Spring ecosystem, backed by solid fundamentals."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.category] ?? Code2
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-heading text-base font-semibold">{group.category}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-border bg-secondary/50 px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
