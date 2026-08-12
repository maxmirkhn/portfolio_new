import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowDownToLine, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { profile, rotatingSubtitles } from "@/lib/portfolio-data";
import { Magnetic, TextReveal } from "./motion-primitives";

function useRotatingIndex(length: number, interval = 2600) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % length), interval);
    return () => clearInterval(id);
  }, [length, interval]);
  return index;
}

export function Hero() {
  const index = useRotatingIndex(rotatingSubtitles.length);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 60, damping: 22 });
  const springY = useSpring(pointerY, { stiffness: 60, damping: 22 });
  const orbOneX = useTransform(springX, [-1, 1], [-40, 40]);
  const orbOneY = useTransform(springY, [-1, 1], [-30, 30]);
  const orbTwoX = useTransform(springX, [-1, 1], [30, -30]);
  const orbTwoY = useTransform(springY, [-1, 1], [24, -24]);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth - 0.5) * 2);
      pointerY.set((event.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerX, pointerY]);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32"
    >
      {/* Animated, layered background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(70%_60%_at_50%_35%,black,transparent)]" />
        <div className="halo absolute inset-x-0 top-0 h-[70vh]" />
        <motion.div
          style={{ x: orbOneX, y: orbOneY }}
          className="absolute -left-24 top-24 h-[26rem] w-[26rem] rounded-full bg-brand/10 blur-[120px] animate-float-slow"
        />
        <motion.div
          style={{ x: orbTwoX, y: orbTwoY }}
          className="absolute -right-16 bottom-0 h-[24rem] w-[24rem] rounded-full bg-brand-alt/10 blur-[130px] animate-float-slow"
        />
        {[...Array(14)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-brand/40"
            style={{ left: `${(i * 7 + 5) % 96}%`, top: `${(i * 13 + 12) % 88}%` }}
            animate={{ y: [0, -26, 0], opacity: [0.15, 0.6, 0.15] }}
            transition={{
              duration: 6 + (i % 5),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/50 px-3.5 py-1.5 text-xs text-muted-foreground backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5 text-brand" />
          {profile.availability}
        </motion.div>

        <h1 className="mt-7 max-w-5xl text-center font-display text-[clamp(2.2rem,5vw,5.2rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
          <TextReveal text="Mohd  Amir  Khan" delay={0.2} />
        </h1>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="font-mono text-sm uppercase tracking-[0.24em] text-brand"
          >
            Full-Stack Developer
          </motion.p>
          <span aria-hidden="true" className="hidden h-4 w-px bg-border sm:block" />
          <div className="relative h-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm text-muted-foreground sm:text-base"
              >
                {rotatingSubtitles[index]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          {profile.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-[var(--shadow-brand)]"
              style={{ background: "var(--gradient-brand)" }}
            >
              View Projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/50 px-6 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:border-brand"
            >
              <ArrowDownToLine className="h-4 w-4" />
              Download Resume
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-2 py-3.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              Contact Me
              <span className="h-px w-6 bg-brand" />
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-brand" />
            {profile.location}
          </span>
          <span>B.Tech Computer Science Engineering</span>
          <span>Web Development Intern @ DroidNova</span>
        </motion.div>
      </div>
    </section>
  );
}
