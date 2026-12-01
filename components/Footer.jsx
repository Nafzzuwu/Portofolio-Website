"use client";
import { site, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";
import { FadeSwap } from "@/components/MotionPrimitives";

export default function Footer() {
  const { lang } = useLang();
  const tx = t[lang];

  return (
    <footer className="bg-ink text-canvas/50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-canvas/15 px-5 py-6 font-mono text-xs md:px-8">
        <span>
          © {new Date().getFullYear()} {site.fullName}
        </span>
        <div className="flex items-center gap-6">
          <span className="hidden sm:inline">{site.location}</span>
          <a href="#top" className="text-canvas/70 transition-colors hover:text-accent">
            <FadeSwap swapKey={`footer-top-${lang}`} y={2}>
              ↑ {tx.footerTop}
            </FadeSwap>
          </a>
        </div>
      </div>
    </footer>
  );
}
