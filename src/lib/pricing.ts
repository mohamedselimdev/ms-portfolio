import type { L, Locale } from "./types";

/**
 * Project cost calculator. All prices are EGP and live here, so the
 * calculator can be re-priced without touching the UI.
 */

/** sessionStorage key the contact form reads once to prefill its message. */
export const ESTIMATE_STORAGE_KEY = "pricing-estimate";

export type ProjectTypeId = "landing" | "business" | "store" | "system" | "webapp" | "platform";
export type FeatureId =
  | "cms"
  | "auth"
  | "payments"
  | "whatsapp"
  | "booking"
  | "roles"
  | "blog"
  | "seo"
  | "analytics"
  | "notify"
  | "reports"
  | "pwa";

interface ProjectType {
  id: ProjectTypeId;
  label: L;
  hint: L;
  base: number;
  /** Pages (or app screens) covered by the base price. */
  pages: number;
  days: number;
  included: FeatureId[];
}

interface Feature {
  id: FeatureId;
  label: L;
  hint: L;
  price: number;
  days: number;
}

interface Choice<T extends string | number> {
  id: T;
  label: L;
  hint?: L;
  /** Share of the subtotal added (0.2 = +20%, negative = discount). */
  pct: number;
}

const l = (en: string, ar: string): L => ({ en, ar });

export const PROJECT_TYPES: ProjectType[] = [
  { id: "landing", label: l("Landing page", "صفحة هبوط"), hint: l("One page for an offer, product or event", "صفحة واحدة لعرض أو منتج أو حدث"), base: 3000, pages: 1, days: 3, included: [] },
  { id: "business", label: l("Business website", "موقع شركة"), hint: l("Multi-page site with a dashboard to edit content", "موقع متعدد الصفحات بلوحة تحكم لتعديل المحتوى"), base: 8000, pages: 5, days: 10, included: ["cms"] },
  { id: "store", label: l("Online store", "متجر إلكتروني"), hint: l("Catalogue, cart, checkout and an orders dashboard", "منتجات وسلة ودفع ولوحة لإدارة الطلبات"), base: 15000, pages: 6, days: 20, included: ["cms"] },
  { id: "system", label: l("Management system (no website)", "نظام إداري (بدون موقع)"), hint: l("Sales, stock, accounts or staff, used from any device with no public website", "مبيعات ومخازن وحسابات وموظفين، يعمل من أي جهاز دون موقع للجمهور"), base: 15000, pages: 6, days: 20, included: ["cms", "auth"] },
  { id: "webapp", label: l("System + website", "نظام + موقع"), hint: l("Booking, clinic, CRM or any custom system with a public site", "حجوزات أو عيادة أو CRM أو أي نظام مخصص مع موقع للعملاء"), base: 25000, pages: 8, days: 30, included: ["cms", "auth"] },
  { id: "platform", label: l("Large platform / SaaS", "منصة كبيرة / SaaS"), hint: l("Multi-tenant platform, marketplace or full ERP", "منصة متعددة العملاء أو سوق إلكتروني أو نظام ERP متكامل"), base: 50000, pages: 12, days: 50, included: ["cms", "auth", "roles"] },
];

export const EXTRA_PAGE = { price: 600, days: 1 };
export const MAX_PAGES = 40;
export const MIN_TOTAL = 3000;
export const MAX_TOTAL = 200_000;

export const FEATURES: Feature[] = [
  { id: "cms", label: l("Admin dashboard", "لوحة تحكم"), hint: l("Edit content, products and settings yourself", "عدّل المحتوى والمنتجات والإعدادات بنفسك"), price: 3500, days: 4 },
  { id: "auth", label: l("User accounts", "حسابات مستخدمين"), hint: l("Sign up, login and password reset", "تسجيل ودخول واستعادة كلمة المرور"), price: 2500, days: 3 },
  { id: "payments", label: l("Online payments", "دفع أونلاين"), hint: l("Cards and wallets through a payment gateway", "بطاقات ومحافظ عبر بوابة دفع"), price: 4000, days: 4 },
  { id: "whatsapp", label: l("WhatsApp ordering", "طلب عبر واتساب"), hint: l("Orders and inquiries go straight to WhatsApp", "تصلك الطلبات والاستفسارات مباشرة على واتساب"), price: 800, days: 1 },
  { id: "booking", label: l("Booking & appointments", "حجز مواعيد"), hint: l("Time slots, confirmations and a calendar", "مواعيد متاحة وتأكيد حجز وتقويم"), price: 4000, days: 5 },
  { id: "roles", label: l("Staff roles & permissions", "صلاحيات للموظفين"), hint: l("Each team member sees only their part", "يرى كل موظف الجزء الخاص به فقط"), price: 3000, days: 3 },
  { id: "blog", label: l("Blog / articles", "مدونة / مقالات"), hint: l("Publish articles that bring search traffic", "انشر مقالات تجلب زيارات من محركات البحث"), price: 2000, days: 2 },
  { id: "seo", label: l("Advanced SEO", "SEO متقدم"), hint: l("Structured data, sitemap and Search Console setup", "بيانات منظمة وخريطة موقع وربط Search Console"), price: 2000, days: 2 },
  { id: "analytics", label: l("Analytics & ad pixels", "تحليلات وبيكسل إعلانات"), hint: l("Google Analytics and Meta Pixel for your ads", "Google Analytics وMeta Pixel لإعلاناتك"), price: 1000, days: 1 },
  { id: "notify", label: l("Email notifications", "إشعارات بالإيميل"), hint: l("Automatic emails for orders and bookings", "رسائل تلقائية للطلبات والحجوزات"), price: 1500, days: 2 },
  { id: "reports", label: l("Reports & invoices", "تقارير وفواتير"), hint: l("Sales reports, invoices and Excel/PDF export", "تقارير مبيعات وفواتير وتصدير Excel/PDF"), price: 4000, days: 4 },
  { id: "pwa", label: l("Installable app (PWA)", "تطبيق قابل للتثبيت (PWA)"), hint: l("Add to the phone home screen like an app", "يُثبَّت على شاشة الهاتف مثل التطبيق"), price: 2500, days: 2 },
];

export const LANGUAGES: Choice<number>[] = [
  { id: 1, label: l("1 language", "لغة واحدة"), pct: 0 },
  { id: 2, label: l("2 languages", "لغتين"), hint: l("e.g. Arabic + English with RTL/LTR", "مثل العربية والإنجليزية بالاتجاهين"), pct: 0.2 },
  { id: 3, label: l("3 languages", "3 لغات"), pct: 0.35 },
];

export const DESIGNS: Choice<"provided" | "custom" | "premium">[] = [
  { id: "provided", label: l("I have a design", "عندي تصميم جاهز"), hint: l("Figma or similar, I build it as is", "من Figma أو غيره وأتولى تنفيذه"), pct: -0.1 },
  { id: "custom", label: l("Design it for me", "صمّمه من أجلي"), hint: l("Clean custom design that fits your brand", "تصميم مخصص نظيف يناسب هويتك"), pct: 0 },
  { id: "premium", label: l("Premium design", "تصميم مميز"), hint: l("Unique visual identity and detailed sections", "هوية بصرية فريدة وتفاصيل أكثر"), pct: 0.2 },
];

export const ANIMATIONS: Choice<"basic" | "rich">[] = [
  { id: "basic", label: l("Subtle", "بسيطة"), hint: l("Smooth hovers and reveal on scroll", "حركات خفيفة وظهور تدريجي أثناء التمرير"), pct: 0 },
  { id: "rich", label: l("Rich", "متقدمة"), hint: l("Custom motion and interactive sections", "حركات مخصصة وأقسام تفاعلية"), pct: 0.15 },
];

export const SPEEDS: Choice<"standard" | "rush">[] = [
  { id: "standard", label: l("Standard", "عادي"), pct: 0 },
  { id: "rush", label: l("Rush", "مستعجل"), hint: l("Priority work, about a third faster", "أولوية في التنفيذ وأسرع بنحو الثلث"), pct: 0.3 },
];

export interface EstimateInput {
  type: ProjectTypeId;
  pages: number;
  languages: number;
  design: (typeof DESIGNS)[number]["id"];
  animation: (typeof ANIMATIONS)[number]["id"];
  speed: (typeof SPEEDS)[number]["id"];
  features: FeatureId[];
}

export interface EstimateLine {
  label: L;
  amount: number;
}

export interface Estimate {
  lines: EstimateLine[];
  total: number;
  days: number;
  low: number;
  high: number;
  minDays: number;
  maxDays: number;
}

const round100 = (n: number) => Math.round(n / 100) * 100;
const pick = <T extends { id: unknown }>(list: T[], id: unknown) => list.find((x) => x.id === id) ?? list[0];

export function estimate(input: EstimateInput): Estimate {
  const type = pick(PROJECT_TYPES, input.type);
  const pages = Math.min(MAX_PAGES, Math.max(1, Math.floor(input.pages) || 1));
  const extraPages = Math.max(0, pages - type.pages);
  const lines: EstimateLine[] = [{ label: type.label, amount: type.base }];
  let days = type.days;

  if (extraPages) {
    lines.push({ label: l(`${extraPages} extra page(s)`, `${extraPages} صفحة إضافية`), amount: extraPages * EXTRA_PAGE.price });
    days += extraPages * EXTRA_PAGE.days;
  }
  for (const f of FEATURES) {
    if (!input.features.includes(f.id) || type.included.includes(f.id)) continue;
    lines.push({ label: f.label, amount: f.price });
    days += f.days;
  }
  const subtotal = lines.reduce((s, x) => s + x.amount, 0);

  const lang = pick(LANGUAGES, input.languages);
  for (const c of [lang, pick(DESIGNS, input.design), pick(ANIMATIONS, input.animation)]) {
    if (c.pct) lines.push({ label: c.label, amount: round100(subtotal * c.pct) });
  }
  days *= 1 + 0.15 * (lang.id - 1);

  const rush = input.speed === "rush";
  const beforeRush = lines.reduce((s, x) => s + x.amount, 0);
  if (rush) {
    lines.push({ label: pick(SPEEDS, "rush").label, amount: round100(beforeRush * 0.3) });
    days *= 0.7;
  }
  // Keep every estimate inside the MIN_TOTAL – MAX_TOTAL band.
  const total = Math.min(MAX_TOTAL, Math.max(MIN_TOTAL, lines.reduce((s, x) => s + x.amount, 0)));
  const minDays = Math.max(2, Math.round(days * 0.85));
  return { lines, total, days: Math.round(days), low: Math.max(MIN_TOTAL, round100(total * 0.9)), high: Math.min(MAX_TOTAL, round100(total * 1.15)), minDays, maxDays: Math.max(minDays + 1, Math.round(days * 1.2)) };
}

export interface StartingPrice {
  label: L;
  price: number;
  days: number;
  pages: number;
  /** Labels of the features already covered by the price. */
  includes: L[];
}

/** The smallest real scope of a project type (one language, custom design), priced by the calculator itself. */
export function startingPrice(id: ProjectTypeId, features: FeatureId[] = []): StartingPrice {
  const type = pick(PROJECT_TYPES, id);
  const { total, days } = estimate({ type: id, pages: type.pages, languages: 1, design: "custom", animation: "basic", speed: "standard", features });
  const label = (ids: FeatureId[]) => FEATURES.filter((f) => ids.includes(f.id)).map((f) => f.label);
  const extra = label(features);
  return {
    label: l([type.label, ...extra].map((x) => x.en).join(" + "), [type.label, ...extra].map((x) => x.ar).join(" + ")),
    price: total,
    days,
    pages: type.pages,
    includes: label([...type.included, ...features]),
  };
}

export const egp = (n: number, locale: Locale) => (locale === "ar" ? `${n.toLocaleString("en-US")} جنيه` : `${n.toLocaleString("en-US")} EGP`);
