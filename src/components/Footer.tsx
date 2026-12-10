import type React from "react";
import Brand from "./ui/Brand";

const LINKS = [
  {
    label: "لينكدإن",
    handle: "ziyad-jammah",
    href: "https://www.linkedin.com/in/ziyad-jammah-008a28263",
    icon: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5.03c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V21h-4V9.75Z" />,
  },
  {
    label: "GitHub",
    handle: "ziyadell",
    href: "https://github.com/ziyadell",
    icon: <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.38.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />,
  },
  {
    label: "X",
    handle: "@ziyadles",
    href: "https://x.com/ziyadles",
    icon: <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.73H5.58l11.09 14.44Z" />,
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 bg-deep-matcha text-cream">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-12 pt-16 md:grid-cols-[1.2fr_1fr] md:px-10 md:pt-20">
        <div>
          <div data-reveal="mask">
            <Brand size="xl" tone="light" />
          </div>
          <p data-reveal style={{ "--d": 2 } as React.CSSProperties} className="mt-10 max-w-md leading-[1.8] text-cream/80">
            من أول حبة لين أقرب كوب يستاهل. التقييمات منشورة في فورسكوير، وصور المقاهي من خرائط قوقل باسم مصورها
          </p>
          <p data-reveal style={{ "--d": 3 } as React.CSSProperties} className="mt-8 text-lg">
            <span className="text-sage">تصميم وتطوير: </span>
            <span className="font-bold">زياد جماح</span>
          </p>
        </div>

        <div>
          <p data-reveal className="text-lg font-bold">تواصل معي</p>
          <ul className="mt-4 grid gap-3">
            {LINKS.map((l, i) => (
              <li key={l.href} data-reveal style={{ "--d": 1 + i } as React.CSSProperties}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${l.label}: ${l.handle}`}
                  className="group flex items-center gap-4 rounded-2xl border border-cream/15 px-4 py-3 transition duration-300 ease-brew hover:border-cream/40 hover:bg-cream/[.06]"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-deep-matcha transition duration-300 ease-brew group-hover:bg-sage">
                    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
                      {l.icon}
                    </svg>
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="font-bold">{l.label}</span>
                    <span dir="ltr" className="truncate text-end text-sm text-cream/60">
                      {l.handle}
                    </span>
                  </span>
                  <span aria-hidden className="text-cream/40 transition duration-300 ease-brew group-hover:-translate-x-1 group-hover:text-cream">
                    ←
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] border-t border-cream/10 px-5 py-7 md:px-10">
        <p className="text-[15px] leading-[1.8] text-cream/85">تم تطوير هذا المشروع ضمن المشاركة في هاكاثون نمكّن للذكاء الاصطناعي ٢٠٢٦</p>
        <div className="mt-3 flex flex-col gap-1 text-xs leading-[1.8] text-cream/50 md:flex-row md:justify-between md:gap-6">
          <span>حبوب القهوة من أنسبلاش: إنجين أكيورت، روشان رافي، ماريا كوفاليتس، موكب قرافيكس</span>
          <span className="shrink-0">© ٢٠٢٦ جميع الحقوق محفوظة</span>
        </div>
      </div>
    </footer>
  );
}
