import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../data/profile";
import SectionHeading from "./ui/SectionHeading";
import BuildFlowVisual from "./BuildFlowVisual";
import SoloRiseVisual from "./SoloRiseVisual";

function BrowserShot({ src, alt, url }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-950">
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-3 truncate font-mono text-[11px] text-ash">{url}</span>
      </div>
      <div className="relative flex-1 overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-left-top grayscale-[35%] transition-all duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
        />
      </div>
    </div>
  );
}

function ProjectCard({ project, index, total, progress }) {
  // Cards further back shrink slightly as the next one slides over them.
  const targetScale = 1 - (total - index - 1) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  const host = project.live ? new URL(project.live).host : `${project.id}.app`;

  return (
    <div className="md:sticky md:top-24">
      <motion.article
        style={{ scale, top: `${index * 18}px` }}
        className="group relative flex origin-top flex-col md:min-h-[600px] overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900 p-5 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.9)] sm:p-7 md:grid md:grid-cols-[1fr_1.15fr] md:gap-10 md:p-10"
      >
        {/* text */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between">
            <span className="label">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            {project.status ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-signal/30 bg-signal/[0.06] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-signal">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" />
                {project.status}
              </span>
            ) : (
              <span className="label">{project.year}</span>
            )}
          </div>

          <h3 className="mt-6 text-4xl font-medium tracking-tightest sm:text-5xl">{project.title}</h3>
          <p className="mt-1 font-serif text-xl italic text-smoke">
            {project.tagline}
            {project.builtAt && <span className="text-ash"> · built at {project.builtAt}</span>}
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-smoke">{project.desc}</p>

          <ul className="mt-5 space-y-2.5 text-sm text-bone/85">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span className="mt-[9px] h-px w-3 shrink-0 bg-white/30" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-smoke">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-2 md:mt-auto">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-ink-950"
              >
                Visit live site
                <FiArrowUpRight className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-bone transition-colors hover:border-white/40"
              >
                <FiGithub /> Source
              </a>
            )}
            {!project.live && !project.github && (
              <span className="text-sm text-ash">
                {project.status ? "Live link coming with launch" : "Walkthrough & code on request"}
              </span>
            )}
          </div>
          {project.note && <p className="mt-3 font-mono text-[11px] text-ash">{project.note}</p>}
        </div>

        {/* visual */}
        <div className="mt-8 h-80 sm:h-96 md:mt-0 md:h-[440px] md:self-center">
          {project.visual === "buildflow" ? (
            <BuildFlowVisual />
          ) : project.visual === "solorise" ? (
            <SoloRiseVisual />
          ) : (
            <BrowserShot src={project.image} alt={`${project.title} screenshot`} url={host} />
          )}
        </div>
      </motion.article>
    </div>
  );
}

export default function Work() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });

  return (
    <section id="work" className="container-x py-28 md:py-36">
      <SectionHeading index="02" label="Selected work" title={<>Things I&rsquo;ve <span className="font-serif italic">built</span></>}>
        Real products, shipped end to end: interface, API, database and deployment.
      </SectionHeading>

      <div ref={container} className="space-y-6 md:space-y-[12vh]">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} total={projects.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
