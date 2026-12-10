"use client";
import { CITIES } from "@/lib/cities";
import { useBrew } from "@/lib/store";
import { LocateIcon, PinIcon } from "@/components/ui/Icons";
import { BrewLoader } from "@/components/ui/BrewLoader";
import { K } from "@/components/ui/K";

export default function LocationPicker() {
  const { area, status, nearMe, chooseCity } = useBrew();
  const cityId = area?.cityId ?? null;

  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
      {/* A. Choose your area */}
      <div id="choose-area" data-reveal className="rounded-[28px] bg-beige/70 p-6 md:p-8">
        <h3 className="mb-6 text-2xl font-bold text-espresso"><K>اختر مدينتك</K></h3>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="المدينة">
          {CITIES.map((c) => {
            const on = c.id === cityId;
            return (
              <button
                key={c.id}
                role="radio"
                aria-checked={on}
                onClick={() => chooseCity(c.id)}
                className={`rounded-full border px-4 py-2.5 text-[15px] transition duration-300 ease-brew ${
                  on ? "border-deep-matcha bg-deep-matcha text-cream" : "border-espresso/15 text-espresso hover:border-matcha hover:bg-sage/30"
                }`}
              >
                {c.ar}
              </button>
            );
          })}
        </div>

      </div>

      {/* B. Near me */}
      <div data-reveal style={{ "--d": 2 } as React.CSSProperties} className="relative overflow-hidden rounded-[28px] bg-deep-matcha p-6 text-cream md:p-8">
        <h3 className="mb-6 text-2xl font-bold"><K>حولك</K> الحين</h3>
        <p className="mb-6 max-w-xs text-[15px] leading-relaxed text-cream/75">
          نطلب موقعك مرة وحدة بس لما تضغط، عشان نوريك أعلى المقاهي تقييمًا حولك. ما نحفظه، ويروح لخرائط قوقل بس عشان البحث
        </p>
        <button
          onClick={nearMe}
          disabled={status === "locating"}
          className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-cream px-6 py-4 text-lg font-bold text-deep-matcha transition duration-300 ease-brew hover:bg-beige disabled:opacity-80"
        >
          <span className="relative grid size-6 place-items-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-matcha/40 [animation-duration:2.4s]" />
            <LocateIcon className="relative size-6" />
          </span>
          قريب مني
        </button>

      </div>

      <StatusLine />
    </div>
  );
}

function StatusLine() {
  const { status } = useBrew();
  if (status === "idle" || status === "done") return null;
  return (
    <div className="lg:col-span-2">
      {status === "locating" && <BrewLoader label="نحدد موقعك…" />}
      {(status === "denied" || status === "geo-error") && (
        <Notice
          title={status === "denied" ? "ما وصلنا إذن الموقع" : "ما قدرنا نحدد موقعك"}
          body={
            status === "denied"
              ? "ولا يهمك، اختر مدينتك بنفسك. وإذا تبي «قريب مني» بعدين، فعّل الموقع من إعدادات المتصفح"
              : "تأكد إن خدمة الموقع شغالة في جهازك، أو اختر مدينتك بنفسك"
          }
        />
      )}
    </div>
  );
}

function Notice({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex items-start gap-4 rounded-3xl border border-mocha/20 bg-beige/50 p-5">
      <PinIcon className="mt-0.5 size-6 shrink-0 text-mocha" />
      <div className="flex-1">
        <p className="font-bold text-espresso">{title}</p>
        <p className="mt-1 text-[15px] leading-relaxed text-mocha">{body}</p>
      </div>
      <button
        onClick={() => document.getElementById("choose-area")?.scrollIntoView({ behavior: "smooth", block: "center" })}
        className="shrink-0 rounded-full border border-espresso/20 px-4 py-2 text-sm text-espresso hover:border-matcha"
      >
        أختار بنفسي
      </button>
    </div>
  );
}
