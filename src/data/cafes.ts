/**
 * Curated café list — compiled by hand on 2026-12-06 from public sources.
 * No API is called at runtime.
 *
 * Rules followed:
 *  - Every café below appears by name in the cited source.
 *  - `score` / `reviews` are copied from the source (Foursquare, out of 10)
 *    and left empty when the source gave none. Nothing is estimated.
 *  - `name` is the original (Latin) name, used only for the map search link;
 *    `ar` is what the page shows.
 *  - Google Maps is only linked (search URL), never queried.
 */
import type { Cafe, Source } from "@/lib/types";
import { photosFor } from "./cafePhotos";
import { rankCafes } from "@/lib/ranking";

export const DATA_AS_OF = "2026-12-07";

const S = {
  fsqRiyadh: { label: "فورسكوير", url: "https://foursquare.com/s4059002/list/best-specialty-coffee-in-riyadh" },
  platinumRiyadh: { label: "بلاتينوم لِست", url: "https://platinumlist.net/guide/?p=53802" },
  houseOfSaudRiyadh: { label: "هاوس أوف سعود", url: "https://houseofsaud.com/travel/riyadh-cafe-guide/" },
  fsqCaffeineLab: { label: "فورسكوير", url: "https://foursquare.com/caffeine5778235" },
  fsqJeddah: { label: "فورسكوير", url: "https://foursquare.com/ashwaqk2720978/list/specialty-coffee" },
  listmagJeddah: { label: "ليست ماق", url: "https://www.listmag.com/en/eat-drink/casual/best-coffee-shops-in-jeddah" },
  houseOfSaudJeddah: { label: "هاوس أوف سعود", url: "https://houseofsaud.com/jeddah-cafe-guide/" },
  mhJeddah: { label: "قوينق بليسز", url: "https://goingplaces.malaysiaairlines.com/top-cafes-in-jeddah-you-cant-miss/" },
  fsqMakkah: { label: "فورسكوير", url: "https://foursquare.com/nayifa9420957/list/makkah" },
  makkahGuide: { label: "سعودي كوفي كرافترز", url: "https://saudicoffeecrafters.com/?p=3023" },
  fsqMadinah: { label: "فورسكوير", url: "https://foursquare.com/alharbya/list/coffee-madina" },
  listmagMadinah: { label: "ليست ماق", url: "https://www.listmag.com/en/eat-drink/casual/best-cafes-medina-madinah" },
  fsqEast: { label: "فورسكوير", url: "https://foursquare.com/halsalemm/list/dammam--khobar-speciality-coffee-shops" },
  listmagDammam: { label: "ليست ماق", url: "https://www.listmag.com/en/eat-drink/casual/the-best-coffee-shops-in-dammam" },
  fsqAbha: { label: "فورسكوير", url: "https://foursquare.com/a.7006547/list/abha" },
  regencyAbha: { label: "ريجنسي هوليدايز", url: "https://www.regencyholidays.com/blog/best-cafes-in-abha" },
  fsqJazan: { label: "فورسكوير", url: "https://foursquare.com/covespec7720868" },
  fsqAlhaql: { label: "فورسكوير", url: "https://foursquare.com/v/alhaql-coffee--%D9%85%D9%82%D9%87%D9%89-%D8%A7%D9%84%D8%AD%D9%82%D9%84/5f78b20dae7ab84034181b42" },
  fsqCali: { label: "فورسكوير", url: "https://foursquare.com/v/cali-speciality-coffee/5f2c494ed58d4d112cc77856" },
  arabNewsPlant: { label: "عرب نيوز", url: "https://arabnews.com/node/2141226" },
  fsqTaif: { label: "فورسكوير", url: "https://foursquare.com/lamya9671523/list/taif-list" },
  fsqTabuk: { label: "فورسكوير", url: "https://foursquare.com/ssmss223/list/tabuk" },
} satisfies Record<string, Source>;

type Row = [id: string, name: string, ar: string, cityId: string, score: number | null, reviews: number | null, source: Source, note?: string];

const ROWS: Row[] = [
  // Riyadh
  ["ruh-y97", "Y97", "واي ٩٧", "riyadh", 9.6, null, S.fsqRiyadh, "حي الصحافة"],
  ["ruh-flame", "FLAME Specialty Coffee & Roasters", "فليم للقهوة المختصة", "riyadh", 9.5, null, S.fsqRiyadh],
  ["ruh-camelstep", "Camel Step Roasters", "كامل ستب", "riyadh", 9.5, null, S.fsqRiyadh],
  ["ruh-idmi", "IDMI Coffee Roasting Co.", "إدمي للتحميص", "riyadh", 9.4, null, S.fsqRiyadh, "العليا"],
  ["ruh-some", "SOME COFFEE BAR", "سَم كوفي بار", "riyadh", 9.4, null, S.fsqRiyadh],
  ["ruh-elixir", "Elixir Bunn Coffee Roasters", "إليكسير بُن", "riyadh", 9.3, null, S.fsqRiyadh],
  ["ruh-era", "ERA COFFEE", "إيرا كوفي", "riyadh", 9.2, null, S.fsqRiyadh],
  ["ruh-hometown", "Hometown Speciality Coffee", "هوم تاون", "riyadh", 9.0, null, S.fsqRiyadh],
  ["ruh-brew92", "Brew92", "برو ٩٢", "riyadh", null, null, S.platinumRiyadh],
  ["ruh-ulica", "Ulica", "أوليكا", "riyadh", null, null, S.houseOfSaudRiyadh],
  // Jeddah
  ["jed-caffeinelab", "Caffeine Lab", "كافيين لاب", "jeddah", 9.3, 1183, S.fsqCaffeineLab, "حي الزهراء"],
  ["jed-blackpotion", "Black Potion", "بلاك بوشن", "jeddah", 8.9, 132, S.fsqJeddah],
  ["jed-brew92", "Brew92", "برو ٩٢", "jeddah", null, null, S.listmagJeddah],
  ["jed-camelstep", "Camel Step Roasters", "كامل ستب", "jeddah", null, null, S.mhJeddah],
  ["jed-sculpture", "Sculpture Cafe", "سكلبتشر كافيه", "jeddah", null, null, S.houseOfSaudJeddah],
  ["jed-goodhood", "GoodHood", "قود هود", "jeddah", null, null, S.houseOfSaudJeddah],
  ["jed-aitch", "Aitch", "إتش", "jeddah", null, null, S.houseOfSaudJeddah, "حي الزهراء"],
  ["jed-gateway", "Gateway Coffee", "قيتواي كوفي", "jeddah", null, null, S.houseOfSaudJeddah],
  // Makkah
  ["mak-neuron", "NEURON", "نيورون", "makkah", 9.1, null, S.fsqMakkah],
  ["mak-coffeelanguage", "Coffee Language", "كوفي لانقويج", "makkah", 9.1, null, S.fsqMakkah, "حي التخصصي"],
  ["mak-meltin", "Meltin'", "ملتن", "makkah", 9.1, null, S.fsqMakkah],
  ["mak-brew92", "Brew92°", "برو ٩٢", "makkah", 9.0, null, S.fsqMakkah],
  ["mak-barns", "Barns", "بارنز", "makkah", null, null, S.makkahGuide],
  ["mak-dose", "Dose", "دوز", "makkah", null, null, S.makkahGuide],
  // Madinah
  ["med-rate", "Rate Cafe", "ريت كافيه", "madinah", 9.4, null, S.fsqMadinah, "طريق الملك عبدالله"],
  ["med-kiffa", "Kiffa Roasters", "كِفّة للتحميص", "madinah", 9.4, null, S.fsqMadinah],
  ["med-row", "Row Cafe", "رو كافيه", "madinah", 9.3, null, S.fsqMadinah],
  ["med-drops", "Specialty Drops", "سبشلتي دروبس", "madinah", 9.1, null, S.fsqMadinah],
  ["med-soul", "Soul Specialty Coffee", "سول للقهوة المختصة", "madinah", null, null, S.listmagMadinah],
  ["med-8oz", "8Oz Coffee", "٨ أونز", "madinah", null, null, S.listmagMadinah],
  // Dammam
  ["dmm-wacafe", "Wacafe", "وا كافيه", "dammam", 9.5, null, S.fsqEast],
  ["dmm-piccolo", "Piccolo", "بيكولو", "dammam", 9.3, 228, S.fsqEast],
  ["dmm-8oz", "8Oz Speciality Coffee", "٨ أونز", "dammam", 9.1, 590, S.fsqEast],
  ["dmm-dopeamine", "Dopeamine Coffee", "دوبامين", "dammam", null, null, S.listmagDammam],
  // Khobar
  ["khb-olden", "Olden", "أولدن", "khobar", 9.5, 224, S.fsqEast, "البندرية"],
  ["khb-camelstep", "Camel Step Coffee Roasters", "كامل ستب", "khobar", 9.3, 277, S.fsqEast],
  ["khb-specialtybean", "Specialty Bean Cafe", "سبشلتي بين", "khobar", 9.2, 196, S.fsqEast],
  // Abha
  ["ahb-nawat", "Nawat Speciality Coffee", "نواة للقهوة المختصة", "abha", 9.2, 50, S.fsqAbha],
  ["ahb-blackdrop", "القطرة السوداء · Black Drop", "القطرة السوداء", "abha", 9.2, 67, S.fsqAbha],
  ["ahb-once", "ONCE Specialty Coffee", "وانس للقهوة المختصة", "abha", null, null, S.regencyAbha],
  ["ahb-elk", "Elk Café", "إلك كافيه", "abha", null, null, S.regencyAbha],
  // Jazan
  ["jaz-cove", "COVE Specialty Coffee", "كوف للقهوة المختصة", "jazan", 9.2, 250, S.fsqJazan, "حي الشاطئ"],
  ["jaz-alhaql", "Alhaql Coffee", "مقهى الحقل", "jazan", 9.1, null, S.fsqAlhaql],
  ["jaz-cali", "CALi Speciality Coffee", "كالي للقهوة المختصة", "jazan", 8.8, null, S.fsqCali, "حي الروضة"],
  ["jaz-plant", "Plant Cafe", "نبتة كافيه", "jazan", null, null, S.arabNewsPlant, "أبو عريش"],
  // Taif
  ["taf-8oz", "8oz Coffee", "٨ أونز", "taif", 8.9, 53, S.fsqTaif, "طريق الملك خالد"],
  ["taf-merlo", "Merlo", "ميرلو", "taif", 8.8, null, S.fsqTaif, "جبرة"],
  ["taf-mug", "MUG Coffee & Roastery", "مَق للتحميص", "taif", 8.7, null, S.fsqTaif],
  ["taf-ratio", "Ratio ريشيو", "ريشيو", "taif", 8.5, null, S.fsqTaif],
  // Tabuk
  ["tuu-ratio", "RATIO %", "ريشيو", "tabuk", 9.2, 72, S.fsqTabuk],
  ["tuu-toud", "قهوة طود المختصة · Toud", "قهوة طود المختصة", "tabuk", 9.1, null, S.fsqTabuk],
  ["tuu-8oz", "8Oz Speciality Coffee", "٨ أونز", "tabuk", 9.0, 66, S.fsqTabuk],
  ["tuu-chemistry", "CHEMISTRY COFFEE", "كيمستري كوفي", "tabuk", 9.3, 13, S.fsqTabuk],
];

export const CAFES: Cafe[] = ROWS.map(([id, name, ar, cityId, score, reviews, source, note]) => ({
  id, name, ar, cityId, source,
  score: score ?? undefined,
  reviews: reviews ?? undefined,
  note,
  photos: photosFor(id),
}));

/**
 * The guide shows each city's top five only, ranked by the weighted score.
 * Only cafés with a published score are shown; editorial picks stay in the
 * list above for reference but never reach the page.
 */
export const TOP_PER_CITY = 5;
export const SHOWN: Cafe[] = [...new Set(CAFES.map((c) => c.cityId))].flatMap((city) =>
  rankCafes(CAFES.filter((c) => c.cityId === city && c.score != null)).slice(0, TOP_PER_CITY),
);
