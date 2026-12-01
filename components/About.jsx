"use client";
import { skills, site, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";
import { FadeSwap, Reveal } from "@/components/MotionPrimitives";

export default function About() {
  const { lang } = useLang();
  const tx = t[lang];

  return (
    <section id="tentang" className="border-t border-line bg-surface/50">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left heading column */}
          <Reveal className="lg:col-span-5">
            <FadeSwap
              swapKey={`about-label-${lang}`}
              as="p"
              y={2}
              className="font-mono text-xs uppercase tracking-widest text-accent"
            >
              {tx.aboutLabel}
            </FadeSwap>
            <FadeSwap
              swapKey={`about-heading-${lang}`}
              as="h2"
              y={6}
              className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink md:text-4xl"
            >
              {tx.aboutHeading}
            </FadeSwap>
          </Reveal>

          {/* Right bio and structured skills matrix */}
          <Reveal delay={0.12} className="space-y-6 text-base leading-relaxed text-muted lg:col-span-7">
            <FadeSwap swapKey={`about-bio-${lang}`} as="div" className="space-y-4">
              <p>
                {lang === "id" ? "Saya " : "I am "}
                <strong className="font-semibold text-ink">{site.fullName}</strong>, {tx.aboutP1}{" "}
                {site.location}. {tx.aboutP1b}
              </p>
              <p>{tx.aboutP2}</p>
            </FadeSwap>

            <dl className="mt-8 border-t border-line">
              {skills.map((group) => (
                <div
                  key={group.group.id}
                  className="grid gap-3 border-b border-line py-5 sm:grid-cols-[180px_1fr] sm:items-baseline"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink">
                    <FadeSwap swapKey={`skill-${group.group.id}-${lang}`} y={2}>
                      {group.group[lang]}
                    </FadeSwap>
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="border border-line bg-canvas px-3 py-1 font-mono text-xs text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
