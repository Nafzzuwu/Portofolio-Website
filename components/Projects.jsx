"use client";
import Image from "next/image";
import { projects, site, t } from "@/data/site";
import { useLang } from "@/context/LanguageContext";
import { FadeSwap, Reveal } from "@/components/MotionPrimitives";

function ProjectCard({ project, index, lang, tx }) {
  const linkProps = project.href
    ? { href: project.href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Reveal
      delay={0.1 * index}
      y={28}
      className="group flex flex-col border border-line bg-canvas transition-colors hover:border-ink"
    >
      {/* Visual / Screenshot Slot */}
      <a
        {...linkProps}
        href={project.href || "#karya"}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface"
        aria-label={`${tx.projectsView}: ${project.title}`}
      >
        {project.image ? (
          <>
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/5" />
          </>
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-6 transition-colors duration-300 group-hover:bg-ink group-hover:text-canvas">
            <div className="flex items-start justify-end font-mono text-xs text-muted transition-colors group-hover:text-canvas/60">
              <span>{project.year}</span>
            </div>

            <div className="my-auto">
              <span className="font-display text-4xl font-extrabold tracking-tight opacity-15 transition-opacity group-hover:opacity-25 md:text-5xl">
                {project.title}
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-line pt-3 font-mono text-[11px] text-muted transition-colors group-hover:border-canvas/20 group-hover:text-canvas/70">
              <span>{tx.projectsNoImage}</span>
              <span className="text-accent">↗</span>
            </div>
          </div>
        )}
      </a>

      {/* Metadata & Description */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between font-mono text-xs text-muted">
          <span>{project.year}</span>
          {project.href && (
            <a
              {...linkProps}
              className="inline-flex items-center gap-1 text-ink transition-colors hover:text-accent"
            >
              <span>GitHub</span>
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          )}
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
          {project.href ? (
            <a {...linkProps} className="transition-colors hover:text-accent">
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>

        <FadeSwap
          swapKey={`${project.title}-${lang}`}
          as="p"
          className="mt-2.5 flex-1 text-sm leading-relaxed text-muted"
        >
          {project.description[lang]}
        </FadeSwap>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4">
          {project.tech.map((tech, i) => (
            <span key={tech} className="font-mono text-[11px] uppercase tracking-wider text-muted">
              {tech}
              {i < project.tech.length - 1 && <span className="ml-2 text-line">/</span>}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const { lang } = useLang();
  const tx = t[lang];

  return (
    <section id="karya" className="border-t border-line bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Reveal y={20} className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
          <div>
            <FadeSwap
              swapKey={`projects-label-${lang}`}
              as="p"
              y={2}
              className="font-mono text-xs uppercase tracking-widest text-accent"
            >
              {tx.projectsLabel}
            </FadeSwap>
            <FadeSwap
              swapKey={`projects-heading-${lang}`}
              as="h2"
              y={6}
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink md:text-5xl"
            >
              {tx.projectsHeading}
            </FadeSwap>
          </div>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border border-line bg-surface/60 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
          >
            <FadeSwap swapKey={`projects-gh-${lang}`} y={2}>
              {tx.projectsGithub}
            </FadeSwap>
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} lang={lang} tx={tx} />
          ))}
        </div>
      </div>
    </section>
  );
}
