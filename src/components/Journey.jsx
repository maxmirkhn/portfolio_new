import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FiAward } from "react-icons/fi";
import { certifications, education } from "../data/profile";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Journey() {
  const line = useRef(null);
  const { scrollYProgress } = useScroll({ target: line, offset: ["start 0.8", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="journey" className="container-x py-28 md:py-36">
      <SectionHeading index="05" label="Journey" title={<>Learning, <span className="font-serif italic">on record</span></>}>
        Formal education alongside the certifications I&rsquo;ve earned while building.
      </SectionHeading>

      <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        {/* education timeline */}
        <div>
          <h3 className="label mb-8 text-bone">Education</h3>
          <div ref={line} className="relative pl-8">
            <span className="absolute left-[3px] top-2 bottom-2 w-px bg-white/10" />
            <motion.span
              style={{ scaleY: fill }}
              className="absolute left-[3px] top-2 bottom-2 w-px origin-top bg-bone"
            />
            <div className="space-y-12">
              {education.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.08} className="relative">
                  <span className="absolute -left-8 top-2 h-[7px] w-[7px] rounded-full border border-bone bg-ink-950" />
                  <span className="label">{e.date}</span>
                  <h4 className="mt-2 text-2xl font-medium tracking-tight">{e.title}</h4>
                  <p className="mt-1 text-smoke">{e.place}</p>
                  {e.meta && <p className="mt-1 font-serif text-lg italic text-smoke">{e.meta}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* certifications */}
        <div>
          <h3 className="label mb-8 text-bone">Certifications</h3>
          <div className="space-y-3">
            {certifications.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="group flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-ink-900 p-5 transition-colors duration-500 hover:border-white/20 hover:bg-ink-850">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-smoke transition-colors duration-500 group-hover:border-bone group-hover:text-bone">
                    <FiAward />
                  </span>
                  <div className="flex-1">
                    <p className="font-medium leading-snug">{c.title}</p>
                    <p className="mt-0.5 text-sm text-smoke">{c.issuer}</p>
                  </div>
                  <span className="label whitespace-nowrap pt-1">{c.date}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
