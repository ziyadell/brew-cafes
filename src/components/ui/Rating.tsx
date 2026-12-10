import type { Cafe } from "@/lib/types";
import { fmtCount, fmtScore } from "@/lib/ranking";

/** Score exactly as the source published it, with the source named. */
export function Score({ cafe }: { cafe: Cafe }) {
  if (cafe.score == null)
    return (
      <span className="inline-flex items-center gap-2 text-sm text-mocha">
        <span className="rounded-full bg-beige px-2.5 py-1 text-xs font-bold text-espresso">ترشيح</span>
        من {cafe.source.label}
      </span>
    );
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2 gap-y-1" aria-label={`التقييم ${cafe.score} من ${cafe.outOf === 5 ? "٥" : "١٠"} على ${cafe.source.label}`}>
      <span className="text-2xl font-black text-espresso">{fmtScore(cafe.score)}</span>
      <span className="text-sm text-mocha">من {cafe.outOf === 5 ? "٥" : "١٠"}</span>
      <span className="text-xs text-mocha/80">
        · {cafe.source.label}
        {cafe.reviews != null && <> · {fmtCount(cafe.reviews)} تقييم</>}
      </span>
    </span>
  );
}
