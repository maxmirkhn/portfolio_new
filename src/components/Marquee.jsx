import { marquee } from "../data/profile";

/** Infinite, slow-moving strip of the stack. Pauses on hover. */
export default function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="group relative overflow-hidden border-y border-white/[0.08] py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 pr-10 text-2xl font-medium tracking-tight text-ash transition-colors hover:text-bone sm:text-3xl">
            {t}
            <span className="font-serif text-xl italic text-white/20">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
