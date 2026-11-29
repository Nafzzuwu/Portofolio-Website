"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills, site, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

const ease = [0.2, 0.7, 0.1, 1];

function AnimatedSection({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const { lang } = useLang();
  const tx = t[lang];

  return (
    <section id="tentang" className="relative border-t border-midnight/10 bg-sea/20 overflow-hidden">
      {/* Decorative grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#101a2b 1px, transparent 1px), linear-gradient(90deg, #101a2b 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[1.1fr_1fr] md:py-32">
        <AnimatedSection delay={0}>
          <div className="inline-flex items-center gap-2 rounded-full border border-midnight/15 bg-paper/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate backdrop-blur-sm mb-6">
            <motion.span
              key={tx.aboutLabel}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {tx.aboutLabel}
            </motion.span>
          </div>
          <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            <motion.span
              key={tx.aboutHeading}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
            >
              {/* Split heading to highlight the keyword */}
              {(() => {
                const heading = tx.aboutHeading;
                const kw = tx.aboutHighlight;
                const idx = heading.indexOf(kw);
                if (idx === -1) return heading;
                return (
                  <>
                    {heading.slice(0, idx)}
                    <span className="relative">
                      <span className="relative z-10">{kw}</span>
                      <motion.span
                        className="absolute bottom-1 left-0 h-3 w-full bg-sun/40 -z-0"
                        initial={{ scaleX: 0, originX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.5, ease }}
                      />
                    </span>
                    {heading.slice(idx + kw.length)}
                  </>
                );
              })()}
            </motion.span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <div className="space-y-6 text-base leading-relaxed text-slate">
            <motion.p key={`p1-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
              {lang === "id" ? "Halo! Saya" : "Hi! I'm"}{" "}
              <strong className="text-midnight font-semibold">{site.fullName}</strong>{" "}
              — {tx.aboutP1} {site.location}. {tx.aboutP1b}
            </motion.p>
            <motion.p key={`p2-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.05 }}>
              {tx.aboutP2}
            </motion.p>

            <dl className="space-y-4 border-t border-midnight/15 pt-6">
              {skills.map((s, idx) => (
                <motion.div
                  key={s.group.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * idx, ease }}
                  className="grid gap-2 sm:grid-cols-[160px_1fr]"
                >
                  <dt className="text-sm font-semibold text-midnight">
                    <motion.span
                      key={`${s.group[lang]}-${lang}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {s.group[lang]}
                    </motion.span>
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-full border border-midnight/15 bg-paper/80 px-2.5 py-0.5 text-xs font-medium text-midnight"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
