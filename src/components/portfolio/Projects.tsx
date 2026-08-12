import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github, Layers, Target, Wrench } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { projects } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./motion-primitives";

type Project = (typeof projects)[number];

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <SectionHeading
        label="Projects"
        title="Things I've built, shipped and learned from."
        description="A selection of projects where I turned ideas into working products 
        a backend systems."
      />

        <div className="mt-14 space-y-8">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={i * 0.06}>
              <article className="surface-card group overflow-hidden rounded-3xl transition-all duration-500 hover:border-brand/40">
                <div className="grid lg:grid-cols-[1.05fr_1fr]">
                  <div className="relative overflow-hidden lg:order-last">
                    <motion.img
                      src={project.image}
                      alt={`${project.name} interface preview`}
                      width={1280}
                      height={800}
                      loading="lazy"
                      className="h-56 w-full object-cover transition-transform duration-[900ms] ease-[var(--ease-premium)] group-hover:scale-[1.06] sm:h-72 lg:h-full"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent"
                    />
                  </div>

                  <div className="p-6 sm:p-9">
                    <div className="flex items-center gap-3">
                      <span className="section-label">{project.kicker}</span>
                      <span className="h-px w-8 bg-border" />
                      <span className="font-mono text-[11px] text-muted-foreground">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {project.tagline}
                    </p>

                    <dl className="mt-6 space-y-4">
                      <div>
                        <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-foreground/70">
                          <Target className="h-3.5 w-3.5 text-brand" /> Problem
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {project.problem}
                        </dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-foreground/70">
                          <Wrench className="h-3.5 w-3.5 text-brand" /> Solution
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {project.solution}
                        </dd>
                      </div>
                    </dl>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-border bg-surface-2/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-[var(--shadow-brand)]"
                        style={{ background: "var(--gradient-brand)" }}
                      >
                        Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      {project.links.github ? (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-brand"
                        >
                          <Github className="h-3.5 w-3.5" /> GitHub
                        </a>
                      ) : null}
                      {project.links.demo ? (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-brand"
                        >
                          {project.links.demoLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-border px-5 py-2.5 text-sm font-medium text-muted-foreground">
                          Coming Soon
                        </span>
                      )}
                      <Link
                        to="/projects/$slug"
                        params={{ slug: project.slug }}
                        className="story-link ml-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        Full page
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[86vh] max-w-2xl overflow-y-auto border-border bg-popover">
          {selected ? (
            <>
              <DialogHeader>
                <span className="section-label">{selected.kicker} · Case study</span>
                <DialogTitle className="font-display text-2xl">{selected.name}</DialogTitle>
                <DialogDescription>{selected.tagline}</DialogDescription>
              </DialogHeader>

              <div className="space-y-6 pt-2 text-sm leading-relaxed">
                <CaseBlock title="Key features">
                  <ul className="space-y-2">
                    {selected.features.map((feature) => (
                      <li key={feature} className="flex gap-2.5 text-muted-foreground">
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand/70"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CaseBlock>
                <CaseBlock title="Architecture">
                  <p className="text-muted-foreground">{selected.architecture}</p>
                </CaseBlock>
                <CaseBlock title="Hardest problem">
                  <p className="text-muted-foreground">{selected.challenge}</p>
                </CaseBlock>
                <CaseBlock title="Result">
                  <p className="text-muted-foreground">{selected.result}</p>
                </CaseBlock>
                <div className="flex flex-wrap gap-2 border-t border-border pt-5">
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-foreground/70">
                    <Layers className="h-3.5 w-3.5 text-brand" /> Stack
                  </span>
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function CaseBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-[11px] font-semibold uppercase tracking-widest text-foreground/70">
        {title}
      </h4>
      <div className="mt-2">{children}</div>
    </div>
  );
}
