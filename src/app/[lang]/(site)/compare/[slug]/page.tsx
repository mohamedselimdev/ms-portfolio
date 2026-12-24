import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getMessages } from "@/i18n";
import { isLocale, lines, tl } from "@/i18n/config";
import { getSiteContent } from "@/lib/content";
import { pageMeta } from "@/lib/metadata";
import { siteUrl, updatedLabel } from "@/lib/utils";
import { COMPARE_PAGES, getComparePage } from "@/lib/compare-pages";
import { getServicePage, servicePrices } from "@/lib/service-pages";
import { egp } from "@/lib/pricing";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { FaqList } from "@/components/ui/Faq";
import { CtaBanner } from "@/components/ui/CtaBanner";

export function generateStaticParams() {
  return COMPARE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/compare/[slug]">) {
  const { lang, slug } = await params;
  const page = getComparePage(slug);
  if (!isLocale(lang) || !page) return {};
  return pageMeta(lang, `/compare/${slug}`, tl(page.metaTitle, lang), tl(page.metaDescription, lang));
}

export default async function ComparePage({ params }: PageProps<"/[lang]/compare/[slug]">) {
  const { lang, slug } = await params;
  const page = getComparePage(slug);
  if (!isLocale(lang) || !page) notFound();
  const t = getMessages(lang);
  const content = await getSiteContent();
  const ar = lang === "ar";
  const service = getServicePage(page.service);
  const price = service ? servicePrices(service)[0] : undefined;
  const updated = updatedLabel(page.updated, lang);
  const faqs = page.faqs.map((f, i) => ({ id: `${page.slug}-faq-${i}`, question: tl(f.q, lang), answer: tl(f.a, lang) }));
  const [colA, colB] = page.columns.map((c) => tl(c, lang));

  const base = siteUrl();
  const url = `${base}/${lang}/compare/${page.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: tl(page.title, lang),
        description: tl(page.metaDescription, lang),
        url,
        inLanguage: lang,
        datePublished: page.updated,
        dateModified: page.updated,
        author: { "@type": "Person", "@id": `${base}/#person`, name: content.settings.siteName.en, url: `${base}/${lang}` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ar ? "الرئيسية" : "Home", item: `${base}/${lang}` },
          ...(service ? [{ "@type": "ListItem", position: 2, name: tl(service.title, lang), item: `${base}/${lang}/services/${service.slug}` }] : []),
          { "@type": "ListItem", position: service ? 3 : 2, name: tl(page.title, lang), item: url },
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
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <nav aria-label={ar ? "مسار التنقل" : "Breadcrumb"} className="container-x pt-4 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={`/${lang}`} className="hover:text-fg">{ar ? "الرئيسية" : "Home"}</Link>
          </li>
          {service && (
            <>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/${lang}/services/${service.slug}`} className="hover:text-fg">{tl(service.title, lang)}</Link>
              </li>
            </>
          )}
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-fg">{ar ? "مقارنة" : "Comparison"}</li>
        </ol>
      </nav>

      <header className="container-x flex max-w-3xl flex-col gap-5 pt-8 pb-10">
        <span className="eyebrow">{ar ? "مقارنة" : "Comparison"}</span>
        <h1 className="heading-xl text-balance">{tl(page.title, lang)}</h1>
        <p className="text-base leading-relaxed text-fg/85 sm:text-lg">{tl(page.answer, lang)}</p>
        <p className="text-xs text-subtle">
          {ar ? "بقلم " : "By "}
          <Link href={`/${lang}/about`} className="hover:text-fg">{tl(content.settings.siteName, lang)}</Link>
          {" · "}
          <time dateTime={page.updated}>{updated}</time>
        </p>
      </header>

      <section className="container-x py-8" aria-labelledby="table-title">
        <h2 id="table-title" className="heading-lg">{ar ? "الفرق بينهم في جدول" : "Side by side"}</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[36rem] text-start text-sm">
            <thead className="bg-surface text-fg">
              <tr>
                <th scope="col" className="p-4 text-start font-semibold">{ar ? "النقطة" : "Point"}</th>
                <th scope="col" className="p-4 text-start font-semibold">{colA}</th>
                <th scope="col" className="p-4 text-start font-semibold">{colB}</th>
              </tr>
            </thead>
            <tbody>
              {page.rows.map((r) => (
                <tr key={r.label.en} className="border-t border-line align-top">
                  <th scope="row" className="p-4 text-start font-medium text-fg">{tl(r.label, lang)}</th>
                  <td className="p-4 text-muted">{tl(r.a, lang)}</td>
                  <td className="p-4 text-muted">{tl(r.b, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="container-x grid gap-5 py-8 md:grid-cols-2" aria-label={ar ? "تختار أنهي" : "Which to pick"}>
        {[page.pickA, page.pickB].map((p) => (
          <div key={p.title.en} className="card p-5 sm:p-6">
            <h2 className="heading-md text-lg">{tl(p.title, lang)}</h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              {lines(p.points, lang).map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="text-fg/85">{x}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {service && price && (
        <section className="container-x py-8" aria-labelledby="cost-title">
          <div className="card flex flex-col gap-4 p-5 sm:p-6">
            <h2 id="cost-title" className="heading-md text-lg">{ar ? `تكلفة ${colB} معايا كام؟` : `How much does a ${colB.toLowerCase()} cost with me?`}</h2>
            <p className="text-muted">
              {ar ? "يبدأ من حوالي " : "Starts from about "}
              <strong className="text-fg">{egp(price.price, lang)}</strong>
              {ar ? `، وحوالي ${price.days} يوم عمل. السعر النهائي حسب المميزات.` : `, about ${price.days} working days. The final price depends on the features.`}
            </p>
            <div className="flex flex-col gap-3 xs:flex-row">
              <WhatsAppButton
                phone={content.settings.whatsapp}
                message={ar ? `أهلًا محمد، قريت مقارنة: ${tl(page.title, lang)} وعايز أسأل` : `Hi Mohamed, I read: ${tl(page.title, lang)} and I'd like to ask`}
                className="btn btn-primary px-6"
              >
                {t.contact.whatsappCta}
              </WhatsAppButton>
              <Link href={`/${lang}/pricing`} className="btn btn-outline px-6">{ar ? "احسب التكلفة" : "Estimate the cost"}</Link>
              <Link href={`/${lang}/services/${service.slug}`} className="btn btn-ghost px-6">
                {tl(service.title, lang)}
                <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="container-x py-10 sm:py-14" aria-labelledby="compare-faq-title">
        <SectionHeading id="compare-faq-title" eyebrow={t.services.faqEyebrow} title={t.services.faqTitle} className="mb-8" />
        <FaqList items={faqs} />
      </section>

      <CtaBanner content={content} locale={lang} t={t} />
    </article>
  );
}
