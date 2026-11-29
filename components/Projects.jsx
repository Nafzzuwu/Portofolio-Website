"use client";
import { motion } from "framer-motion";
import { projects } from "@/data/site";

export default function Projects() {
  return (
    <section id="karya" className="border-t border-midnight/10">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">Karya terpilih</h2>

        <ul className="mt-14 border-t border-midnight">
          {projects.map((p) => {
            const Row = p.href ? "a" : "div";
            const rowProps = p.href ? { href: p.href, target: "_blank", rel: "noopener noreferrer" } : {};
            return (
              <li key={p.title} className="border-b border-midnight/20">
                <motion.div initial="rest" whileHover="hover" whileFocus="hover" animate="rest">
                  <Row {...rowProps} className="grid items-baseline gap-2 py-8 md:grid-cols-[1.2fr_1.4fr_auto] md:gap-10">
                    <motion.h3
                      variants={{ rest: { x: 0 }, hover: { x: 14 } }}
                      transition={{ type: "spring", stiffness: 300, damping: 24 }}
                      className="font-display text-3xl font-bold tracking-tight md:text-4xl"
                    >
                      {p.title}
                    </motion.h3>
                    <div>
                      <p className="text-slate">{p.description}</p>
                      <p className="mt-2 text-sm font-medium">{p.tech}</p>
                    </div>
                    <div className="flex items-center gap-4 md:justify-end">
                      <span className="text-sm text-slate">{p.year}</span>
                      {p.href && (
                        <motion.span
                          variants={{ rest: { backgroundColor: "#edf0ea" }, hover: { backgroundColor: "#f2b134" } }}
                          className="grid h-10 w-10 place-items-center rounded-full border border-midnight text-lg"
                          aria-hidden="true"
                        >
                          ↗
                        </motion.span>
                      )}
                    </div>
                  </Row>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
