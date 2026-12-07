import { useEffect, useRef } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { profile, stats } from "../data/profile";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const STATEMENT =
  "I like building things people actually use. I start with the problem, keep the interface quiet, and make sure what ships is fast, secure and easy to maintain. Right now I'm sharpening that craft across React, Next.js, Node.js and AI APIs.";

/** Each word brightens as the paragraph scrolls through the viewport. */
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const from = value > 1000 ? value - 40 : 0;
    const controls = animate(from, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v).toString().padStart(2, "0");
      },
    });
    return () => controls.stop();
  }, [inView, value]);
  return <span ref={ref}>{value > 1000 ? value - 40 : "00"}</span>;
}

export default function About() {
  const para = useRef(null);
  const { scrollYProgress } = useScroll({ target: para, offset: ["start 0.85", "end 0.45"] });
  const words = STATEMENT.split(" ");

  return (
    <section id="about" className="container-x py-28 md:py-36">
      <SectionHeading index="03" label="About" title={<>Developer, <span className="font-serif italic">student</span>, builder</>}>
        {profile.summary}
      </SectionHeading>

      <p ref={para} className="max-w-5xl text-3xl font-medium leading-[1.2] tracking-tight sm:text-4xl md:text-5xl">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </p>

      <div className="mt-20 grid grid-cols-1 border-t border-white/[0.08] sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.1}
            className={`py-8 sm:px-8 ${i > 0 ? "border-t border-white/[0.08] sm:border-l sm:border-t-0" : "sm:pl-0"}`}
          >
            <div className="text-6xl font-medium tabular-nums tracking-tightest md:text-7xl">
              <Counter value={s.value} />
              {s.suffix}
            </div>
            <div className="label mt-3">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
