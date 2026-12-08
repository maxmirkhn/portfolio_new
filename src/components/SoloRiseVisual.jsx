import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ease } from "./ui/motion";

const QUESTS = [
  { name: "20 push-ups", xp: 20, stat: 0 },
  { name: "Read 10 pages", xp: 30, stat: 1 },
  { name: "1 hour, no phone", xp: 20, stat: 2 },
  { name: "Sketch for 15 min", xp: 20, stat: 3 },
];
const STATS = ["STR", "INT", "DIS", "CRE", "CON"];
const BASE_STATS = [4, 6, 5, 3, 2];
const START_XP = 5; // 5 + 90 from quests = 95, then the Perfect Day bonus tips it into level 2
const PERFECT_BONUS = 10;

/**
 * Illustrative loop of Solo Rise:
 * quests get ticked → "+XP" pops → XP bar fills → Perfect Day → level up.
 */
export default function SoloRiseVisual() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-20%" });
  const [done, setDone] = useState(0); // quests completed
  const [pop, setPop] = useState(null); // index of the quest showing "+XP"

  useEffect(() => {
    if (!inView) return;
    const delay = done === 0 ? 1100 : done < QUESTS.length ? 1250 : 4200;
    const t = setTimeout(() => {
      if (done < QUESTS.length) {
        setPop(done);
        setDone((d) => d + 1);
      } else {
        setPop(null);
        setDone(0);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [inView, done]);

  const earned = QUESTS.slice(0, done).reduce((s, q) => s + q.xp, 0);
  const perfect = done === QUESTS.length;
  const total = START_XP + earned + (perfect ? PERFECT_BONUS : 0);
  const levelUp = total >= 100;
  const level = levelUp ? 2 : 1;
  const xpInLevel = levelUp ? total - 100 : total;
  const stats = BASE_STATS.map(
    (v, i) => v + QUESTS.slice(0, done).filter((q) => q.stat === i).length + (perfect && i === 4 ? 1 : 0),
  );
  const ring = 2 * Math.PI * 17;

  return (
    <div ref={ref} className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-950 text-[11px]">
      {/* window bar */}
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-ash">solo-rise / today</span>
      </div>

      <div className="grid flex-1 grid-cols-[0.95fr_1.05fr]">
        {/* player card */}
        <div className="relative flex min-w-0 flex-col gap-3 border-r border-white/[0.07] p-3">
          <div className="flex items-center gap-2.5">
            <div className="relative h-10 w-10 shrink-0">
              <svg viewBox="0 0 40 40" className="h-10 w-10 -rotate-90">
                <circle cx="20" cy="20" r="17" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2.5" />
                <motion.circle
                  cx="20"
                  cy="20"
                  r="17"
                  fill="none"
                  stroke="#b9f27c"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={ring}
                  animate={{ strokeDashoffset: ring * (1 - xpInLevel / 100) }}
                  transition={{ duration: 0.7, ease }}
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center text-[13px]">⚔︎</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[9px] tracking-[0.18em] text-ash">{levelUp ? "APPRENTICE" : "NOVICE"}</p>
              <p className="text-[12px] font-medium text-bone">Your Hero</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[9px] tracking-[0.18em] text-ash">LEVEL</p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={level}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  className="text-xl font-medium leading-none text-bone"
                >
                  {level}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* xp bar */}
          <div>
            <div className="mb-1 flex justify-between font-mono text-[9px] text-ash">
              <span>XP</span>
              <span className="text-bone/80">{xpInLevel} / 100</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-bone"
                animate={{ width: `${xpInLevel}%` }}
                transition={{ duration: 0.7, ease }}
              />
            </div>
          </div>

          {/* stats */}
          <div className="grid grid-cols-5 gap-1.5">
            {STATS.map((s, i) => (
              <div key={s} className="text-center">
                <div className="flex h-10 items-end justify-center rounded bg-white/[0.04] p-[3px]">
                  <motion.div
                    className="w-full rounded-sm bg-white/30"
                    animate={{ height: `${stats[i] * 11}%` }}
                    transition={{ duration: 0.6, ease }}
                  />
                </div>
                <p className="mt-1 font-mono text-[8px] text-ash">{s}</p>
                <p className="font-mono text-[9px] text-bone/80">{stats[i]}</p>
              </div>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between rounded-md border border-white/[0.08] px-2 py-1.5 font-mono text-[9px]">
            <span className="text-bone/80">streak · {perfect ? 7 : 6}d</span>
            <span className="text-ash">resets 00:00 local</span>
          </div>

          {/* level-up flash */}
          <AnimatePresence>
            {levelUp && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.5 }}
                className="pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 rounded-lg border border-signal/40 bg-ink-950/90 py-3 text-center backdrop-blur"
              >
                <p className="font-mono text-[9px] tracking-[0.25em] text-signal">LEVEL UP</p>
                <p className="mt-0.5 text-lg font-medium text-bone">Level 2</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* quests */}
        <div className="flex min-w-0 flex-col gap-1.5 bg-ink-900 p-3">
          <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-ash">
            <span>Today&rsquo;s quests</span>
            <span className={perfect ? "text-signal" : ""}>
              {done}/{QUESTS.length}
            </span>
          </div>
          {QUESTS.map((q, i) => {
            const checked = i < done;
            return (
              <div
                key={q.name}
                className={`relative flex items-center gap-2 rounded-md border px-2 py-2 transition-colors duration-500 ${
                  checked ? "border-white/[0.06] bg-white/[0.02]" : "border-white/[0.08] bg-ink-850"
                }`}
              >
                <motion.span
                  className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border"
                  animate={{
                    backgroundColor: checked ? "#ededea" : "rgba(0,0,0,0)",
                    borderColor: checked ? "#ededea" : "rgba(255,255,255,0.3)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {checked && <span className="text-[8px] leading-none text-ink-950">✓</span>}
                </motion.span>
                <span className={`flex-1 truncate transition-colors duration-500 ${checked ? "text-ash line-through" : "text-bone/90"}`}>
                  {q.name}
                </span>
                <span className="font-mono text-[9px] text-ash">+{q.xp}</span>

                <AnimatePresence>
                  {pop === i && (
                    <motion.span
                      key={`pop-${i}-${done}`}
                      initial={{ opacity: 0, y: 0 }}
                      animate={{ opacity: [0, 1, 0], y: -18 }}
                      transition={{ duration: 1.1, ease: "easeOut" }}
                      className="pointer-events-none absolute right-2 top-0 font-mono text-[10px] font-medium text-signal"
                    >
                      +{q.xp} XP
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <AnimatePresence>
            {perfect && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease }}
                className="mt-auto flex items-center justify-between rounded-md border border-signal/30 bg-signal/[0.06] px-2 py-1.5 font-mono text-[9px] text-signal"
              >
                <span>Perfect Day</span>
                <span>+{PERFECT_BONUS} XP</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
