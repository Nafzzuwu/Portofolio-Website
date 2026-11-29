"use client";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { site, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

const ease = [0.2, 0.7, 0.1, 1];

export default function Hero() {
  const { lang } = useLang();
  const tx = t[lang];

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const discX = useTransform(sx, [-0.5, 0.5], [-32, 32]);
  const discY = useTransform(sy, [-0.5, 0.5], [-20, 20]);
  const photoX = useTransform(sx, [-0.5, 0.5], [10, -10]);

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <section id="top" onMouseMove={onMove} className="relative overflow-hidden">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-sea/40 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sun/25 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 md:h-[calc(100svh-4rem)] md:min-h-[700px]">

        {/* ── NAMA BESAR — dua baris, berbeda ukuran ── */}
        <div
          aria-label={site.fullName}
          className="pt-10 md:absolute md:left-5 md:right-5 md:top-[8%] md:pt-0"
        >
          {/* "Nafariel" — sangat besar */}
          <div className="overflow-hidden">
            <motion.h1
              className="font-display font-extrabold leading-none tracking-[-0.04em] text-[clamp(72px,18vw,240px)]"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, delay: 0.05, ease }}
            >
              Nafariel
            </motion.h1>
          </div>

          {/* "Dwi Ambariyono" — lebih kecil, dengan garis dekoratif */}
          <div className="overflow-hidden">
            <motion.div
              className="flex items-center gap-4"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease }}
            >
              {/* garis dekoratif */}
              <motion.span
                className="hidden h-px bg-midnight/30 md:block"
                initial={{ width: 0 }}
                animate={{ width: 56 }}
                transition={{ duration: 0.6, delay: 0.9 }}
              />
              <span className="font-display font-extrabold leading-none tracking-[-0.03em] text-[clamp(32px,7vw,96px)] text-sun">
                Dwi Ambariyono
              </span>
            </motion.div>
          </div>
        </div>

        {/* ── FOTO + SUN DISC ── */}
        <div className="relative mx-auto mt-6 w-[80%] max-w-[380px] md:absolute md:bottom-0 md:right-[7%] md:mt-0 md:w-[400px] md:max-w-none">
          <motion.div
            style={{ x: discX, y: discY }}
            className="absolute -top-[4%] left-1/2 aspect-square w-[90%] -translate-x-1/2 rounded-full bg-sun"
          />
          <motion.div
            style={{ x: photoX }}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
            className="relative"
          >
            <Image
              src="/nafariel.webp"
              alt={`Photo of ${site.fullName}`}
              width={601}
              height={821}
              priority
              className="h-auto w-full"
            />
          </motion.div>
        </div>

        {/* ── TAGLINE + BADGE + CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease }}
          className="relative z-20 mt-6 pb-14 md:absolute md:bottom-14 md:left-5 md:mt-0 md:max-w-[300px] md:pb-0"
        >
          {/* Badge available */}
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3, duration: 0.4 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-midnight/15 bg-paper/80 px-3 py-1.5 text-xs font-semibold text-slate backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={tx.heroBadge}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {tx.heroBadge}
              </motion.span>
            </AnimatePresence>
          </motion.span>

          <AnimatePresence mode="wait">
            <motion.p
              key={tx.heroTagline}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-sm leading-relaxed text-slate"
            >
              {tx.heroTagline}
            </motion.p>
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#karya"
              className="group relative overflow-hidden rounded-full bg-midnight px-5 py-2.5 text-sm font-semibold text-paper transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-midnight/25"
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-midnight">
                <AnimatePresence mode="wait">
                  <motion.span key={tx.heroCTA} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                    {tx.heroCTA}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="absolute inset-0 -translate-x-full bg-sun transition-transform duration-300 group-hover:translate-x-0" />
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-sm font-medium text-slate underline-offset-4 transition-colors hover:text-midnight hover:underline"
            >
              {site.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
