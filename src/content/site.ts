/**
 * Site-level configuration: identity, contact details and navigation.
 * These values mirror the `siteSettings` singleton in Sanity, so swapping the
 * static import for a CMS query later is a one-line change per consumer.
 * Deploys: pushing to main triggers a Vercel production deploy.
 */

export const site = {
  name: "Balabəy Balabəyov",
  url: "https://www.balabayov.com",
  titleAz: "Balabəy Balabəyov | Sədəf İşləri Sənətkarı",
  titleEn: "Balabay Balabayov | Mother-of-Pearl Inlay Specialist",
  descriptionAz:
    "Azərbaycanlı musiqi alətləri ustası və sədəf işləmə sənətkarı. Nizaminin Xəmsəsi, Dədə Qorqud və Füzuli mövzularında sədəflə bəzədilmiş tar, saz və kamança.",
  descriptionEn:
    "Azerbaijani-Based Musical Instrument Artisan and Mother-of-Pearl Inlay Specialist.",
  heroFirstName: "Balabəy",
  heroLastName: "Balabəyov",
  heroTaglineAz: ["MUSİQİ ALƏTLƏRİ USTASI", "SƏDƏF İŞLƏRİ SƏNƏTKARI"],
  heroTaglineEn: ["Musical Instrument Artisan", "Mother-of-Pearl Inlay Specialist"],
  email: "narminablb@gmail.com",
  phone: "+994504143888",
  phoneDisplay: "+994 50 414 38 88",
  birthDate: "1966-04-23",
  deathDate: "2026-12-13",
  birthPlace: "Balaxanı, Bakı, Azərbaycan",
  credit: {
    prefix: "Qızı",
    name: "Nərminə",
    url: "https://narminablb.com",
    suffix: "tərəfindən yaradılıb və idarə edilir",
  },
} as const;

export const nav = [
  { href: "/publications", label: "Nəşrlər" },
  { href: "/biography", label: "Tərcümeyi-hal" },
  { href: "/works", label: "İşlər" },
] as const;
