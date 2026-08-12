import { stats } from "@/lib/portfolio-data";
import { Counter, SectionHeading, Stagger, StaggerItem } from "./motion-primitives";

export function Achievements() {
  return (
    <section id="achievements" className="relative border-t border-border py-24 md:py-32">
      <div aria-hidden="true" className="halo pointer-events-none absolute inset-x-0 top-0 h-64" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Achievements"
          title="Momentum, in numbers."
          description="Consistent building over tutorials — measured by what's deployed and documented."
          align="center"
        />

        <Stagger className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-5">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="surface-card h-full rounded-2xl p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-brand/40">
                <p className="font-display text-4xl font-semibold text-gradient md:text-5xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-xs leading-snug text-muted-foreground">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
