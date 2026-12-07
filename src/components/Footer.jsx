import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import { profile } from "../data/profile";
import LocalTime from "./ui/LocalTime";
import Magnetic from "./ui/Magnetic";

const nav = [
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Stack" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

const elsewhere = [
  { href: profile.socials.github, label: "GitHub" },
  { href: profile.socials.linkedin, label: "LinkedIn" },
  { href: "https://imageresizo.com", label: "ImageResizo" },
];

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["45%", "0%"]);
  const nameOpacity = useTransform(scrollYProgress, [0.2, 1], [0, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/[0.08] bg-ink-900">
      <div className="container-x pt-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_auto]">
          <div>
            <p className="max-w-sm text-2xl font-medium leading-snug tracking-tight">
              Open to internships and fresher roles.{" "}
              <span className="font-serif italic text-smoke">Let&rsquo;s talk.</span>
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-6 inline-flex items-center gap-2 border-b border-white/20 pb-1 text-bone transition-colors hover:border-bone"
            >
              {profile.email}
              <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div>
            <h4 className="label mb-5">Navigate</h4>
            <ul className="space-y-2.5">
              {nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-smoke transition-colors hover:text-bone">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="label mb-5">Elsewhere</h4>
            <ul className="space-y-2.5">
              {elsewhere.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-smoke transition-colors hover:text-bone"
                  >
                    {l.label}
                    <FiArrowUpRight className="opacity-0 transition-opacity group-hover:opacity-100" size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-row items-start justify-between gap-6 md:flex-col md:items-end">
            <div className="md:text-right">
              <h4 className="label mb-5">Local time</h4>
              <LocalTime className="text-smoke" />
            </div>
            <Magnetic strength={0.4}>
              <a
                href="#top"
                aria-label="Back to top"
                className="group grid h-14 w-14 place-items-center rounded-full border border-white/15 text-bone transition-colors duration-300 hover:bg-bone hover:text-ink-950"
              >
                <FiArrowUp className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/[0.08] py-6 text-xs text-ash sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span className="font-mono uppercase tracking-[0.15em]">Designed &amp; built by me · React · Tailwind · Framer Motion</span>
        </div>
      </div>

      {/* oversized signature that rises in as you reach the bottom */}
      <div className="pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <motion.div
          style={{ y: nameY, opacity: nameOpacity }}
          className="text-outline whitespace-nowrap text-center text-[13.2vw] font-semibold leading-[0.78] tracking-tightest"
        >
          Mohd Amir Khan
        </motion.div>
      </div>
    </footer>
  );
}
