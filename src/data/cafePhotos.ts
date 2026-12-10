/**
 * Real photos of the cafés, found on public pages (collected on
 * 2026-12-07, each one checked by eye against the café and its city).
 *
 * None of these is openly licensed: every photo belongs to the café or to
 * the publication/photographer named in `credit`, and is shown hotlinked from
 * its source with a link back (`href`), never copied into this project.
 * `permission` is "pending" until the owner agrees in writing.
 *
 * Before the site goes public: ask each owner, mark the ones that agree as
 * "granted", and set SHOW_PENDING_PHOTOS to false so the rest disappear and
 * their cards fall back to the name sign.
 */
import type { CafePhoto } from "@/lib/types";
import { GOOGLE_PHOTOS, SHOW_GOOGLE_PHOTOS } from "./googlePhotos";

export const SHOW_PENDING_PHOTOS = true;

const p = (src: string, credit: string, href: string): CafePhoto => ({ src, credit, href, permission: "pending" });

const ALL: Record<string, CafePhoto[]> = {
  "ruh-camelstep": [
    p("https://images.adsttc.com/media/images/666b/19ff/b38d/4736/4bde/6895/large_jpg/camel-step-coffee-roasters-shop-faris-alosaimi_9.jpg?1718295116", "فارس العصيمي، آرك ديلي", "https://www.archdaily.com/1017684/camel-step-coffee-roasters-shop-faris-alosaimi"),
  ],
  "ruh-idmi": [
    p("https://business.reviewapp.sa/storage/118160/conversions/1723531204_428015471-medium_thumbnail.webp", "ريفيو آب", "https://reviewapp.sa/place/idmi-coffee-roasters"),
  ],
  "ruh-elixir": [
    p("https://cdn.prod.website-files.com/667d9da777b6d30b018b1e4d/67556b2eb7d10a8dbc379e0a_copyright_laurianghinitoiu_bricklab_internaluse-(1-of-52).jpg", "لوريان غينيتويو، بريك لاب", "https://www.brick-lab.com/projects/elixir-bunn-alsikka"),
    p("https://images.adsttc.com/media/images/5e67/aebb/b357/65a1/f300/016b/large_jpg/FOR_DIGITAL_USE_ONLY_002B_Elixir_Bunn_Alhamra_by_Abdulrahman_Bayashout__DSC5761-Edit_No_motion.jpg?1583853233", "عبدالرحمن باياشوت، آرك ديلي", "https://www.archdaily.com/935344/deco-temple-elixir-bunn-coffee-roasters-azaz-architects"),
    p("https://i.ibb.co/bRLtndgs/NKL.jpg", "إكسير بن", "https://elixirbunn.com/en/pages/Branches"),
  ],
  "jed-caffeinelab": [
    p("https://caffeinelab.me/cdn/shop/files/loc87Clip_17_1600x.jpg?v=1717969722", "كافيين لاب", "https://caffeinelab.me/pages/location"),
  ],
  "jed-brew92": [
    p("https://nearfarmag.com/wp-content/uploads/2024/02/brew92-jeddah.jpeg", "مجلة نير آند فار", "https://nearfarmag.com/best-jeddah-cafes-coffee-shops/"),
  ],
  "jed-goodhood": [
    p("https://saudistreets.com/wp-content/uploads/2025/04/20231130_130316.jpg", "سعودي ستريتس", "https://saudistreets.com/2025/04/20/goodhood-is-a-two-storey-playground-for-coffee-lovers-in-jeddah/"),
  ],
  "jed-aitch": [
    p("https://www.jeddahcafe.com/wp-content/uploads/2019/03/52323912_258186715070353_4719870446456986078_n.jpg", "جدة كافيه", "https://www.jeddahcafe.com/2019/aitch-lounge/"),
  ],
  "med-rate": [
    p("https://www.almunawarah.sa/_next/image?url=%2Fimg%2Foracle%2F_processed_%2F0%2F2%2Fcsm__MMS4969_1cdfa11767.webp&w=1920&q=75", "المنوّرة", "https://www.almunawarah.sa/coffee-shops/detail/coffeeshop/rate-cafe"),
  ],
  "med-kiffa": [
    p("https://mzscueexuzagecfkzfdz.supabase.co/storage/v1/object/public/place-images/madinah/cafes/kiffa-cafe-roasters/kiffa-cafe-roasters-madinah-1.jpeg", "ديسكفر الحرمين", "https://discoverharamain.com/venue/kiffa-cafe-roasters-madinah"),
  ],
  "khb-olden": [
    p("https://arabbizhub.com/wp-content/uploads/2024/07/olden.jpg", "عرب بزنس هب", "https://arabbizhub.com/listing/olden/"),
  ],
  "jaz-alhaql": [
    p("https://assets.maestronewsroom.com/media/30f6532d-717b-4366-9158-9c455299fcd9/arabnews-import/2022/09/3422006-2020731488.jpg", "عرب نيوز", "https://www.arabnews.com/node/2155246"),
  ],
  "jaz-cali": [
    p("https://www.icwa.org/wp-content/uploads/2021/02/DK-18-Cali-scaled.jpg", "ديفيد كينر", "https://www.icwa.org/saudi-arabia-coffee-craze/"),
  ],
  "tuu-chemistry": [
    p("https://besteaterys.com/wp-content/uploads/2022/09/IMG_%D9%A2%D9%A0%D9%A2%D9%A2%D9%A0%D9%A9%D9%A2%D9%A0_%D9%A0%D9%A0%D9%A2%D9%A3%D9%A4%D9%A8.jpg", "بست إيتريز", "https://besteaterys.com/%D9%83%D9%8A%D9%85%D8%B3%D8%AA%D8%B1%D9%8A-%D9%83%D8%A7%D9%81%D9%8A%D8%A9-%D8%AA%D8%A8%D9%88%D9%83/"),
  ],
};

/** Google Maps storefront photos first, then the ones found on the web. */
export function photosFor(id: string): CafePhoto[] | undefined {
  const google = SHOW_GOOGLE_PHOTOS ? GOOGLE_PHOTOS[id] ?? [] : [];
  const web = (ALL[id] ?? []).filter((ph) => SHOW_PENDING_PHOTOS || ph.permission === "granted");
  const list = [...google, ...web];
  return list.length ? list : undefined;
}
