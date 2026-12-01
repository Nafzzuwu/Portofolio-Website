"use client";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import { projects, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

const ease = [0.16, 1, 0.3, 1];

function ProjectCard({ p, index, lang, tx }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: 0.1 * index, ease }}
      className="group flex flex-col border border-line bg-canvas transition-colors hover:border-ink"
    >
      {/* Visual / Screenshot Slot */}
      <a
        href={p.href || "#karya"}
        target={p.href ? "_blank" : undefined}
        rel={p.href ? "noopener noreferrer" : undefined}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface"
        aria-label={`${tx.projectsView}: ${p.title}`}
      >
        {p.image ? (
          <>
            <Image
              src={p.image}
              alt={p.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/5" />
          </>
        ) : (
          /* Clean architectural spec-plate when no screenshot is assigned yet */
          <div className="relative flex h-full w-full flex-col justify-between p-6 transition-colors duration-300 group-hover:bg-ink group-hover:text-canvas">
            <div className="flex items-start justify-between font-mono text-xs text-muted transition-colors group-hover:text-canvas/60">
              <span>PLATE {num}</span>
              <span>{p.year}</span>
            </div>

            <div className="my-auto">
              <span className="font-display text-4xl font-extrabold tracking-tight opacity-15 transition-opacity group-hover:opacity-25 md:text-5xl">
                {p.title}
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-line pt-3 font-mono text-[11px] text-muted transition-colors group-hover:border-canvas/20 group-hover:text-canvas/70">
              <span>{tx.projectsNoImage}</span>
              <span className="text-accent">↗</span>
            </div>
          </div>
        )}
      </a>

      {/* Project metadata & description */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between font-mono text-xs text-muted">
          <span>
            {num} / {p.year}
          </span>
          {p.href && (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink transition-colors hover:text-accent"
            >
              <span>GitHub</span>
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          )}
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
          {p.href ? (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              {p.title}
            </a>
          ) : (
            p.title
          )}
        </h3>

        <AnimatePresence mode="wait">
          <motion.p
            key={`${p.title}-${lang}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-2.5 flex-1 text-sm leading-relaxed text-muted"
          >
            {p.description[lang]}
          </motion.p>
        </AnimatePresence>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4">
          {p.tech.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] uppercase tracking-wider text-muted"
            >
              {tech}
              {tech !== p.tech[p.tech.length - 1] && <span className="ml-2 text-line">/</span>}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { lang } = useLang();
  const tx = t[lang];
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="karya" className="border-t border-line bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {tx.projectsLabel}
            </p>
            <AnimatePresence mode="wait">
              <motion.h2
                key={tx.projectsHeading}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink md:text-5xl"
              >
                {tx.projectsHeading}
              </motion.h2>
            </AnimatePresence>
          </div>

          <a
            href="https://github.com/Nafzzuwu"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border border-line bg-surface/60 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
          >
            <span>{tx.projectsGithub}</span>
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </motion.div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} lang={lang} tx={tx} />
          ))}
        </div>
      </div>
    </section>
  );
}
