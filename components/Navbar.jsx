"use client";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

export default function Navbar() {
  const { lang, toggle } = useLang();
  const tx = t[lang];

  const links = [
    { href: "#tentang", label: tx.navAbout },
    { href: "#karya",   label: tx.navWork },
    { href: "#kontak",  label: tx.navContact },
  ];

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-midnight/15 bg-paper/95 shadow-sm shadow-midnight/5 backdrop-blur-md"
          : "border-midnight/10 bg-paper/85 backdrop-blur"
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a href="#top" className="group flex items-center gap-1">
          <span className="font-display text-lg font-extrabold tracking-tight">
            {site.name.toLowerCase()}
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-sun">.</span>
          <span className="ml-1 hidden font-sans text-xs font-medium text-slate transition-colors group-hover:text-midnight sm:block">
            {site.fullName.split(" ").slice(1).join(" ")}
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-6 text-sm font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-slate transition-colors hover:text-midnight after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-sun after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}

          {/* Language toggle */}
          <li>
            <LangToggle lang={lang} toggle={toggle} />
          </li>

          <li>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={`mailto:${site.email}`}
              className="rounded-full bg-midnight px-4 py-2 text-paper transition-colors hover:bg-sun hover:text-midnight"
            >
              {tx.navCTA}
            </motion.a>
          </li>
        </ul>

        {/* Mobile: lang toggle + hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <LangToggle lang={lang} toggle={toggle} />
          <button
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <motion.i animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} className="block h-0.5 w-6 bg-midnight" />
            <motion.i animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} className="block h-0.5 w-6 bg-midnight" />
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
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.1, 1] }}
            className="overflow-hidden border-t border-midnight/10 bg-paper px-5 md:hidden"
          >
            {links.map((l) => (
              <li key={l.href} className="border-b border-midnight/8">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-2xl font-bold"
                >
                  {l.label}
                  <span className="text-sun text-xl">↗</span>
                </a>
              </li>
            ))}
            <li className="py-5">
              <a
                href={`mailto:${site.email}`}
                onClick={() => setOpen(false)}
                className="block w-full rounded-full bg-midnight py-3 text-center font-semibold text-paper"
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

/** Language toggle pill button */
function LangToggle({ lang, toggle }) {
  return (
    <motion.button
      onClick={toggle}
      whileTap={{ scale: 0.93 }}
      aria-label={`Switch to ${lang === "id" ? "English" : "Indonesian"}`}
      className="relative flex h-8 w-16 items-center rounded-full border border-midnight/20 bg-midnight/5 p-0.5 text-xs font-bold transition-colors hover:border-midnight/40"
    >
      {/* Sliding indicator */}
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className="absolute h-7 w-7 rounded-full bg-midnight shadow-sm"
        style={{ left: lang === "id" ? "2px" : "calc(100% - 30px)" }}
      />
      {/* Labels */}
      <span
        className={`relative z-10 flex-1 text-center transition-colors duration-200 ${
          lang === "id" ? "text-paper" : "text-slate"
        }`}
      >
        ID
      </span>
      <span
        className={`relative z-10 flex-1 text-center transition-colors duration-200 ${
          lang === "en" ? "text-paper" : "text-slate"
        }`}
      >
        EN
      </span>
    </motion.button>
  );
}
