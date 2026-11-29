"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/data/site";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <section id="kontak" className="bg-midnight text-paper">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <h2 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight md:text-8xl">
          Punya ide?<br />Ayo ngobrol.
        </h2>
        <p className="mt-6 max-w-md text-paper/70">
          Terbuka untuk magang, proyek kolaborasi, atau sekadar bertukar pikiran soal web.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href={`mailto:${site.email}`} className="rounded-full bg-sun px-6 py-3 font-semibold text-midnight transition-transform hover:-translate-y-0.5">
            Kirim email
          </a>
          <button onClick={copy} className="relative rounded-full border border-paper/30 px-6 py-3 font-medium transition-colors hover:border-paper" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "ok" : "idle"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.15 }}
                className="block"
              >
                {copied ? "Email tersalin" : site.email}
              </motion.span>
            </AnimatePresence>
          </button>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="px-2 py-3 font-medium text-paper/80 underline-offset-4 hover:text-paper hover:underline">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
