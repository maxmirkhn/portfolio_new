import { motion } from "framer-motion";
import { ease } from "./motion";

/** "(02) ──── Selected work" style heading with a line that draws in. */
export default function SectionHeading({ index, label, title, children }) {
  return (
    <div className="mb-14 md:mb-20">
      <div className="flex items-center gap-4">
        <span className="label text-bone">({index})</span>
        <motion.span
          className="h-px flex-1 origin-left bg-white/10"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
        />
        <span className="label">{label}</span>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
        <motion.h2
          className="text-4xl font-medium leading-[1.02] tracking-tightest sm:text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
        >
          {title}
        </motion.h2>
        {children && (
          <motion.p
            className="max-w-md text-base leading-relaxed text-smoke md:justify-self-end"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
          >
            {children}
          </motion.p>
        )}
      </div>
    </div>
  );
}
