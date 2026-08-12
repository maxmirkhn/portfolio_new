import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { timeline } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./motion-primitives";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="about" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          label="About"
          title="A developer shaped by curiosity, projects, and real-world experience."
          description="I started with the basics of web development and gradually moved into full-stack
           development by building projects,  learning from mistakes,and working with real technologies. 
           Here's a look at the journey so far."
        />

        <div ref={ref} className="relative mt-16 md:mt-20">
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-2 h-full w-px bg-border md:left-1/2"
          />
          <motion.div
            aria-hidden="true"
            style={{ height, background: "var(--gradient-brand)" }}
            className="absolute left-[7px] top-2 w-px md:left-1/2"
          />

          <ol className="space-y-10 md:space-y-0">
            {timeline.map((item, i) => (
              <li
                key={item.title}
                className="relative pl-10 md:grid md:grid-cols-2 md:gap-14 md:pl-0"
              >
                <Reveal
                  className={
                    i % 2 === 0
                      ? "md:pb-16 md:pr-2 md:text-right"
                      : "md:col-start-2 md:pb-16 md:pl-2"
                  }
                >
                  <div className="group surface-card rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand/40">
                    <div
                      className={`flex items-center gap-3 ${i % 2 === 0 ? "md:justify-end" : ""}`}
                    >
                      <span className="section-label">{item.tag}</span>
                      <span className="text-[11px] text-muted-foreground">{item.period}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-6 grid h-[15px] w-[15px] place-items-center rounded-full border border-brand/50 bg-background md:left-1/2 md:-translate-x-1/2"
                >
                  <span className="h-[5px] w-[5px] rounded-full bg-brand" />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
