import { notFound } from "next/navigation";
import { getMessages } from "@/i18n";
import { isLocale } from "@/i18n/config";
import { pageMeta } from "@/lib/metadata";
import { getSiteContent } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PriceCalculator } from "@/components/ui/PriceCalculator";
import { CtaBanner } from "@/components/ui/CtaBanner";

const text = {
  en: {
    eyebrow: "Pricing",
    title: "Estimate your project cost",
    subtitle: "Pick your project type, pages and features to get an instant price range and timeline.",
  },
  ar: {
    eyebrow: "الأسعار",
    title: "احسب تكلفة مشروعك",
    subtitle: "اختر نوع المشروع وعدد الصفحات والمميزات لتحصل على سعر تقريبي ومدة تنفيذ فورًا.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/pricing">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/pricing", text[lang].title, text[lang].subtitle);
}

export default async function PricingPage({ params }: PageProps<"/[lang]/pricing">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getMessages(lang);
  const content = await getSiteContent();
  const c = text[lang];

  return (
    <>
      <section className="container-x pt-28 pb-14 sm:pt-32 sm:pb-20" aria-labelledby="pricing-title">
        <SectionHeading as="h1" eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} id="pricing-title" className="mb-10" />
        <PriceCalculator />
      </section>
      <CtaBanner content={content} locale={lang} t={t} />
    </>
  );
}
