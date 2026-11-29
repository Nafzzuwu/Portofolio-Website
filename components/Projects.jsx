"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import { projects, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

const ease = [0.2, 0.7, 0.1, 1];

/** Kartu proyek dengan thumbnail gradient */
function ProjectCard({ p, index, lang, tx }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 * index, ease }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-midnight/10 bg-paper transition-shadow hover:shadow-xl hover:shadow-midnight/10"
    >
      {/* ── Thumbnail / Visual area ── */}
      <a
        href={p.href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block overflow-hidden"
        aria-label={`${tx.projectsView}: ${p.title}`}
      >
        {/* Gradient background */}
        <div className={`relative flex h-52 w-full items-center justify-center bg-gradient-to-br ${p.gradient} sm:h-60`}>
          {/* Decorative grid dots */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Floating browser-like mockup frame */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: -1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="relative z-10 w-[75%] overflow-hidden rounded-xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-sm"
          >
            {/* Browser chrome bar */}
            <div className="flex items-center gap-1.5 border-b border-white/15 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
              <span className="mx-auto w-28 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-center text-[9px] text-white/50">
                nafzzuwu.dev
              </span>
            </div>
            {/* Content lines mockup */}
            <div className="space-y-2 p-3">
              <div className="h-2 w-3/4 rounded-full bg-white/20" />
              <div className="h-2 w-1/2 rounded-full bg-white/15" />
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                <div className="col-span-2 h-10 rounded-lg bg-white/10" />
                <div className="h-10 rounded-lg" style={{ backgroundColor: p.accentColor + "60" }} />
              </div>
              <div className="h-2 w-5/6 rounded-full bg-white/10" />
              <div className="h-2 w-2/3 rounded-full bg-white/10" />
            </div>
          </motion.div>

          {/* Big icon in background */}
          <span className="absolute right-5 top-5 text-5xl opacity-20 select-none">{p.icon}</span>

          {/* Year badge */}
          <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/70 backdrop-blur-sm">
            {p.year}
          </span>

          {/* Arrow on hover */}
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="absolute right-4 bottom-4 grid h-9 w-9 place-items-center rounded-full text-sm font-bold text-white"
            style={{ backgroundColor: p.accentColor }}
          >
            ↗
          </motion.span>

          {/* Overlay hover shine */}
          <div className="absolute inset-0 bg-white/0 transition-colors duration-300 group-hover:bg-white/5" />
        </div>
      </a>

      {/* ── Info ── */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-bold tracking-tight leading-tight">
            {p.title}
          </h3>
          {p.href && (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-0.5 shrink-0 grid h-8 w-8 place-items-center rounded-full border border-midnight/15 text-sm transition-all hover:border-midnight hover:bg-midnight hover:text-paper"
              aria-label={`${tx.projectsView}: ${p.title}`}
            >
              ↗
            </a>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={`${p.title}-${lang}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-2 flex-1 text-sm leading-relaxed text-slate"
          >
            {p.description[lang]}
          </motion.p>
        </AnimatePresence>

        {/* Tech stack */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-full border border-midnight/15 bg-midnight/5 px-2.5 py-0.5 text-xs font-medium text-midnight"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { lang } = useLang();
  const tx = t[lang];

  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="karya" className="border-t border-midnight/10">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">

        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-midnight/15 bg-midnight/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate">
              <AnimatePresence mode="wait">
                <motion.span key={tx.projectsLabel} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  {tx.projectsLabel}
                </motion.span>
              </AnimatePresence>
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">
              <AnimatePresence mode="wait">
                <motion.span key={tx.projectsHeading} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  {tx.projectsHeading}
                </motion.span>
              </AnimatePresence>
            </h2>
          </div>
          <a
            href="https://github.com/Nafzzuwu"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-full border border-midnight/20 px-4 py-2 text-sm font-medium transition-all hover:border-midnight hover:bg-midnight hover:text-paper"
          >
            <AnimatePresence mode="wait">
              <motion.span key={tx.projectsGithub} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                {tx.projectsGithub}
              </motion.span>
            </AnimatePresence>
            <motion.span animate={{ x: [0, 3, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
              →
            </motion.span>
          </a>
        </motion.div>

        {/* Grid kartu */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} lang={lang} tx={tx} />
          ))}
        </div>
      </div>
    </section>
  );
}
