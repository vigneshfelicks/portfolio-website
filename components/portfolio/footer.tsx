"use client"

import { Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/portfolio/icons"
import { profile } from "@/lib/data"

const socials = [
  { icon: GithubIcon, href: profile.github, label: "GitHub" },
  { icon: LinkedinIcon, href: profile.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:flex-row sm:justify-between sm:px-6">
        <div className="text-center sm:text-left">
          <a href="#home" className="font-heading text-lg font-bold tracking-tight">
            Vignesh<span className="text-primary">.</span>
          </a>
          <p className="mt-1 text-sm text-muted-foreground">
            Java Developer | Spring Boot Developer | Backend Developer
          </p>
        </div>

        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={s.label}
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <s.icon className="size-5" />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-4 text-center text-xs text-muted-foreground sm:px-6">
          © 2026 Vignesh. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}
