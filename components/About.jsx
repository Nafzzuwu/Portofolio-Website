"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import { skills, site, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

const ease = [0.16, 1, 0.3, 1];

export default function About() {
  const { lang } = useLang();
  const tx = t[lang];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="tentang" className="border-t border-line bg-surface/50">
      <div ref={ref} className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left heading column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {tx.aboutLabel}
            </p>
            <AnimatePresence mode="wait">
              <motion.h2
                key={tx.aboutHeading}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink md:text-4xl"
              >
                {tx.aboutHeading}
              </motion.h2>
            </AnimatePresence>
          </motion.div>

          {/* Right bio + structured skills table */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="space-y-6 text-base leading-relaxed text-muted lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={lang}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <p>
                  {lang === "id" ? "Saya " : "I am "}
                  <strong className="font-semibold text-ink">{site.fullName}</strong>, {tx.aboutP1}{" "}
                  {site.location}. {tx.aboutP1b}
                </p>
                <p>{tx.aboutP2}</p>
              </motion.div>
            </AnimatePresence>

            {/* Architectural skill matrix */}
            <dl className="mt-8 border-t border-line">
              {skills.map((s) => (
                <div
                  key={s.group.id}
                  className="grid gap-3 border-b border-line py-5 sm:grid-cols-[180px_1fr] sm:items-baseline"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink">
                    {s.group[lang]}
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span
                        key={item}
                        className="border border-line bg-canvas px-3 py-1 font-mono text-xs text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
