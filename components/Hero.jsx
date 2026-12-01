"use client";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { site, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";
import { EASE, FadeSwap } from "@/components/MotionPrimitives";

const SPRING = { stiffness: 90, damping: 22 };

export default function Hero() {
  const { lang } = useLang();
  const tx = t[lang];

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, SPRING);
  const sy = useSpring(my, SPRING);

  const discX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const discY = useTransform(sy, [-0.5, 0.5], [-14, 14]);
  const ringX = useTransform(sx, [-0.5, 0.5], [12, -12]);
  const ringY = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const photoX = useTransform(sx, [-0.5, 0.5], [8, -8]);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section id="top" onMouseMove={handleMouseMove} className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8 md:pt-16">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Full Name, Bio, and Primary Actions */}
          <div className="lg:col-span-7 lg:pb-24">
            <FadeSwap
              swapKey={`role-${lang}`}
              as="p"
              className="mb-4 font-mono text-xs uppercase tracking-widest text-accent"
            >
              {tx.heroRole}
            </FadeSwap>

            <h1 className="font-display tracking-[-0.035em] text-ink">
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-[clamp(3.25rem,8.5vw,6.25rem)] font-extrabold leading-[0.95]"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
                >
                  Nafariel
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-[clamp(2.35rem,6.1vw,4.5rem)] font-semibold leading-[1.05] text-ink/85"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: 0.22, ease: EASE }}
                >
                  Dwi Ambariyono<span className="text-accent">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
              className="mt-10 border-t border-line pt-7"
            >
              <FadeSwap
                swapKey={`tagline-${lang}`}
                as="p"
                y={4}
                className="max-w-lg text-base leading-relaxed text-muted md:text-lg"
              >
                {tx.heroTagline}
              </FadeSwap>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#karya"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-sm bg-ink px-6 py-3.5 text-sm font-semibold text-canvas transition-colors hover:bg-accent"
                >
                  <FadeSwap swapKey={`cta-${lang}`}>{tx.heroCTA}</FadeSwap>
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

          {/* Right column: Borderless portrait with cursor parallax */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[390px] pt-6 lg:ml-auto lg:mr-0 lg:max-w-[420px]">
              <motion.div
                style={{ x: discX, y: discY }}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[12%] aspect-square w-[84%] -translate-x-1/2 rounded-full bg-surface"
              />
              <motion.div
                style={{ x: ringX, y: ringY }}
                aria-hidden="true"
                className="pointer-events-none absolute left-[53%] top-[9%] aspect-square w-[84%] -translate-x-1/2 rounded-full border border-accent/35"
              />
              <motion.div
                style={{ x: discX, y: discY }}
                aria-hidden="true"
                className="pointer-events-none absolute right-[8%] top-[16%] h-4 w-4 rounded-full bg-accent"
              />

              <motion.div style={{ x: photoX }} className="relative z-10 mx-auto w-[90%]">
                <Image
                  src="/nafariel.webp"
                  alt={site.fullName}
                  width={601}
                  height={821}
                  priority
                  className="block h-auto w-full object-contain object-bottom drop-shadow-[0_18px_24px_rgba(20,20,19,0.08)]"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
