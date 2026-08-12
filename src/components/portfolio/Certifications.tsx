import { ExternalLink } from "lucide-react";
import { certifications } from "@/lib/portfolio-data";
import { SectionHeading, Stagger, StaggerItem } from "./motion-primitives";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative border-t border-border py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Certifications"
          title="Proof of what I've learned."
          description="A collection of certifications I've earned while building my skills across cloud, software engineering, React and AI."
        />

        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {certifications.map((cert) => (
            <StaggerItem key={cert.name}>
              <article className="surface-card group flex h-full flex-col rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/40">
                <div className="flex items-center justify-between">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface-2/60 font-display text-sm font-bold text-brand transition-colors group-hover:border-brand/50"
                    aria-hidden="true"
                  >
                    {cert.mark}
                  </span>

                  <span className="font-mono text-[11px] text-muted-foreground">
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-semibold leading-snug">
                  {cert.name}
                </h3>

                <p className="mt-1 text-sm text-brand">
                  {cert.issuer}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {cert.detail}
                </p>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  View credential
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}