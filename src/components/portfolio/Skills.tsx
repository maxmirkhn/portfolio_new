import { skillGroups } from "@/lib/portfolio-data";
import { SectionHeading, Stagger, StaggerItem } from "./motion-primitives";

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Skills"
          title="Technologies I use to build full-stack applications."
          description="A practical stack built through projects, internship experience,
           and continuous hands-on learning."
        />

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <StaggerItem key={group.name}>
              <div className="group surface-card relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/40">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 -top-24 h-40 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "var(--gradient-brand)" }}
                />
                <div className="relative">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold">{group.name}</h3>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{group.note}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border bg-surface-2/60 px-3 py-1.5 text-[12.5px] text-muted-foreground transition-colors duration-300 hover:border-brand/50 hover:text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
