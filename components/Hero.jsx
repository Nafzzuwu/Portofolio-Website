"use client";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { site, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

const ease = [0.16, 1, 0.3, 1];

export default function Hero() {
  const { lang } = useLang();
  const tx = t[lang];

  // Subtle physical parallax on the portrait frame
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 22 });
  const sy = useSpring(my, { stiffness: 90, damping: 22 });
  const blockX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const blockY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const photoX = useTransform(sx, [-0.5, 0.5], [8, -8]);

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <section id="top" onMouseMove={onMove} className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12">
        {/* Top architectural metadata bar */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4 font-mono text-[11px] uppercase tracking-widest text-muted"
        >
          <span>{tx.heroKicker}</span>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline">{site.location}</span>
            <span className="inline-flex items-center gap-2 text-ink">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={tx.heroStatus}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {tx.heroStatus}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
        </motion.div>

        {/* Main editorial grid */}
        <div className="mt-10 grid items-end gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Full Name + Bio + CTA */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-4 font-mono text-xs uppercase tracking-widest text-accent"
            >
              {tx.heroRole}
            </motion.p>

            {/* Full Name: cohesive two-line editorial lockup */}
            <h1 className="font-display tracking-[-0.035em] text-ink">
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-[clamp(3.25rem,8.5vw,6.25rem)] font-extrabold leading-[0.95]"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: 0.1, ease }}
                >
                  Nafariel
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-[clamp(2.35rem,6.1vw,4.5rem)] font-semibold leading-[1.05] text-ink/85"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: 0.22, ease }}
                >
                  Dwi Ambariyono<span className="text-accent">.</span>
                </motion.span>
              </span>
            </h1>

            {/* Rule + tagline + actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease }}
              className="mt-10 border-t border-line pt-7"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={tx.heroTagline}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="max-w-lg text-base leading-relaxed text-muted md:text-lg"
                >
                  {tx.heroTagline}
                </motion.p>
              </AnimatePresence>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#karya"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-sm bg-ink px-6 py-3.5 text-sm font-semibold text-canvas transition-colors hover:bg-accent"
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={tx.heroCTA}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {tx.heroCTA}
                    </motion.span>
                  </AnimatePresence>
                  <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </a>

                <a
                  href={`mailto:${site.email}`}
                  className="border-b border-line pb-1 font-mono text-xs tracking-wide text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {site.email}
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right column: Clean architectural portrait frame */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[380px] border border-line bg-surface pt-8 lg:ml-auto lg:mr-0">
              {/* Subtle architectural hairline grid inside portrait frame */}
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #D6D1C5 1px, transparent 1px), linear-gradient(to bottom, #D6D1C5 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />

              {/* Geometric accent block behind portrait */}
              <motion.div
                style={{ x: blockX, y: blockY }}
                className="pointer-events-none absolute right-6 top-6 h-24 w-24 border border-accent/40 bg-accent/15"
              />

              {/* Corner index mark */}
              <span className="absolute left-4 top-3 font-mono text-[10px] tracking-widest text-muted">
                FIG. 01
              </span>

              {/* Cutout portrait anchored cleanly to bottom edge */}
              <motion.div style={{ x: photoX }} className="relative z-10 mx-auto w-[86%]">
                <Image
                  src="/nafariel.webp"
                  alt={site.fullName}
                  width={601}
                  height={821}
                  priority
                  className="block h-auto w-full object-contain object-bottom"
                />
              </motion.div>

              {/* Bottom caption strip */}
              <div className="relative z-20 flex items-center justify-between border-t border-line bg-canvas px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest text-muted">
                <span>{tx.heroPortraitCaption}</span>
                <span className="text-ink">2026</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
