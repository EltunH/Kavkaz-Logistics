import {
  Truck,
  TrainFront,
  Ship,
  Boxes,
  FileCheck2,
  ShieldCheck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

export const navLinks = [
  { label: "Xidmətlər", href: "/#services" },
  { label: "Kalkulyator", href: "/#calculator" },
  { label: "Anbarlar", href: "/#warehouses" },
  { label: "Yükümü izlə", href: "/track" },
] as const;

export const langs = ["AZ", "EN", "RU", "ZH"] as const;
export type Lang = (typeof langs)[number];

/* ---------------- Hero (matches the live site) ---------------- */
export const hero = {
  eyebrow: "ŞİRKƏT HAQQINDA",
  heading: "Çindən Azərbaycana ixtisaslaşmış logistika tərəfdaşı",
  paragraph:
    "KAVKAZ Logistics — Çindən Azərbaycana yükdaşıma üzrə ixtisaslaşmış etibarlı logistika şirkətidir.",
  cta: "İndi qiymət al",
  chipTop: "ÇİNDƏ AKTİV",
  chipMain: "4 əsas anbar",
  image: "/hero.png",
  points: [
    { title: "Ekspress qruplaşdırma", text: "Yükləri Çin anbarımızda birləşdirib birbaşa Bakıya çatdırırıq" },
    { title: "Tam əhatəli xidmət", text: "Yol, dəmir yolu, dəniz nəqliyyatı və qruplaşdırılmış yük xidmətləri" },
    { title: "Gömrük dəstəyi", text: "Sənəd hazırlama, HS kod, gömrük rəsmiləşdirilməsi üzrə tam dəstək" },
  ],
};

/* ---------------- Stats ---------------- */
export type Stat =
  | { kind: "count"; value: number; prefix?: string; suffix?: string; label: string }
  | { kind: "static"; display: string; label: string };

export const stats: Stat[] = [
  { kind: "count", value: 10000, suffix: "+", label: "Uğurlu daşıma" },
  { kind: "static", display: "18–20", label: "Günlük tranzit" },
  { kind: "count", value: 4, suffix: "+", label: "Çində anbar" },
  { kind: "count", value: 40, suffix: "%", label: "Qədər qənaət" },
  { kind: "static", display: "24/7", label: "Dəstək" },
];

/* ---------------- Services ---------------- */
export const services: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: Truck, title: "Avtomobil daşımaları", text: "Ekspres konsolidasiya və FTL, qapıdan-qapıya çatdırılma." },
  { Icon: TrainFront, title: "Dəmiryolu daşımaları", text: "Böyük həcmlər üçün sabit və proqnozlaşdırılan tranzit." },
  { Icon: Ship, title: "Dəniz daşımaları", text: "FCL və LCL — iri yüklər üçün sərfəli həll." },
  { Icon: Boxes, title: "Qruplaşdırma", text: "Çin anbarlarında kiçik yüklərin birləşdirilməsi, 30–40% qənaət." },
  { Icon: FileCheck2, title: "Gömrük və logistika", text: "HS kodlar, invoyslar, sertifikatlar və sərhəd prosedurları." },
  { Icon: ShieldCheck, title: "Təhlükəsiz çatdırılma", text: "Standart TIR/CMR sığorta və 24/7 dəstək." },
];

/* ---------------- Warehouses (live-site data) ---------------- */
export const warehouses: {
  city: string;
  sub: string;
  specialty: string;
  area: string;
  transit: string;
  img: string;
}[] = [
  { city: "Yiwu", sub: "Zhejiang · 义乌", specialty: "Pərakəndə", area: "3 200 m²", transit: "18–20", img: "/wh-yiwu.jpg" },
  { city: "Foshan", sub: "Guangdong · 佛山", specialty: "Mebel", area: "2 800 m²", transit: "19–22", img: "/wh-foshan.jpg" },
  { city: "Guangzhou", sub: "Guangdong · 广州", specialty: "Elektronika", area: "4 100 m²", transit: "18–21", img: "/wh-guangzhou.jpg" },
  { city: "Horgos", sub: "Xinjiang · 霍尔果斯", specialty: "Tranzit", area: "5 500 m²", transit: "14–16", img: "/wh-horgos.jpg" },
];

/* ---------------- Process ---------------- */
export const process: { step: string; title: string; text: string; Icon: LucideIcon }[] = [
  { step: "01", title: "Qruplaşdırma", text: "Yükləriniz Çin anbarlarında qəbul edilir və birləşdirilir.", Icon: Boxes },
  { step: "02", title: "Tranzit", text: "Yol, dəmir yolu və ya dəniz ilə 18–20 günə daşınma.", Icon: Truck },
  { step: "03", title: "Gömrük", text: "Sənədləşmə və sərhəd rəsmiləşdirilməsi tam həll olunur.", Icon: FileCheck2 },
  { step: "04", title: "Çatdırılma", text: "Bakıda qapıdan-qapıya təhlükəsiz təhlim.", Icon: Warehouse },
];

/* ---------------- Calculator ---------------- */
export const calc = {
  eyebrow: "ANLIQ QİYMƏT",
  heading: "Şəffaf qiymət, gizli xərc yox",
  paragraph:
    "Göstərilən qiymət təxmini qiymətdir. Dəqiq məbləğ yalnız əməkdaşımızla danışıldıqdan sonra qərarlaşır!",
  checkpoints: [
    "Anlıq ilkin qiymət təklifi",
    "1 saat ərzində dəqiq təklif",
    "4 anbar üzrə çatdırılma",
    "TIR/CMR sığorta daxildir",
  ],
  destinations: ["Bakı"],
  modes: [
    { key: "auto", label: "Yol", rate: 2.4 },
    { key: "rail", label: "Dəmir yolu", rate: 1.8 },
  ],
};

/** FAQ — questions from the live site; answers grounded in company data. */
export const faq = [
  {
    q: "Yük daşıma qiymət təklifini nə qədər tez ala bilərəm?",
    a: "Anlıq qiymət üçün kalkulyatorumuzu istifadə edin. Mütəxəssislərimiz 1 saat ərzində dəqiq təklif verir.",
  },
  {
    q: "Çindən hansı şəhərlərdən yük qəbul edirsiniz?",
    a: "Yiwu, Foshan, Guangzhou və Horgos anbarlarımız var — Çinin istənilən nöqtəsindən yük qəbul edib qruplaşdırırıq.",
  },
  {
    q: "Həm tam yük (FTL), həm də natamam yük (LTL) qəbul edirsiniz?",
    a: "Bəli. Həm tam yük (FTL/FCL), həm də natamam yük (LTL) daşımalarını həyata keçiririk.",
  },
  {
    q: "Yükümü onlayn izləyə bilərəmmi?",
    a: 'Bəli. "Yükümü izlə" səhifəsindən izləmə kodunuzla yükün mövqeyini real vaxtda görə bilərsiniz.',
  },
  {
    q: "Gömrük rəsmiləşdirilməsi sizin tərəfdən idarə olunur?",
    a: "Bəli. HS kodlar, invoyslar, sertifikatlar və bütün gömrük prosedurları bizim tərəfimizdən həll olunur.",
  },
];

export const corridorCities = ["Yiwu", "Guangzhou", "Horgos", "Bakı"];

export const marqueeItems = [
  "Yiwu", "Foshan", "Guangzhou", "Horgos", "Bakı",
  "FCL", "LCL", "FTL", "TIR / CMR", "Qruplaşdırma", "24/7 dəstək",
];

export const contact = {
  phone: "+994 50 215 42 55",
  phoneHref: "tel:+994502154255",
  email: "support@kavkazlogistics.az",
  address: "Bakı, Azərbaycan",
  hours: "09:00 – 19:00 (iş günləri)",
};
