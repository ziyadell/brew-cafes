/**
 * "ترند" order — an editorial guess at which cafés people are talking about
 * right now (new branches, busy socials, newer openings). It is NOT a
 * published number and is labelled as our pick on the page. Cafés missing
 * from a city's list keep their top-rated order after the listed ones.
 */
export const TRENDING: Record<string, string[]> = {
  riyadh: ["ruh-some", "ruh-camelstep", "ruh-flame", "ruh-idmi", "ruh-y97"],
  jeddah: ["jed-sculpture", "jed-brew92", "jed-camelstep", "jed-caffeinelab", "jed-blackpotion"],
  makkah: ["mak-meltin", "mak-brew92", "mak-neuron", "mak-barns", "mak-coffeelanguage"],
  madinah: ["med-kiffa", "med-soul", "med-row", "med-rate", "med-drops"],
  dammam: ["dmm-dopeamine", "dmm-wacafe", "dmm-8oz", "dmm-piccolo"],
  khobar: ["khb-camelstep", "khb-specialtybean", "khb-olden"],
  abha: ["ahb-once", "ahb-blackdrop", "ahb-elk", "ahb-nawat"],
  jazan: ["jaz-plant", "jaz-cove"],
  taif: ["taf-mug", "taf-ratio", "taf-8oz", "taf-merlo"],
  tabuk: ["tuu-toud", "tuu-8oz", "tuu-chemistry", "tuu-ratio"],
};

export function trendOrder<T extends { id: string; cityId: string }>(cafes: T[]): T[] {
  return cafes
    .map((c, i) => {
      const at = TRENDING[c.cityId]?.indexOf(c.id) ?? -1;
      return { c, k: at === -1 ? 100 + i : at };
    })
    .sort((a, b) => a.k - b.k)
    .map((x) => x.c);
}
