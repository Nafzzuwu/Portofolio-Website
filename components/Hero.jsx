"use client";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { site } from "@/data/site";

const ease = [0.2, 0.7, 0.1, 1];

export default function Hero() {
  // Parallax mengikuti kursor: cakram matahari bergerak lebih jauh dari foto.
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
      <div className="mx-auto max-w-6xl px-5 pt-10 md:h-[calc(100svh-4rem)] md:min-h-[660px] md:pt-0">
        <h1 aria-label={site.name} className="font-display font-extrabold leading-none tracking-[-0.06em] text-[clamp(64px,19.5vw,290px)] md:absolute md:left-5 md:right-5 md:top-[8%]">
          {site.name.split("").map((ch, i) => (
            <span key={i} aria-hidden="true" className="inline-block overflow-hidden py-[0.04em] align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.07 * i, ease }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="relative mx-auto -mt-2 w-[82%] max-w-[400px] md:absolute md:bottom-0 md:right-[7%] md:mt-0 md:w-[430px] md:max-w-none">
          <motion.div
            style={{ x: discX, y: discY }}
            className="absolute -top-[4%] left-1/2 aspect-square w-[92%] -translate-x-1/2 rounded-full bg-sun"
          />
          <motion.div
            style={{ x: photoX }}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="relative"
          >
            <Image src="/nafariel.webp" alt={`Foto ${site.fullName}`} width={601} height={821} priority className="h-auto w-full" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease }}
          className="relative z-20 mt-8 pb-14 md:absolute md:bottom-14 md:left-5 md:mt-0 md:max-w-xs md:pb-0"
        >
          <p className="text-base leading-relaxed text-slate">{site.tagline}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a href="#karya" className="rounded-full bg-midnight px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-sun hover:text-midnight">
              Lihat karya
            </a>
            <a href={`mailto:${site.email}`} className="border-b border-midnight/40 pb-0.5 text-sm font-medium transition-colors hover:border-sun">
              {site.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
