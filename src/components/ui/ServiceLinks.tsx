import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { Locale } from "@/lib/types";
import { tl } from "@/i18n/config";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { areasSentence } from "@/lib/areas";
import { Icon } from "@/components/icons";
import { SectionHeading } from "./SectionHeading";

/**
 * Internal links to every service landing page, plus one plain sentence on where clients come from.
 * Gives crawlers and AI assistants a clear path from the home and services pages to each specialty.
 */
export function ServiceLinks({ locale, exclude, headingId = "specialties-title" }: { locale: Locale; exclude?: string; headingId?: string }) {
  const items = SERVICE_PAGES.filter((p) => p.slug !== exclude);
  const ar = locale === "ar";
  return (
    <section className="container-x py-12 sm:py-16" aria-labelledby={headingId}>
      <SectionHeading
        id={headingId}
        eyebrow={ar ? "تخصصات" : "Specialties"}
        title={exclude ? (ar ? "خدمات أخرى" : "Other services") : ar ? "إيه اللي محتاج تبنيه؟" : "What do you need built?"}
        subtitle={exclude ? undefined : areasSentence(locale)}
      />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <li key={p.slug} data-reveal style={{ "--reveal-delay": `${(i % 3) * 60}ms` } as React.CSSProperties}>
            <Link href={`/${locale}/services/${p.slug}`} className="card card-hover group flex h-full items-start gap-4 p-5">
              <span className="icon-tile size-11 shrink-0">
                <Icon name={p.icon} className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block font-semibold">{tl(p.title, locale)}</span>
                <span className="mt-1 block text-sm text-muted">{tl(p.lead, locale)}</span>
              </span>
              <ArrowRight className="mt-1 size-4 shrink-0 text-accent rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      {!exclude && (
        <p className="mt-6 flex items-center gap-2 text-sm text-muted">
          <MapPin className="size-4 shrink-0 text-accent" aria-hidden="true" />
          {ar ? "من عملائي محل وعيادة في مدينة 6 أكتوبر، وبشتغل عن بُعد مع عملاء في أي مكان، جوه مصر أو برّاها." : "Recent clients include a shop and a clinic in 6th of October City, and I work remotely with clients anywhere, in Egypt or worldwide."}
        </p>
      )}
    </section>
  );
}
