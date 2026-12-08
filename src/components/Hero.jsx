import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import { profile } from "../data/profile";
import { ease } from "./ui/motion";
import Magnetic from "./ui/Magnetic";
import LocalTime from "./ui/LocalTime";

/** Splits a word into letters that rise out of a mask one after another. */
function MaskedWord({ text, delay = 0, className = "" }) {
  return (
    <span className={`inline-flex overflow-hidden pb-[0.08em] ${className}`} aria-hidden="true">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1, ease, delay: delay + i * 0.035 }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

const WORDS = [
  "products people use.",
  "interfaces that feel fast.",
  "APIs that stay secure.",
  "tools that respect privacy.",
  "websites, written by AI.",
];

/** Cycles through phrases, each one rolling up out of a mask. */
function RotatingWords() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex overflow-hidden whitespace-nowrap pb-[0.12em] align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={WORDS[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.55, ease }}
          className="inline-block font-serif italic text-bone"
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const ref = useRef(null);

  // cursor spotlight over the grid
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${sx}px ${sy}px, rgba(237,237,234,0.07), transparent 70%)`;
  const gridMask = useMotionTemplate`radial-gradient(360px circle at ${sx}px ${sy}px, black, transparent 75%)`;

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  // gentle parallax as the hero scrolls away
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* faint static grid + brighter grid revealed under the cursor */}
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <motion.div
        className="grid-bg-strong pointer-events-none absolute inset-0 hidden md:block"
        style={{ maskImage: gridMask, WebkitMaskImage: gridMask }}
      />
      <motion.div className="pointer-events-none absolute inset-0 hidden md:block" style={{ background: spotlight }} />

      <motion.div style={{ opacity: fade }} className="container-x relative flex flex-1 flex-col pb-10 pt-32 md:pt-40">
        {/* meta row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-bone">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            {profile.status}
          </span>
          <span className="label hidden sm:block">
            {profile.location} · <LocalTime />
          </span>
        </motion.div>

        {/* name */}
        <motion.h1
          style={{ y: nameY }}
          className="mt-auto pt-12"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.25 }}
            className="mb-4 block font-serif text-2xl italic text-smoke sm:text-3xl"
          >
            Hey, I&rsquo;m
          </motion.span>
          <span className="sr-only">{profile.name}</span>
          <span className="flex flex-wrap gap-x-[0.22em] text-[15vw] font-medium leading-[0.9] tracking-tightest sm:text-[11vw] lg:text-[8.5rem]">
            <MaskedWord text="Mohd" delay={0.35} />
            <MaskedWord text="Amir" delay={0.5} />
            <MaskedWord text="Khan" delay={0.65} />
          </span>
        </motion.h1>

        {/* rotating line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1 }}
          className="mt-8 max-w-4xl text-2xl leading-tight tracking-tight text-smoke sm:text-4xl md:text-[2.75rem]"
        >
          I write code that turns ideas into <RotatingWords />
        </motion.p>

        {/* now-building + CTAs */}
        <div className="mt-12 grid gap-8 border-t border-white/[0.08] pt-8 md:grid-cols-[1.4fr_1fr] md:items-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.2 }}
            className="flex items-start gap-3 font-mono text-[13px] leading-relaxed text-smoke"
          >
            <span className="text-bone">~/now</span>
            <span>
              just shipped <span className="text-bone">BuildFlow AI</span>, an AI website builder, and{" "}
              <span className="text-bone">Solo Rise</span>, a habit tracker that plays like an RPG. Both are live
              below
              <span className="ml-1 inline-block h-[1.05em] w-[0.55em] translate-y-[2px] animate-blink bg-bone" />
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.35 }}
            className="flex flex-wrap items-center gap-3 md:justify-end"
          >
            <Magnetic>
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-bone px-6 py-3.5 text-sm font-medium text-ink-950 transition-transform duration-300 hover:scale-[1.03]"
              >
                See my work
                <FiArrowDownRight className="transition-transform duration-300 group-hover:rotate-[-45deg]" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm text-bone transition-colors duration-300 hover:border-white/40"
              >
                GitHub
                <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
