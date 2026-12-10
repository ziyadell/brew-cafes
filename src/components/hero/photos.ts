/**
 * Hero photography — Unsplash License (free for commercial use).
 * Per the Unsplash API guidelines we hotlink images.unsplash.com (keeping `ixid`),
 * credit the photographer + Unsplash, and download events were registered.
 */
export interface HeroPhoto {
  id: string;
  raw: string;
  w: number;
  h: number;
  color: string;
  focus: string; // CSS object-position
  author: string;
  authorAr: string;
  username: string;
  alt: string;
}

export const HERO_PHOTOS: HeroPhoto[] = [
  { id: "G163WX71GFE", raw: "https://images.unsplash.com/photo-1545665613-29394cee622b?ixid=M3wxMTU1NTE5fDB8MXxzZWFyY2h8MXx8VjYwJTIwcG91ciUyMG92ZXIlMjBkcmlwcGVyfGVufDB8fHx8MTc5NjU5NzI3OHww&ixlib=rb-4.1.0", w: 5836, h: 3891, color: "#a6c0c0", focus: "50% 55%", author: "Julien Labelle", authorAr: "جوليان لابيل", username: "julien_labelle_photographie", alt: "قمع تقطير أبيض فوق إبريق زجاجي مع غلاية بعنق طويل" },
  { id: "NddHcv91UVE", raw: "https://images.unsplash.com/photo-1724514075334-221460871abb?ixid=M3wxMTU1NTE5fDB8MXxzZWFyY2h8MTN8fHJvYXN0ZWQlMjBjb2ZmZWUlMjBiZWFucyUyMG1hY3JvfGVufDB8fHx8MTc5NjU5NzI3OHww&ixlib=rb-4.1.0", w: 8160, h: 6120, color: "#260c0c", focus: "50% 50%", author: "Abdul Zukki", authorAr: "عبدول زُكّي", username: "zukkiii_", alt: "حبوب قهوة محمّصة عن قرب" },
  { id: "PUIAoHZzg5Q", raw: "https://images.unsplash.com/photo-1786431851484-97bdfc0bc704?ixid=M3wxMTU1NTE5fDB8MXxzZWFyY2h8MTF8fGdvb3NlbmVjayUyMGtldHRsZSUyMHBvdXJpbmclMjB3YXRlciUyMHBvdXIlMjBvdmVyfGVufDB8fHx8MTc5NjU5NzI3OHww&ixlib=rb-4.1.0", w: 5152, h: 7728, color: "#262626", focus: "50% 45%", author: "Faris Ristiansyah", authorAr: "فارس ريستيانشاه", username: "farisr___", alt: "ماء ساخن يُصبّ في مقطّر زجاجي بفلتر ورقي" },
  { id: "PIRNODAC1WA", raw: "https://images.unsplash.com/photo-1741908494446-23d1550a1bca?ixid=M3wxMTU1NTE5fDB8MXxzZWFyY2h8M3x8VjYwJTIwcG91ciUyMG92ZXIlMjBkcmlwcGVyfGVufDB8fHx8MTc5NjU5NzI3OHww&ixlib=rb-4.1.0", w: 3646, h: 5834, color: "#8c7359", focus: "50% 40%", author: "William Figueroa", authorAr: "ويليام فيغيروا", username: "wifigueroa", alt: "تفتّح القهوة داخل الفلتر أثناء التحضير" },
  { id: "BKfsCuFQ5R8", raw: "https://images.unsplash.com/photo-1522825309746-56b2fadbea4c?ixid=M3wxMTU1NTE5fDB8MXxzZWFyY2h8N3x8Y29mZmVlJTIwZHJpcHBpbmclMjBnbGFzcyUyMHNlcnZlcnxlbnwwfHx8fDE3OTY1OTcyNzh8MA&ixlib=rb-4.1.0", w: 3579, h: 5369, color: "#c0c0d9", focus: "50% 62%", author: "Najib Kalil", authorAr: "نجيب خليل", username: "nkalil", alt: "قطرة قهوة تنزل في الإبريق الزجاجي" },
  { id: "irQsqR3vm8c", raw: "https://images.unsplash.com/photo-1582768772255-7fb8066357ce?ixid=M3wxMTU1NTE5fDB8MXxzZWFyY2h8MXx8Y29mZmVlJTIwZHJpcHBpbmclMjBnbGFzcyUyMHNlcnZlcnxlbnwwfHx8fDE3OTY1OTcyNzh8MA&ixlib=rb-4.1.0", w: 3796, h: 5496, color: "#d9c0c0", focus: "50% 50%", author: "Gerson Cifuentes", authorAr: "جيرسون سيفوينتس", username: "gtk1x", alt: "قهوة تنصبّ من الإبريق في كوب" },
];

const WIDTHS = [960, 1600, 2400, 3200, 3840];

export const photoUrl = (p: HeroPhoto, w: number) => `${p.raw}&w=${w}&q=82&auto=format&fit=max`;
// the same photo already blurred by Unsplash's image server: a soft backdrop with no live CSS blur to repaint on scroll
export const blurUrl = (p: HeroPhoto) => `${p.raw}&w=480&q=60&blur=140&auto=format&fit=max`;
export const photoSrcSet = (p: HeroPhoto) =>
  WIDTHS.filter((w) => w <= p.w).map((w) => `${photoUrl(p, w)} ${w}w`).join(", ");
export const creditUrl = (username: string) => `https://unsplash.com/@${username}?utm_source=brew&utm_medium=referral`;
export const UNSPLASH_URL = "https://unsplash.com/?utm_source=brew&utm_medium=referral";
