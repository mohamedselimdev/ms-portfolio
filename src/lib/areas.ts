import type { Locale } from "@/lib/types";

/**
 * Where clients come from. This is a service area, not an office address:
 * work is done remotely (calls, WhatsApp, video meetings), so no street address is claimed anywhere.
 * Used in visible copy, Service / ProfessionalService `areaServed` and llms.txt.
 */
export const SERVICE_AREAS = [
  { en: "Cairo", ar: "القاهرة", type: "City" },
  { en: "Giza", ar: "الجيزة", type: "City" },
  { en: "6th of October City", ar: "مدينة 6 أكتوبر", type: "City" },
  { en: "Sheikh Zayed City", ar: "الشيخ زايد", type: "City" },
] as const;

export const COUNTRY = { en: "Egypt", ar: "مصر" } as const;

/** schema.org `areaServed`: the four cities (inside Egypt), Egypt itself, and remote work elsewhere. */
export function areaServedLd() {
  const egypt = { "@type": "Country", name: "Egypt" };
  return [
    ...SERVICE_AREAS.map((a) => ({ "@type": a.type, name: a.en, containedInPlace: egypt })),
    egypt,
    { "@type": "Place", name: "Worldwide (remote)" },
  ];
}

/** One readable sentence naming the areas, for visible copy. */
export function areasSentence(lang: Locale): string {
  return lang === "ar"
    ? "أعمل مع الشركات والمحلات وروّاد الأعمال في القاهرة والجيزة و6 أكتوبر والشيخ زايد وكل محافظات مصر، ومع عملاء من أي دولة في العالم، عن بُعد عبر واتساب والمكالمات والاجتماعات أونلاين."
    : "I work with companies, shops and founders in Cairo, Giza, 6th of October City, Sheikh Zayed and the rest of Egypt, and with clients in any country worldwide, remotely over WhatsApp, calls and online meetings.";
}
