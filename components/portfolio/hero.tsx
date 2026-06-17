"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/portfolio/icons";
import { profile } from "@/lib/data";

function useTypewriter(words: string[], speed = 90, pause = 1400) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting
              ? current.slice(0, prev.length - 1)
              : current.slice(0, prev.length + 1),
          );
        },
        deleting ? speed / 2 : speed,
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

const floatingTech = [
  { label: "Spring Boot", className: "left-[-6%] top-[12%]" },
  { label: "Java", className: "right-[-8%] top-[26%]" },
  { label: "JWT", className: "left-[-10%] bottom-[24%]" },
  { label: "MySQL", className: "right-[-6%] bottom-[12%]" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40"
    >
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 size-[480px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
        <div className="absolute right-0 top-1/3 size-[420px] rounded-full bg-chart-2/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* LEFT: intro */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="order-2 lg:order-1"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/70" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {profile.availability}
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-5 font-heading text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m Vignesh
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-3 font-heading text-xl font-semibold sm:text-2xl"
          >
            <span className="text-gradient">{typed}</span>
            <span className="ml-0.5 inline-block w-[2px] animate-blink bg-primary align-middle">
              &nbsp;
            </span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl leading-relaxed text-muted-foreground"
          >
            {profile.subheadline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-6 flex items-center gap-1.5 text-sm text-muted-foreground"
          >
            <MapPin className="size-4 text-primary" />
            {profile.location}
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects">
              <Button size="lg" className="rounded-full font-medium">
                View Projects <ArrowRight className="size-4" />
              </Button>
            </a>

            <a href="/Vignesh_S_Java_Developer_Resume.pdf" download>
              {" "}
              <Button
                size="lg"
                variant="outline"
                className="rounded-full font-medium"
              >
                <Download className="size-4" /> Download Resume
              </Button>
            </a>

            <a href="#contact">
              <Button
                size="lg"
                variant="secondary"
                className="rounded-full font-medium"
              >
                <Mail className="size-4" /> Contact Me
              </Button>
            </a>

            <a href={profile.github} target="_blank" rel="noreferrer">
              <Button
                size="lg"
                variant="ghost"
                className="rounded-full font-medium"
              >
                <GithubIcon className="size-4" /> GitHub
              </Button>
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT: profile photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative order-1 mx-auto flex w-full max-w-sm items-center justify-center lg:order-2"
        >
          <div className="relative animate-float">
            {/* glow */}
            <div
              aria-hidden
              className="absolute inset-0 -z-10 rounded-full bg-primary/30 blur-3xl"
            />
            {/* rotating ring */}
            <div
              aria-hidden
              className="absolute -inset-3 rounded-full opacity-70"
              style={{
                background:
                  "conic-gradient(from 0deg, var(--primary), transparent 45%, var(--chart-2), transparent 80%, var(--primary))",
                animation: "spin 8s linear infinite",
                WebkitMask:
                  "radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 5px))",
                mask: "radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 5px))",
              }}
            />
            <div className="relative size-64 overflow-hidden rounded-full border border-white/15 shadow-2xl ring-1 ring-primary/30 glass sm:size-72 lg:size-80">
              <Image
                src={profile.photo || "/placeholder.svg"}
                alt="Portrait of Vignesh, Java Backend Developer"
                fill
                priority
                sizes="(max-width: 1024px) 18rem, 20rem"
                className="object-cover"
                style={{ objectPosition: "center 20%" }}
              />
            </div>

            {floatingTech.map((t, i) => (
              <motion.span
                key={t.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.15 }}
                className={`absolute hidden rounded-full border border-border bg-card/90 px-3 py-1.5 font-mono text-xs font-medium shadow-lg backdrop-blur sm:block ${t.className}`}
                style={{ animation: `float ${5 + i}s ease-in-out infinite` }}
              >
                {t.label}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
}
