import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { experience } from "../data/profile";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { ease } from "./ui/motion";

export default function Experience() {
  return (
    <section id="experience" className="container-x py-28 md:py-36">
      <SectionHeading index="01" label="Experience" title={<>Where I&rsquo;ve <span className="font-serif italic">shipped</span></>}>
        Real client work, built alongside a senior developer and released to production.
      </SectionHeading>

      {experience.map((job) => (
        <div key={job.company} className="grid gap-12 border-t border-white/[0.08] pt-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* company column, stays put while the engagements scroll on large screens */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <span className="label">{job.period}</span>
            <h3 className="mt-4 text-5xl font-medium tracking-tightest sm:text-6xl">{job.company}</h3>
            <p className="mt-2 font-serif text-xl italic text-smoke">
              {job.role}
              {job.formerly && <span className="text-ash"> · formerly {job.formerly}</span>}
            </p>
            <p className="mt-6 max-w-md leading-relaxed text-smoke">{job.about}</p>

            <ul className="mt-8 space-y-3 border-t border-white/[0.08] pt-6">
              {job.team.map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm text-bone/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                  {t}
                </li>
              ))}
            </ul>

            {job.url && (
              <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-2 border-b border-white/20 pb-1 text-sm text-bone transition-colors hover:border-bone"
              >
                {new URL(job.url).host}
                <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </Reveal>

          {/* engagements timeline */}
          <div className="relative">
            <motion.span
              className="absolute left-0 top-0 hidden h-full w-px origin-top bg-white/10 sm:block"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease }}
            />
            <div className="space-y-6 sm:pl-10">
              {job.engagements.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.1}>
                  <article className="group relative rounded-3xl border border-white/[0.08] bg-ink-900 p-6 transition-colors duration-500 hover:border-white/20 sm:p-8">
                    <span className="absolute -left-[44px] top-9 hidden h-[9px] w-[9px] rounded-full border border-bone bg-ink-950 transition-colors duration-500 group-hover:bg-bone sm:block" />
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h4 className="text-2xl font-medium tracking-tight sm:text-3xl">{e.title}</h4>
                      <span className="label">{e.period}</span>
                    </div>
                    {e.subtitle && <p className="mt-1 font-serif text-lg italic text-smoke">{e.subtitle}</p>}

                    <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-smoke">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span className="mt-[11px] h-px w-3 shrink-0 bg-white/30" />
                          {p}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {e.tech.map((t) => (
                          <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-smoke">
                            {t}
                          </span>
                        ))}
                      </div>
                      {e.link && (
                        <a
                          href={e.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/l inline-flex items-center gap-1.5 text-sm text-bone"
                        >
                          Live
                          <FiArrowUpRight className="transition-transform duration-300 group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
