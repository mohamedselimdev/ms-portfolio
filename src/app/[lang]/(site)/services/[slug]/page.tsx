import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getMessages } from "@/i18n";
import { isLocale, lines, tl } from "@/i18n/config";
import { getSiteContent, published } from "@/lib/content";
import { pageMeta } from "@/lib/metadata";
import { siteUrl, updatedLabel } from "@/lib/utils";
import { portraitAlt } from "@/lib/identity";
import { costFaq, getServicePage, servicePrices, SERVICES_UPDATED } from "@/lib/service-pages";
import { comparesFor } from "@/lib/compare-pages";
import { egp } from "@/lib/pricing";
import { areaServedLd } from "@/lib/areas";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { FaqList } from "@/components/ui/Faq";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { ServiceLinks } from "@/components/ui/ServiceLinks";

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  const page = getServicePage(slug);
  if (!isLocale(lang) || !page) return {};
  return pageMeta(lang, `/services/${slug}`, tl(page.metaTitle, lang), tl(page.metaDescription, lang));
}

export default async function ServiceLandingPage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  const page = getServicePage(slug);
  if (!isLocale(lang) || !page) notFound();
  const t = getMessages(lang);
  const content = await getSiteContent();
  const ar = lang === "ar";
  const categories = published(content.categories);
  const all = published(content.projects);
  // Only real, published projects are shown; a slug that is missing or unpublished is skipped.
  const projects = page.projects.map((s) => all.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => !!p);
  const steps = published(content.process);
  const features = lines(page.features, lang);
  const paragraphs = tl(page.body, lang).split(/\n{2,}/).filter(Boolean);
  const prices = servicePrices(page);
  const faqs = [costFaq(page), ...page.faqs].map((f, i) => ({ id: `${page.slug}-faq-${i}`, question: tl(f.q, lang), answer: tl(f.a, lang) }));

  const compares = comparesFor(page.slug);
  const updated = updatedLabel(SERVICES_UPDATED, lang);
  const base = siteUrl();
  const url = `${base}/${lang}/services/${page.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: tl(page.title, lang),
        serviceType: page.metaTitle.en,
        description: tl(page.metaDescription, lang),
        url,
        inLanguage: lang,
        provider: { "@type": "Person", "@id": `${base}/#person`, name: content.settings.siteName.en, url: `${base}/${lang}`, jobTitle: tl(content.settings.role, lang) },
        areaServed: areaServedLd(),
        availableLanguage: ["ar", "en"],
        offers: prices.map((x) => ({
          "@type": "Offer",
          name: tl(x.label, lang),
          url: `${base}/${lang}/pricing`,
          priceSpecification: { "@type": "PriceSpecification", minPrice: x.price, priceCurrency: "EGP" },
        })),
        ...(projects.length && {
          subjectOf: projects.map((p) => ({ "@type": "CreativeWork", name: tl(p.title, lang), url: `${base}/${lang}/projects/${p.slug}` })),
        }),
      },
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: tl(page.metaTitle, lang),
        inLanguage: lang,
        dateModified: SERVICES_UPDATED,
        author: { "@id": `${base}/#person` },
        about: { "@id": `${url}#service` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ar ? "الرئيسية" : "Home", item: `${base}/${lang}` },
          { "@type": "ListItem", position: 2, name: tl(content.pages.servicesTitle, lang) || (ar ? "الخدمات" : "Services"), item: `${base}/${lang}/services` },
          { "@type": "ListItem", position: 3, name: tl(page.title, lang), item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <nav aria-label={ar ? "مسار التنقل" : "Breadcrumb"} className="container-x pt-4 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={`/${lang}`} className="hover:text-fg">{ar ? "الرئيسية" : "Home"}</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/${lang}/services`} className="hover:text-fg">{tl(content.pages.servicesTitle, lang) || (ar ? "الخدمات" : "Services")}</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-fg">{tl(page.title, lang)}</li>
        </ol>
      </nav>

      <PageHero
        badge={ar ? "خدمة" : "Service"}
        title={tl(page.title, lang)}
        subtitle={tl(page.lead, lang)}
        image={content.hero.image}
        imageAlt={portraitAlt(lang)}
        watermark={content.settings.logo}
        signature={content.hero.showSignature ? tl(content.settings.siteName, lang) : undefined}
        note={tl(content.hero.note, lang)}
        compact
      >
        <p>
          {ar ? "يبدأ من حوالي " : "Starts from about "}
          <strong className="text-xl font-bold">{egp(prices[0].price, lang)}</strong>
          <span className="text-muted">{ar ? `، وحوالي ${prices[0].days} يوم عمل` : `, about ${prices[0].days} working days`}</span>
        </p>
        <div className="flex flex-col gap-3 xs:flex-row">
          <WhatsAppButton
            phone={content.settings.whatsapp}
            message={ar ? `أهلًا محمد، عايز أسأل عن: ${tl(page.title, lang)}` : `Hi Mohamed, I'd like to ask about: ${tl(page.title, lang)}`}
            className="btn btn-primary px-6"
          >
            {t.contact.whatsappCta}
          </WhatsAppButton>
          <Link href={`/${lang}/pricing`} className="btn btn-outline px-6">
            {ar ? "احسب التكلفة" : "Estimate the cost"}
          </Link>
        </div>
      </PageHero>

      <section className="container-x grid gap-10 py-14 sm:py-16 lg:grid-cols-[1.2fr_1fr]" aria-labelledby="overview-title">
        <div>
          <h2 id="overview-title" className="heading-lg">{ar ? "إزاي بشتغل على المشروع ده" : "How I approach it"}</h2>
          <div className="mt-5 flex flex-col gap-4 leading-relaxed text-muted">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          {compares.map((c) => (
            <Link key={c.slug} href={`/${lang}/compare/${c.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
              {tl(c.title, lang)}
              <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          ))}
          <p className="mt-5 text-xs text-subtle"><time dateTime={SERVICES_UPDATED}>{updated}</time></p>
        </div>
        <div className="card p-5 sm:p-6" data-reveal>
          <h2 className="heading-md text-lg">{ar ? "اللي بيتسلم معاك" : "What you get"}</h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="text-fg/85">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="container-x py-10 sm:py-14" aria-labelledby="work-title">
          <SectionHeading
            id="work-title"
            eyebrow={t.home.featuredEyebrow}
            title={ar ? "مشاريع حقيقية من نفس النوع" : "Real projects of this kind"}
            action={
              <Link href={`/${lang}/projects`} className="btn btn-outline btn-sm">
                {t.common.viewAllProjects}
                <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <ProjectCard key={p.id} project={p} category={categories.find((c) => c.slug === p.category)} locale={lang} t={t} />
            ))}
          </div>
        </section>
      )}

      {steps.length > 0 && (
        <section className="container-x py-10 sm:py-14" aria-labelledby="steps-title">
          <SectionHeading id="steps-title" eyebrow={t.services.processEyebrow} title={t.services.processTitle} />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.id} className="card p-5" data-reveal style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}>
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                  <Icon name={s.icon} className="size-5 text-accent" />
                </span>
                <h3 className="heading-md mt-2">{tl(s.title, lang)}</h3>
                <p className="mt-2 text-sm text-muted">{tl(s.description, lang)}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="container-x py-10 sm:py-14" aria-labelledby="service-faq-title">
        <SectionHeading id="service-faq-title" eyebrow={t.services.faqEyebrow} title={t.services.faqTitle} className="mb-8" />
        <FaqList items={faqs} />
      </section>

      <ServiceLinks locale={lang} exclude={page.slug} headingId="other-services-title" />
      <CtaBanner content={content} locale={lang} t={t} />
    </>
  );
}
