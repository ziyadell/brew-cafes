/**
 * Card-sized photo URLs. Google's photo links take a width suffix (=w1200);
 * cards are at most ~430px wide, so 720px covers sharp 2x screens at a
 * fraction of the bytes. Other hosts are returned as they are.
 */
export const CARD_W = 720;
export function sized(src: string, w = CARD_W) {
  return /googleusercontent\.com/.test(src) ? src.replace(/=(s\d+-)?w\d+[^/]*$/, `=w${w}`) : src;
}

/** Warm the browser cache so cards show their photo the moment they appear. */
export function preload(srcs: string[]) {
  for (const s of srcs) {
    const img = new Image();
    img.referrerPolicy = "no-referrer";
    img.decoding = "async";
    img.src = sized(s);
  }
}
