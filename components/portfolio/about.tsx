"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { GraduationCap, Mail, MapPin, Phone } from "lucide-react"
import { SectionHeading } from "@/components/portfolio/section-heading"
import { about, education, profile } from "@/lib/data"

const facts = [
  { icon: MapPin, label: "Location", value: "Tamil Nadu, India" },
  { icon: GraduationCap, label: "Education", value: "BCA — 2024" },
  { icon: Mail, label: "Email", value: profile.email },
  { icon: Phone, label: "Phone", value: profile.phone },
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Who I Am" title="About Me" />

      <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto w-full max-w-xs"
        >
          <div className="relative">
            <div aria-hidden className="absolute inset-0 -z-10 rounded-3xl bg-primary/20 blur-2xl" />
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-border glass ring-1 ring-primary/20">
              <Image
                src={profile.photo || "/placeholder.svg"}
                alt="Vignesh"
                fill
                sizes="20rem"
                className="object-cover"
                style={{ objectPosition: "center 5%" }}
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {about.content.map((p) => (
            <p key={p} className="mb-4 leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {facts.map((f) => (
              <div
                key={f.label}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card/60 p-3"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <f.icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{f.label}</p>
                  <p className="truncate text-sm font-medium">{f.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-gradient-to-br from-primary/10 to-transparent p-5">
            <p className="font-heading text-sm font-semibold">{education.degree}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {education.institution} · {education.university}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Graduated {education.year} · CGPA {education.cgpa}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
