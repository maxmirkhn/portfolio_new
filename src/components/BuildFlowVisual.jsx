import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ease } from "./ui/motion";

const PROMPT = "A landing page for a coffee shop with a menu and a booking form";
const FILES = ["App.jsx", "Hero.jsx", "Menu.jsx", "Booking.jsx", "index.css"];

/**
 * A looping, illustrative demo of BuildFlow AI:
 * prompt types out → files are generated → the preview assembles.
 */
export default function BuildFlowVisual() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-20%" });
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState("typing"); // typing → generating → done

  useEffect(() => {
    if (!inView) return;
    let t;
    if (phase === "typing") {
      if (typed < PROMPT.length) t = setTimeout(() => setTyped((n) => n + 1), 32);
      else t = setTimeout(() => setPhase("generating"), 450);
    } else if (phase === "generating") {
      t = setTimeout(() => setPhase("done"), 1600);
    } else {
      t = setTimeout(() => {
        setTyped(0);
        setPhase("typing");
      }, 4200);
    }
    return () => clearTimeout(t);
  }, [inView, typed, phase]);

  const showFiles = phase !== "typing";
  const showPreview = phase === "done";

  return (
    <div ref={ref} className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-950 text-[11px]">
      {/* window bar */}
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-ash">buildflow.ai / new-project</span>
      </div>

      <div className="grid flex-1 grid-cols-[0.9fr_1.1fr]">
        {/* chat side */}
        <div className="flex min-w-0 flex-col gap-3 border-r border-white/[0.07] p-3">
          <div className="ml-auto max-w-[95%] rounded-lg rounded-br-sm bg-bone px-2.5 py-2 leading-snug text-ink-950">
            {PROMPT.slice(0, typed)}
            {phase === "typing" && <span className="animate-blink">▍</span>}
          </div>

          <AnimatePresence>
            {showFiles && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease }}
                className="rounded-lg rounded-bl-sm border border-white/[0.08] bg-ink-850 p-2.5"
              >
                <p className="mb-2 font-mono text-[10px] text-smoke">
                  {phase === "generating" ? "Generating with Gemini…" : `Generated ${FILES.length} files ✓`}
                </p>
                <ul className="space-y-1 font-mono text-[10px]">
                  {FILES.map((f, i) => (
                    <motion.li
                      key={f}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.22 }}
                      className="flex items-center gap-1.5 text-bone/80"
                    >
                      <span className="text-signal">+</span> src/{f}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-auto rounded-md border border-white/[0.08] px-2.5 py-2 font-mono text-[10px] text-ash">
            Describe a change…
          </div>
        </div>

        {/* preview side */}
        <div className="relative min-w-0 bg-ink-900 p-3">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-ash">
            <span>Preview</span>
            <span className={showPreview ? "text-signal" : ""}>{showPreview ? "● live" : "○ idle"}</span>
          </div>
          <AnimatePresence mode="wait">
            {showPreview ? (
              <motion.div
                key="site"
                className="space-y-2"
                initial="hidden"
                animate="show"
                exit={{ opacity: 0 }}
                variants={{ show: { transition: { staggerChildren: 0.12 } } }}
              >
                {[
                  <div key="n" className="flex items-center justify-between">
                    <div className="h-2 w-10 rounded bg-bone/80" />
                    <div className="flex gap-1">
                      <div className="h-1.5 w-5 rounded bg-white/20" />
                      <div className="h-1.5 w-5 rounded bg-white/20" />
                      <div className="h-1.5 w-5 rounded bg-white/20" />
                    </div>
                  </div>,
                  <div key="h" className="rounded-md bg-gradient-to-br from-[#3a2a1f] to-[#1a1410] p-3">
                    <div className="h-2.5 w-3/4 rounded bg-[#f2e6d8]" />
                    <div className="mt-1.5 h-1.5 w-1/2 rounded bg-[#f2e6d8]/50" />
                    <div className="mt-2.5 h-3 w-12 rounded-full bg-[#d9a066]" />
                  </div>,
                  <div key="m" className="grid grid-cols-3 gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="rounded border border-white/[0.08] p-1.5">
                        <div className="h-6 rounded-sm bg-white/[0.07]" />
                        <div className="mt-1 h-1 w-3/4 rounded bg-white/25" />
                      </div>
                    ))}
                  </div>,
                  <div key="b" className="space-y-1 rounded border border-white/[0.08] p-1.5">
                    <div className="h-2 rounded-sm bg-white/[0.07]" />
                    <div className="h-2 rounded-sm bg-white/[0.07]" />
                    <div className="h-2.5 w-1/3 rounded-sm bg-bone/70" />
                  </div>,
                ].map((el, i) => (
                  <motion.div
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
                      show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease } },
                    }}
                  >
                    {el}
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid h-[80%] place-items-center"
              >
                <div className="space-y-1.5 text-center">
                  <div className="mx-auto h-5 w-5 rounded-full border border-dashed border-white/20" />
                  <p className="font-mono text-[10px] text-ash">
                    {phase === "generating" ? "building…" : "waiting for prompt"}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
