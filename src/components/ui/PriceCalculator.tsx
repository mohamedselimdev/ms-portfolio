"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2, Info } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { tl } from "@/i18n/config";
import type { L } from "@/lib/types";
import { WhatsAppButton } from "./WhatsAppButton";
import {
  ANIMATIONS,
  DESIGNS,
  FEATURES,
  LANGUAGES,
  MAX_PAGES,
  PROJECT_TYPES,
  SPEEDS,
  estimate,
  type EstimateInput,
  ESTIMATE_STORAGE_KEY,
  type FeatureId,
} from "@/lib/pricing";

const copy = {
  en: {
    type: "Project type",
    pages: "Number of pages",
    pagesHint: (n: number) => `${n} included in this type`,
    languages: "Languages",
    design: "Design",
    animation: "Animation",
    features: "Features",
    included: "Included",
    speed: "Delivery",
    summary: "Your estimate",
    range: "Estimated range",
    timeline: (a: number, b: number) => `About ${a}–${b} working days`,
    breakdown: "Breakdown",
    whatsapp: "Send it on WhatsApp",
    cta: "Use the contact form",
    notes: [
      "This is an estimate. The final quote comes after a short call about your details.",
      "Domain and server costs are separate, usually a few hundred pounds a year.",
      "Prices are in Egyptian pounds (EGP).",
    ],
    message: "Hi, I used the pricing calculator on your site:",
  },
  ar: {
    type: "نوع المشروع",
    pages: "عدد الصفحات",
    pagesHint: (n: number) => `${n} مشمولة في هذا النوع`,
    languages: "اللغات",
    design: "التصميم",
    animation: "الحركة",
    features: "المميزات",
    included: "مشمول",
    speed: "التسليم",
    summary: "التقدير المبدئي",
    range: "السعر التقريبي",
    timeline: (a: number, b: number) => `نحو ${a}–${b} يوم عمل`,
    breakdown: "التفاصيل",
    whatsapp: "ابعت التقدير على واتساب",
    cta: "أو من نموذج التواصل",
    notes: [
      "هذا سعر تقريبي، ويُحدَّد السعر النهائي بعد مكالمة قصيرة حول تفاصيل مشروعك.",
      "تكلفة الدومين والسيرفر منفصلة، وغالبًا بضع مئات من الجنيهات سنويًا.",
      "الأسعار بالجنيه المصري.",
    ],
    message: "مرحبًا، استخدمت حاسبة الأسعار على موقعك:",
  },
};

const usd = (n: number) => (n < 0 ? "−" : "") + `${Math.abs(n).toLocaleString("en-US")} EGP`;

const pill =
  "flex h-full min-h-11 cursor-pointer flex-col justify-center rounded-[calc(var(--radius)*0.6)] border border-line-strong bg-white/[0.02] px-3 py-2 text-sm transition-colors peer-checked:border-primary peer-checked:bg-primary/15 peer-focus-visible:ring-2 peer-focus-visible:ring-accent hover:border-primary/60";

export function PriceCalculator({ whatsapp }: { whatsapp?: string }) {
  const { locale } = useI18n();
  const c = copy[locale];
  const [input, setInput] = useState<EstimateInput>({ type: "business", pages: 5, languages: 2, design: "custom", animation: "basic", speed: "standard", features: [] });
  const set = <K extends keyof EstimateInput>(key: K, value: EstimateInput[K]) => setInput((s) => ({ ...s, [key]: value }));
  const result = useMemo(() => estimate(input), [input]);
  const type = PROJECT_TYPES.find((t) => t.id === input.type)!;

  const toggle = (id: FeatureId) => set("features", input.features.includes(id) ? input.features.filter((f) => f !== id) : [...input.features, id]);

  const radios = <T extends string | number>(name: keyof EstimateInput, legend: string, options: { id: T; label: L; hint?: L }[], cols: string) => (
    <fieldset>
      <legend className="mb-2 block text-sm font-semibold">{legend}</legend>
      <div className={`grid gap-2 ${cols}`}>
        {options.map((o) => (
          <label key={String(o.id)} className="relative">
            <input type="radio" name={name} className="peer sr-only" checked={input[name] === o.id} onChange={() => set(name, o.id as never)} />
            <span className={pill}>
              <span className="font-medium">{tl(o.label, locale)}</span>
              {o.hint && <span className="text-xs text-muted">{tl(o.hint, locale)}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  const summaryText = () =>
    [
      c.message,
      ...result.lines.map((x) => `- ${tl(x.label, locale)}: ${usd(x.amount)}`),
      `${c.range}: ${usd(result.low)} – ${usd(result.high)}`,
      c.timeline(result.minDays, result.maxDays),
    ].join("\n");

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
      <div className="card flex flex-col gap-7 p-5 sm:p-7">
        {radios("type", c.type, PROJECT_TYPES, "sm:grid-cols-2")}

        <div>
          <label htmlFor="pages" className="mb-2 block text-sm font-semibold">
            {c.pages}
          </label>
          <div className="flex items-center gap-4">
            <input
              id="pages"
              type="range"
              min={1}
              max={MAX_PAGES}
              value={input.pages}
              onChange={(e) => set("pages", Number(e.target.value))}
              className="w-full accent-[var(--color-primary)]"
              aria-describedby="pages-hint"
            />
            <output htmlFor="pages" className="w-10 text-center font-display text-xl font-bold">
              {input.pages}
            </output>
          </div>
          <p id="pages-hint" className="mt-1 text-xs text-muted">
            {c.pagesHint(type.pages)}
          </p>
        </div>

        {radios("languages", c.languages, LANGUAGES, "grid-cols-3")}
        {radios("design", c.design, DESIGNS, "sm:grid-cols-3")}
        {radios("animation", c.animation, ANIMATIONS, "grid-cols-2")}

        <fieldset>
          <legend className="mb-2 block text-sm font-semibold">{c.features}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {FEATURES.map((f) => {
              const included = type.included.includes(f.id);
              return (
                <label key={f.id} className="relative">
                  <input type="checkbox" className="peer sr-only" checked={included || input.features.includes(f.id)} disabled={included} onChange={() => toggle(f.id)} />
                  <span className={`${pill} flex-row items-center justify-between gap-3 peer-disabled:cursor-default peer-disabled:opacity-80`}>
                    <span className="flex flex-col">
                      <span className="font-medium">{tl(f.label, locale)}</span>
                      <span className="text-xs text-muted">{tl(f.hint, locale)}</span>
                    </span>
                    <span className="shrink-0 text-xs font-semibold text-accent">{included ? c.included : `+${usd(f.price)}`}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {radios("speed", c.speed, SPEEDS, "grid-cols-2")}
      </div>

      <aside className="card glow-ring flex flex-col gap-5 border-primary/50 p-5 sm:p-6 lg:sticky lg:top-24" aria-labelledby="estimate-title">
        <h2 id="estimate-title" className="heading-md text-xl">
          {c.summary}
        </h2>
        <div aria-live="polite">
          <p className="text-sm text-muted">{c.range}</p>
          <p className="font-display text-3xl font-extrabold sm:text-4xl">
            {usd(result.low)} – {usd(result.high)}
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm">
            <CalendarClock className="size-4 text-accent" aria-hidden="true" />
            {c.timeline(result.minDays, result.maxDays)}
          </p>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold">{c.breakdown}</p>
          <ul className="flex flex-col gap-1.5 text-sm">
            {result.lines.map((x, i) => (
              <li key={i} className="flex justify-between gap-3">
                <span className="flex items-center gap-2 text-muted">
                  <CheckCircle2 className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
                  {tl(x.label, locale)}
                </span>
                <span className="font-medium tabular-nums">{usd(x.amount)}</span>
              </li>
            ))}
          </ul>
        </div>

        <WhatsAppButton phone={whatsapp} message={summaryText()}>{c.whatsapp}</WhatsAppButton>
        <Link
          href={`/${locale}/contact`}
          className="btn btn-outline"
          onClick={() => {
            try {
              sessionStorage.setItem(ESTIMATE_STORAGE_KEY, summaryText());
            } catch {
              // Storage blocked: the contact page still opens, just without the prefill.
            }
          }}
        >
          {c.cta}
          <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
        </Link>

        <ul className="flex flex-col gap-2 text-xs text-muted">
          {c.notes.map((n) => (
            <li key={n} className="flex gap-2">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              {n}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
