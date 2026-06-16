"use client"

import { motion } from "framer-motion"

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mb-12 max-w-2xl"
    >
      <span className="font-mono text-sm font-medium tracking-wider text-primary uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p> : null}
    </motion.div>
  )
}
