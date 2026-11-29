"use client";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { site, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

const ease = [0.2, 0.7, 0.1, 1];

const nameParts = site.fullName.split(" ");
const firstName = nameParts[0];
const restName = nameParts.slice(1).join(" ");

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
      {/* Animated background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sea/40 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sun/30 blur-3xl"
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-10 md:h-[calc(100svh-4rem)] md:min-h-[660px] md:pt-0">
        {/* Full name — first name normal, rest in sun */}
        <h1
          aria-label={site.fullName}
          className="font-display font-extrabold leading-none tracking-[-0.04em] text-[clamp(42px,11vw,160px)] md:absolute md:left-5 md:right-5 md:top-[7%]"
        >
          {firstName.split("").map((ch, i) => (
            <span key={`a-${i}`} aria-hidden="true" className="inline-block overflow-hidden py-[0.04em] align-bottom">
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
          <span aria-hidden="true" className="inline-block">&nbsp;</span>
          {restName.split("").map((ch, i) => (
            <span key={`b-${i}`} aria-hidden="true" className="inline-block overflow-hidden py-[0.04em] align-bottom">
              <motion.span
                className="inline-block text-sun"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.07 * (firstName.length + 1 + i), ease }}
              >
                {ch === " " ? "\u00a0" : ch}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Photo + sun disc */}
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

        {/* Tagline + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease }}
          className="relative z-20 mt-8 pb-14 md:absolute md:bottom-14 md:left-5 md:mt-0 md:max-w-xs md:pb-0"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.5, ease }}
            className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-midnight/20 bg-paper/80 px-3 py-1 text-xs font-medium text-slate backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
            </span>
            <AnimatedText text={tx.heroBadge} />
          </motion.span>

          <p className="text-base leading-relaxed text-slate">
            <AnimatedText text={tx.heroTagline} />
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#karya"
              className="group relative overflow-hidden rounded-full bg-midnight px-5 py-3 text-sm font-semibold text-paper transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-midnight/20"
            >
              <span className="relative z-10">{tx.heroCTA}</span>
              <span className="absolute inset-0 -translate-x-full bg-sun transition-transform duration-300 group-hover:translate-x-0" />
              <span className="absolute inset-0 z-[5] flex items-center justify-center font-semibold text-midnight opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {tx.heroCTA}
              </span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="border-b border-midnight/40 pb-0.5 text-sm font-medium transition-colors hover:border-sun"
            >
              {site.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/** Smooth text swap on language change */
function AnimatedText({ text }) {
  return (
    <motion.span
      key={text}
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {text}
    </motion.span>
  );
}
