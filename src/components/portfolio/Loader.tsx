import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 1250;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setProgress(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onDone();
        }, 220);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="halo pointer-events-none absolute inset-0 opacity-70" />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative text-center"
          >
            <p className="font-display text-sm tracking-[0.42em] text-muted-foreground">
              MOHD AMIR KHAN
            </p>
            <p className="mt-3 font-display text-2xl font-semibold text-gradient">
              Full-Stack Developer
            </p>
            <div className="mx-auto mt-8 h-px w-56 overflow-hidden bg-border">
              <motion.div
                className="h-full"
                style={{
                  width: `${progress}%`,
                  background: "var(--gradient-brand)",
                }}
              />
            </div>
            <p className="mt-4 font-mono text-xs text-muted-foreground">{progress}%</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
