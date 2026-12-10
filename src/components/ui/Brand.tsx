/**
 * The name in both scripts, one colour, one weight, on one baseline.
 * Measured in Thmanyah Sans Black: the Arabic letters rise 0.50em above the
 * baseline and Latin capitals 0.70em, so BREW is set at 0.714em: its caps
 * match the Arabic letters' height. Both BREW and the hairline then drop
 * 0.09em so they sit on the optical middle of بـرو, whose descenders pull
 * its weight below the baseline. Everything scales from the wrapper's
 * font-size, so the alignment holds at every size.
 */
const SIZES = {
  sm: "text-[26px] md:text-[29px]",
  xl: "text-[60px] md:text-[100px]",
} as const;

export default function Brand({ size = "sm", tone = "dark" }: { size?: keyof typeof SIZES; tone?: "dark" | "light" }) {
  const ink = tone === "dark" ? "text-espresso" : "text-cream";
  return (
    <span className={`inline-flex items-baseline gap-[0.3em] font-black leading-none ${SIZES[size]} ${ink}`}>
      <span>بـرو</span>
      <span aria-hidden className="inline-block h-[0.5em] w-px translate-y-[0.09em] self-baseline bg-current opacity-30" />
      <span dir="ltr" lang="en" className="inline-block translate-y-[0.126em] text-[0.714em] tracking-[0.04em]">
        BREW
      </span>
    </span>
  );
}
