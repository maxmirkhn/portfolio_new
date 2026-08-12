import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Github, Layers } from "lucide-react";
import { projects } from "@/lib/portfolio-data";
import { Footer } from "@/components/portfolio/Footer";

function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = findProject(params.slug);
    if (!project) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const project = findProject(params.slug);
    if (!project) {
      return {
        meta: [{ title: "Case study not found" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${project.name} — Case Study | Mohd Amir Khan`;
    return {
      meta: [
        { title },
        { name: "description", content: project.tagline },
        { property: "og:title", content: title },
        { property: "og:description", content: project.tagline },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: project.tagline },
      ],
    };
  },
  notFoundComponent: CaseStudyNotFound,
  component: CaseStudyPage,
});

function CaseStudyNotFound() {
  return (
    <main className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-center justify-center px-5 text-center">
      <h1 className="font-display text-3xl font-semibold">Case study not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        That project page doesn't exist. Browse the projects instead.
      </p>
      <Link
        to="/"
        hash="projects"
        className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground"
        style={{ background: "var(--gradient-brand)" }}
      >
        <ArrowLeft className="h-4 w-4" /> Back to projects
      </Link>
    </main>
  );
}

function CaseStudyPage() {
  const { slug } = Route.useLoaderData();
  const project = findProject(slug);
  if (!project) return <CaseStudyNotFound />;

  return (
    <>
      <main id="main" className="relative">
        <div className="halo pointer-events-none absolute inset-x-0 top-0 h-[50vh]" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8">
          <Link
            to="/"
            hash="projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to projects
          </Link>

          <span className="section-label mt-10 block">{project.kicker} · Case study</span>
          <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05]">
            {project.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {project.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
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
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-[var(--shadow-brand)]"
                style={{ background: "var(--gradient-brand)" }}
              >
                {project.links.demoLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-border px-5 py-2.5 text-sm font-medium text-muted-foreground">
                Coming Soon
              </span>
            )}
          </div>

          <img
            src={project.image}
            alt={`${project.name} interface preview`}
            width={1280}
            height={800}
            loading="lazy"
            className="surface-card mt-12 h-auto w-full rounded-3xl object-cover"
          />

          <div className="mt-14 space-y-10">
            <Block title="Problem">{project.problem}</Block>
            <Block title="Solution">{project.solution}</Block>
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-widest text-foreground/70">
                Key features
              </h2>
              <ul className="mt-3 space-y-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand/70"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <Block title="Architecture">{project.architecture}</Block>
            <Block title="Hardest problem">{project.challenge}</Block>
            <Block title="Result">{project.result}</Block>

            <div className="flex flex-wrap gap-2 border-t border-border pt-8">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-foreground/70">
                <Layers className="h-3.5 w-3.5 text-brand" /> Stack
              </span>
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap gap-3 border-t border-border pt-10">
            <Link
              to="/"
              hash="contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-[var(--shadow-brand)]"
              style={{ background: "var(--gradient-brand)" }}
            >
              Get in touch <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              hash="projects"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold transition-colors hover:border-brand"
            >
              Other projects
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Block({ title, children }: { title: string; children: string }) {
  return (
    <div>
      <h2 className="text-[11px] font-semibold uppercase tracking-widest text-foreground/70">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{children}</p>
    </div>
  );
}
