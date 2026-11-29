"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { projects, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

const ease = [0.2, 0.7, 0.1, 1];

function ProjectRow({ p, index, lang }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Row = p.href ? "a" : "div";
  const rowProps = p.href ? { href: p.href, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 * index, ease }}
      className="border-b border-midnight/15"
    >
      <motion.div initial="rest" whileHover="hover" whileFocus="hover" animate="rest">
        <Row
          {...rowProps}
          className="group grid items-center gap-4 py-8 md:grid-cols-[0.5fr_1.6fr_1.4fr_auto] md:gap-10"
        >
          <motion.span
            variants={{ rest: { opacity: 0.3 }, hover: { opacity: 1 } }}
            className="hidden font-display text-6xl font-extrabold text-midnight/20 md:block"
          >
            {String(index + 1).padStart(2, "0")}
          </motion.span>

          <motion.h3
            variants={{ rest: { x: 0 }, hover: { x: 10 } }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="font-display text-2xl font-bold tracking-tight md:text-3xl"
          >
            {p.title}
          </motion.h3>

          <div>
            <motion.p
              key={`${p.title}-${lang}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="text-slate text-sm leading-relaxed"
            >
              {p.description[lang]}
            </motion.p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.tech.split(", ").map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-full border border-midnight/15 bg-midnight/5 px-2.5 py-0.5 text-xs font-medium text-midnight"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 md:justify-end">
            <span className="text-sm text-slate">{p.year}</span>
            {p.href && (
              <motion.span
                variants={{
                  rest: { backgroundColor: "#edf0ea", rotate: 0 },
                  hover: { backgroundColor: "#f2b134", rotate: 45 },
                }}
                transition={{ duration: 0.2 }}
                className="grid h-10 w-10 place-items-center rounded-full border border-midnight/20 text-lg"
                aria-hidden="true"
              >
                ↗
              </motion.span>
            )}
          </div>
        </Row>

        <motion.div
          variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
          transition={{ duration: 0.3, ease }}
          className="h-px origin-left bg-sun"
        />
      </motion.div>
    </motion.li>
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
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-midnight/15 bg-midnight/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate">
              <motion.span key={tx.projectsLabel} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                {tx.projectsLabel}
              </motion.span>
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">
              <motion.span key={tx.projectsHeading} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                {tx.projectsHeading}
              </motion.span>
            </h2>
          </div>
          <a
            href="https://github.com/Nafzzuwu"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-full border border-midnight/20 px-4 py-2 text-sm font-medium transition-all hover:border-midnight hover:bg-midnight hover:text-paper"
          >
            <motion.span key={tx.projectsGithub} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
              {tx.projectsGithub}
            </motion.span>
            <motion.span
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </a>
        </motion.div>

        <ul className="mt-10 border-t border-midnight/15">
          {projects.map((p, i) => (
            <ProjectRow key={p.title} p={p} index={i} lang={lang} />
          ))}
        </ul>
      </div>
    </section>
  );
}
