import { motion } from "framer-motion";
import { skills } from "../data/profile";
import SectionHeading from "./ui/SectionHeading";
import { ease } from "./ui/motion";

export default function Skills() {
  return (
    <section id="skills" className="container-x py-28 md:py-36">
      <SectionHeading index="04" label="Stack" title={<>Tools I <span className="font-serif italic">reach for</span></>}>
        A focused stack I use daily, plus the cloud and tooling it takes to put products online.
      </SectionHeading>

      <div className="border-t border-white/[0.08]">
        {skills.map((s, i) => (
          <motion.div
            key={s.group}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease, delay: i * 0.05 }}
            className="group relative grid gap-4 border-b border-white/[0.08] py-7 md:grid-cols-[80px_240px_1fr] md:items-center"
          >
            {/* hover wash that sweeps in from the left */}
            <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-white/[0.025] transition-transform duration-700 ease-out group-hover:scale-x-100" />
            <span className="label relative">0{i + 1}</span>
            <h3 className="relative text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2">
              {s.group}
            </h3>
            <ul className="relative flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-smoke transition-colors duration-300 hover:border-white/40 hover:text-bone"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
