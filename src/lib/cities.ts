/**
 * Saudi cities offered in "Choose Your Area". Centers are the cities' real
 * geographic centers, used only by Near Me to find the closest city in the
 * guide. biasRadius/districts are kept for a future live-data version.
 */
export interface City {
  id: string;
  ar: string;
  en: string;
  center: { lat: number; lng: number };
  biasRadius: number; // meters (Places API max 50,000)
  districts: string[];
}

export const CITIES: City[] = [
  { id: "riyadh", ar: "الرياض", en: "Riyadh", center: { lat: 24.7136, lng: 46.6753 }, biasRadius: 40000,
    districts: ["العليا", "الملقا", "حطين", "النرجس", "الياسمين", "السليمانية", "الورود", "الصحافة", "الربيع", "الملز"] },
  { id: "jeddah", ar: "جدة", en: "Jeddah", center: { lat: 21.5433, lng: 39.1728 }, biasRadius: 35000,
    districts: ["الحمراء", "الروضة", "الشاطئ", "الزهراء", "البساتين", "السلامة", "أبحر الشمالية", "الخالدية", "النعيم", "المحمدية"] },
  { id: "makkah", ar: "مكة المكرمة", en: "Makkah", center: { lat: 21.3891, lng: 39.8579 }, biasRadius: 25000,
    districts: ["العزيزية", "الشوقية", "النسيم", "الزاهر", "العوالي", "الرصيفة"] },
  { id: "madinah", ar: "المدينة المنورة", en: "Madinah", center: { lat: 24.5247, lng: 39.5692 }, biasRadius: 25000,
    districts: ["قباء", "العوالي", "العزيزية", "سلطانة", "الدفاع"] },
  { id: "dammam", ar: "الدمام", en: "Dammam", center: { lat: 26.4207, lng: 50.0888 }, biasRadius: 25000,
    districts: ["الشاطئ", "الفيصلية", "المزروعية", "الريان", "النزهة", "الجلوية"] },
  { id: "khobar", ar: "الخبر", en: "Al Khobar", center: { lat: 26.2172, lng: 50.1971 }, biasRadius: 20000,
    districts: ["العقربية", "الثقبة", "اليرموك", "الخبر الشمالية", "الكورنيش", "الحزام الذهبي"] },
  { id: "abha", ar: "أبها", en: "Abha", center: { lat: 18.2164, lng: 42.5053 }, biasRadius: 20000,
    districts: ["المنسك", "الخالدية", "الموظفين", "شمسان", "السد"] },
  { id: "jazan", ar: "جازان", en: "Jazan", center: { lat: 16.8892, lng: 42.5511 }, biasRadius: 20000,
    districts: ["الشاطئ", "الروضة", "السويس", "المطار"] },
  { id: "taif", ar: "الطائف", en: "Taif", center: { lat: 21.2703, lng: 40.4158 }, biasRadius: 25000,
    districts: ["شهار", "الحوية", "الفيصلية", "الشفا", "الهدا"] },
  { id: "tabuk", ar: "تبوك", en: "Tabuk", center: { lat: 28.3838, lng: 36.555 }, biasRadius: 20000,
    districts: ["المروج", "السليمانية", "الفيصلية", "الورود", "المهرجان"] },
];

export const cityById = (id: string) => CITIES.find((c) => c.id === id);
