import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Boxes, CheckCircle2 } from "lucide-react";
import { getMessages } from "@/i18n";
import { isLocale, lines, tl } from "@/i18n/config";
import { getSiteContent, published } from "@/lib/content";
import { pageMeta } from "@/lib/metadata";
import { siteUrl } from "@/lib/utils";
import { alternateNames } from "@/lib/identity";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { FaqList } from "@/components/ui/Faq";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { ServiceLinks } from "@/components/ui/ServiceLinks";
import { areaServedLd } from "@/lib/areas";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  // Keyword-rich title and description in code: the CMS heading reads well on the page but is too vague for search results.
  return lang === "ar"
    ? pageMeta(lang, "/services", "خدمات برمجة مواقع ومتاجر وأنظمة إدارة في مصر", "برمجة متاجر إلكترونية، أنظمة مخازن ومبيعات، أنظمة حجز، لوحات تحكم ومواقع شركات بالعربي والإنجليزي، بأسعار واضحة تبدأ من صفحة واحدة. شوف الخدمات واحسب التكلفة.")
    : pageMeta(lang, "/services", "Web, e-commerce and business system development services in Egypt", "Online stores, inventory and sales systems, booking systems, admin dashboards and company websites in Arabic and English, with clear starting prices. See the services and estimate the cost.");
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getMessages(lang);
  const content = await getSiteContent();
  const services = published(content.services);
  const steps = published(content.process);
  const benefits = published(content.benefits);
  const packages = published(content.packages);
  const faqs = published(content.faqs).filter((f) => f.placement !== "contact");

  const faqLd = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: tl(f.question, lang), acceptedAnswer: { "@type": "Answer", text: tl(f.answer, lang) } })),
      }
    : null;
  const servicesLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl()}/${lang}/services#business`,
    name: `${content.settings.siteName.en} - ${content.settings.role.en}`,
    url: `${siteUrl()}/${lang}/services`,
    areaServed: areaServedLd(),
    alternateName: alternateNames(content.settings.siteName.en),
    founder: { "@id": `${siteUrl()}/#person` },
    makesOffer: packages
      .filter((p) => p.priceFrom > 0)
      .map((p) => ({
        "@type": "Offer",
        name: tl(p.name, lang),
        description: tl(p.tagline, lang),
        priceSpecification: { "@type": "PriceSpecification", minPrice: p.priceFrom, priceCurrency: "USD" },
      })),
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Web development services", itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: tl(s.title, lang), description: tl(s.description, lang) } })) },
  };

  return (
    <>
      {[servicesLd, faqLd].filter(Boolean).map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      ))}
      <PageHero
        badge={t.services.eyebrow}
        title={tl(content.pages.servicesTitle, lang)}
        subtitle={tl(content.pages.servicesSubtitle, lang)}
        image={content.hero.image}
        imageAlt={tl(content.settings.siteName, lang)}
        watermark={content.settings.logo}
        signature={content.hero.showSignature ? tl(content.settings.siteName, lang) : undefined}
        note={tl(content.hero.note, lang)}
      >
        {benefits.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-5">
            {benefits.map((b) => (
              <li key={b.id} className="flex items-center gap-2 text-sm">
                <Icon name={b.icon} className="size-5 shrink-0 text-accent" />
                <span className="font-medium">{tl(b.title, lang)}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-col gap-3 xs:flex-row">
          <Link href={`/${lang}/contact`} className="btn btn-primary px-6">
            {t.common.startProject}
            <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
          <Link href={`/${lang}/projects`} className="btn btn-outline px-6">
            {t.common.viewAllProjects}
          </Link>
        </div>
      </PageHero>

      <section className="container-x py-14 sm:py-20" aria-labelledby="list-title">
        <SectionHeading eyebrow={t.services.listEyebrow} title={t.services.listTitle} subtitle={t.services.listSubtitle} id="list-title" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} locale={lang} index={i} detailed cta={t.common.startProject} />
          ))}
          <article className="card glow-ring relative flex flex-col gap-4 overflow-hidden border-primary/50 p-5 sm:p-6" data-reveal>
            <div aria-hidden="true" className="absolute -end-16 -bottom-16 size-56 rounded-full bg-primary/30 blur-3xl" />
            <span className="icon-tile">
              <Boxes className="size-6" aria-hidden="true" />
            </span>
            <h3 className="heading-md text-xl">{t.services.customTitle}</h3>
            <p className="text-sm text-muted">{t.services.customText}</p>
            <ul className="flex flex-col gap-2 text-sm">
              {t.services.customPoints.split("\n").map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-accent" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <Link href={`/${lang}/contact`} className="btn btn-primary relative mt-auto self-start">
              {t.common.startProject}
              <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>

      <ServiceLinks locale={lang} />

      {packages.length > 0 && (
        <section className="container-x py-10 sm:py-14" aria-labelledby="packages-title">
          <SectionHeading eyebrow={t.services.packagesEyebrow} title={t.services.packagesTitle} subtitle={t.services.packagesSubtitle} id="packages-title" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {packages.map((p, i) => (
              <article
                key={p.id}
                className={`card relative flex flex-col gap-4 p-5 sm:p-6 ${p.popular ? "glow-ring border-primary/50" : ""}`}
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              >
                {p.popular && <span className="absolute -top-3 start-5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">{t.services.packagesPopular}</span>}
                <div>
                  <h3 className="heading-md text-xl">{tl(p.name, lang)}</h3>
                  <p className="mt-1 text-sm text-muted">{tl(p.tagline, lang)}</p>
                </div>
                <p className="flex items-baseline gap-2">
                  {p.priceFrom > 0 ? (
                    <>
                      <span className="text-sm text-muted">{t.services.packagesFrom}</span>
                      <span className="font-display text-3xl font-extrabold">${p.priceFrom}</span>
                    </>
                  ) : (
                    <span className="font-display text-2xl font-extrabold">{t.services.packagesCustom}</span>
                  )}
                </p>
                <ul className="flex flex-col gap-2 text-sm">
                  {lines(p.features, lang).map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={`/${lang}/contact`} className={`btn mt-auto self-start ${p.popular ? "btn-primary" : "btn-outline"}`}>
                  {t.services.packagesCta}
                  <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted">
            <Link href={`/${lang}/pricing`} className="font-semibold text-accent hover:underline">
              {lang === "ar" ? "احسب تكلفة مشروعك بالتفصيل" : "Get a detailed estimate for your project"}
            </Link>
          </p>
        </section>
      )}

      {steps.length > 0 && (
        <section className="container-x py-10 sm:py-14" aria-labelledby="process-title">
          <SectionHeading eyebrow={t.services.processEyebrow} title={t.services.processTitle} subtitle={t.services.processSubtitle} id="process-title" />
          <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden="true" className="absolute inset-x-[12%] top-5 hidden h-px border-t border-dashed border-primary/50 lg:block" />
            {steps.map((s, i) => (
              <li key={s.id} className="relative flex flex-col items-center gap-3 text-center" data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}>
                <span className="relative grid size-10 place-items-center rounded-full border border-primary bg-bg text-sm font-bold text-accent ring-4 ring-bg">{String(i + 1).padStart(2, "0")}</span>
                <Icon name={s.icon} className="size-7 text-accent" />
                <h3 className="heading-md">{tl(s.title, lang)}</h3>
                <p className="max-w-64 text-sm text-muted">{tl(s.description, lang)}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {benefits.length > 0 && (
        <section className="container-x py-10 sm:py-14" aria-labelledby="benefits-title">
          <SectionHeading eyebrow={t.services.benefitsEyebrow} title={t.services.benefitsTitle} subtitle={t.services.benefitsSubtitle} id="benefits-title" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <li key={b.id} className="card card-hover flex items-start gap-4 p-5" data-reveal style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}>
                <span className="icon-tile size-11">
                  <Icon name={b.icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold">{tl(b.title, lang)}</span>
                  <span className="block text-sm text-muted">{tl(b.description, lang)}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="container-x py-10 sm:py-14" aria-labelledby="faq-title">
          <SectionHeading eyebrow={t.services.faqEyebrow} title={t.services.faqTitle} subtitle={t.services.faqSubtitle} id="faq-title" className="mb-8" />
          <FaqList items={faqs.map((f) => ({ id: f.id, question: tl(f.question, lang), answer: tl(f.answer, lang) }))} />
        </section>
      )}

      <CtaBanner content={content} locale={lang} t={t} />
    </>
  );
}
