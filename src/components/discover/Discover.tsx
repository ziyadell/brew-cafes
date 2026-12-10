"use client";
import { useEffect, useRef } from "react";
import { useBrew } from "@/lib/store";
import { cityById } from "@/lib/cities";
import { fmtDistance, PRIOR_REVIEWS } from "@/lib/ranking";
import { DATA_AS_OF, SHOWN } from "@/data/cafes";
import { preload } from "@/lib/photo";
import { K } from "@/components/ui/K";
import LocationPicker from "./LocationPicker";
import CafeCard from "./CafeCard";
import CoffeeHeart from "./CoffeeHeart";
import RouteLine from "./RouteLine";

const asOf = new Intl.DateTimeFormat("ar-SA-u-ca-gregory", { day: "numeric", month: "long", year: "numeric" }).format(new Date(DATA_AS_OF));

export default function Discover() {
  const { cafes, area } = useBrew();
  const list = cafes; // already ranked by the weighted score

  const city = area ? cityById(area.cityId) : undefined;
  const sectionRef = useRef<HTMLElement>(null);

  // Photos come from Google's servers. Fetch every card's first photo while the
  // visitor is still scrolling toward this section, so a chosen city's cards
  // appear with their photos already in place.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        preload(SHOWN.flatMap((c) => (c.photos?.[0] ? [c.photos[0].src] : [])));
      },
      { rootMargin: "1600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // and the rest of the chosen city's photos right away
  useEffect(() => {
    preload(cafes.flatMap((c) => (c.photos ?? []).slice(1).map((p) => p.src)));
  }, [cafes]);
  const live = area?.kind === "near" && !!area.live;

  return (
    <section id="discover" ref={sectionRef} className="relative z-10 bg-cream pb-28 pt-28 md:pt-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <header className="relative mb-12 grid items-center gap-6 md:mb-16 md:grid-cols-[1fr_auto] lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-10">
          <div>
            <h2 className="text-[2.9rem] font-black leading-[1.25] text-espresso md:text-7xl md:leading-[1.2]">
              <span data-reveal="mask" className="block">
                <K length={2}>مقاهي</K> تستاهل
              </span>
              <span data-reveal="mask" className="block text-deep-matcha" style={{ "--d": 2 } as React.CSSProperties}>
                المشوار
              </span>
            </h2>
            <p data-reveal style={{ "--d": 4 } as React.CSSProperties} className="mt-6 max-w-lg text-lg leading-[1.75] text-espresso">
              جمعناها من تقييمات الناس المنشورة ورتبناها لك. اختر مدينتك أو خلنا نشوف وش حولك
            </p>
          </div>
          <RouteLine />
          <div data-reveal="scale" style={{ "--d": 3 } as React.CSSProperties}>
            <CoffeeHeart />
          </div>
        </header>

        <LocationPicker />

        <div className="my-14" />

        {!area ? (
          <EmptyState />
        ) : (
          <>
            <div data-reveal className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                {live ? (
                  <p className="mb-2 text-sm text-mocha">من خرائط قوقل مباشرة، في دائرة ٦ كم حولك</p>
                ) : (
                  area.kind === "near" && (
                    <p className="mb-2 text-sm text-mocha">
                      أقرب مدينة لك في دليلنا، على بعد قرابة {fmtDistance(area.distance)}
                    </p>
                  )
                )}
                <h3 className="text-3xl font-black text-espresso md:text-4xl">
                  {live ? (
                    <>
                      أفضل المقاهي <span className="text-deep-matcha">حولك</span>
                    </>
                  ) : (
                    <>
                      أفضل مقاهي <span className="text-deep-matcha">{city?.ar}</span>
                    </>
                  )}
                </h3>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((cafe, i) => (
                <div key={cafe.id} data-reveal="card" style={{ "--d": i % 3 + Math.floor(i / 3) } as React.CSSProperties}>
                  <CafeCard cafe={cafe} rank={i + 1} />
                </div>
              ))}
            </div>

            <p data-reveal className="mt-10 max-w-3xl text-sm leading-relaxed text-mocha/80">
              الترتيب بمتوسط موزون: نحسب كل تقييم كأن معه {new Intl.NumberFormat("ar-SA").format(PRIOR_REVIEWS)} تقييمًا زيادة بمتوسط المدينة، عشان ما يتصدر مقهى تقييماته قليلة.
              نعرض أعلى خمسة مقاهي مقيّمة في كل مدينة بس. التقييمات من ١٠ مثل ما تنشرها فورسكوير، وممكن تختلف عن تقييم الخريطة الحين،
              وزر افتحه في الخريطة يوريك التقييم المباشر. آخر تحديث {asOf}
            </p>
          </>
        )}
      </div>
    </section>
  );
}

function EmptyState() {
  return (
    <div className="grid place-items-center py-10 text-center">
      <svg viewBox="0 0 120 120" className="mb-6 h-28 w-28 text-matcha" aria-hidden>
        <path d="M22 28h76L68 66H52L22 28Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M40 74h40M48 82h24l-3 26H51l-3-26Z" fill="none" stroke="#80604B" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="60" cy="72" r="2" fill="#493329" style={{ animation: "drop 1.4s infinite ease-in" }} />
      </svg>
      <p className="text-2xl font-bold text-espresso">اختر مدينة أو اضغط قريب مني</p>
      <p className="mt-2 max-w-md text-mocha">ونوريك أعلى مقاهيها تقييمًا من قائمتنا</p>
    </div>
  );
}
