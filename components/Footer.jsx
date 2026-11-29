"use client";
import { motion } from "framer-motion";
import { site, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

export default function Footer() {
  const { lang } = useLang();
  const tx = t[lang];

  return (
    <footer className="bg-midnight text-paper/50">
      <div className="mx-auto max-w-6xl px-5 py-8 border-t border-paper/10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-paper/80">
              {site.name.toLowerCase()}<span className="text-sun">.</span>
            </span>
            <span className="text-paper/30">|</span>
            <span>© {new Date().getFullYear()} {site.fullName}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-paper">
              GitHub
            </a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-paper">
              Instagram
            </a>
            <a href={site.tiktok} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-paper">
              TikTok
            </a>
            <motion.span
              key={tx.footerBuilt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="text-paper/30 hidden sm:inline"
            >
              {tx.footerBuilt}
            </motion.span>
          </div>
        </div>
      </div>
    </footer>
  );
}
