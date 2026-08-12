import { Briefcase } from "lucide-react";
import { experience } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./motion-primitives";

export function Experience() {
  return (
    <section id="experience" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
  label="Experience"
  title="Experience I've gained by building and shipping."
  description="A mix of internship experience and hands-on development through real projects."
/>

        <div className="mt-14 space-y-5">
          {experience.map((role, i) => (
            <Reveal key={role.role} delay={i * 0.1}>
              <article className="surface-card group grid gap-6 rounded-2xl p-6 transition-all duration-500 hover:border-brand/40 md:grid-cols-[1fr_1.4fr] md:p-8">
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-2/60 text-brand transition-colors group-hover:border-brand/50">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">{role.role}</h3>
                  <p className="mt-1 text-sm text-brand">{role.company}</p>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    {role.period} · {role.location}
                  </p>
                </div>
                <ul className="space-y-3 md:border-l md:border-border md:pl-8">
                  {role.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand/70"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
