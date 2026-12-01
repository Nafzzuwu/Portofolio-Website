"use client";
import { useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { site, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

export default function Navbar() {
  const { lang, toggle } = useLang();
  const tx = t[lang];

  const links = [
    { href: "#tentang", label: tx.navAbout, num: "01" },
    { href: "#karya", label: tx.navWork, num: "02" },
    { href: "#kontak", label: tx.navContact, num: "03" },
  ];

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-line bg-canvas/95 backdrop-blur-md"
          : "border-line/70 bg-canvas/90 backdrop-blur-sm"
      }`}
    >
      {/* Top reading progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="absolute left-0 right-0 top-0 h-[2px] origin-left bg-accent"
      />

      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8" aria-label="Main navigation">
        {/* Wordmark */}
        <a href="#top" className="font-display text-lg font-extrabold tracking-tight text-ink">
          {site.name.toLowerCase()}
          <span className="text-accent">.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7 text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group inline-flex items-baseline gap-1.5 text-muted transition-colors hover:text-ink"
                >
                  <span className="font-mono text-[10px] text-accent/80">{l.num}</span>
                  <span className="relative">
                    {l.label}
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-ink transition-all duration-300 group-hover:w-full" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="h-4 w-px bg-line" aria-hidden="true" />

          <LangToggle lang={lang} toggle={toggle} />

          <a
            href={`mailto:${site.email}`}
            className="rounded-sm bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-wider text-canvas transition-colors hover:bg-accent"
          >
            {tx.navCTA}
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <LangToggle lang={lang} toggle={toggle} />
          <button
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <motion.i
              animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-6 bg-ink"
            />
            <motion.i
              animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-6 bg-ink"
            />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line bg-canvas px-5 md:hidden"
          >
            {links.map((l) => (
              <li key={l.href} className="border-b border-line">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-2xl font-bold text-ink"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent">{l.num}</span>
                    {l.label}
                  </span>
                  <span className="text-muted">↗</span>
                </a>
              </li>
            ))}
            <li className="py-5">
              <a
                href={`mailto:${site.email}`}
                onClick={() => setOpen(false)}
                className="block w-full rounded-sm bg-ink py-3 text-center text-sm font-semibold uppercase tracking-wider text-canvas"
              >
                {tx.navCTA}
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

function LangToggle({ lang, toggle }) {
  return (
    <button
      onClick={toggle}
      aria-label={`Switch language to ${lang === "id" ? "English" : "Indonesian"}`}
      className="relative flex items-center border border-line bg-surface/60 p-0.5 font-mono text-[11px] font-medium"
    >
      <span
        className={`relative z-10 px-2 py-1 transition-colors duration-200 ${
          lang === "id" ? "text-canvas" : "text-muted hover:text-ink"
        }`}
      >
        ID
        {lang === "id" && (
          <motion.span
            layoutId="lang-indicator"
            transition={{ type: "spring", stiffness: 450, damping: 32 }}
            className="absolute inset-0 -z-10 bg-ink"
          />
        )}
      </span>
      <span
        className={`relative z-10 px-2 py-1 transition-colors duration-200 ${
          lang === "en" ? "text-canvas" : "text-muted hover:text-ink"
        }`}
      >
        EN
        {lang === "en" && (
          <motion.span
            layoutId="lang-indicator"
            transition={{ type: "spring", stiffness: 450, damping: 32 }}
            className="absolute inset-0 -z-10 bg-ink"
          />
        )}
      </span>
    </button>
  );
}
