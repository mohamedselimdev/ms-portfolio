import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getMessages } from "@/i18n";
import { isLocale } from "@/i18n/config";
import { pageMeta } from "@/lib/metadata";
import { getSiteContent } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PriceCalculator } from "@/components/ui/PriceCalculator";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { siteUrl } from "@/lib/utils";

const text = {
  en: {
    eyebrow: "Pricing",
    title: "Estimate your project cost",
    subtitle: "Pick your project type, pages and features to get an instant price range and timeline.",
    meta: "Estimate the cost and timeline of your website, online store or business system in EGP. Pick the project type, pages and features to get an instant price range from a freelance developer in Egypt.",
    cloudTitle: "Why an online system beats a local one",
    cloudIntro: "Every system I build runs on a server, with or without a public website. Compared with a program installed on one computer:",
    cloud: [
      "Your data is backed up on the server, so a broken or stolen computer loses nothing.",
      "Open it from any device: the shop computer, your phone or home.",
      "All branches and staff see the same numbers instantly, with no files to move.",
      "Updates reach everyone at once, with no install on each machine.",
      "Each employee gets their own permissions, and every action is logged.",
      "No server or powerful computer needed on site.",
    ],
  },
  ar: {
    eyebrow: "الأسعار",
    title: "احسب تكلفة مشروعك",
    subtitle: "اختر نوع المشروع وعدد الصفحات والمميزات لتحصل على سعر تقريبي ومدة تنفيذ فورًا.",
    meta: "احسب تكلفة موقعك أو متجرك الإلكتروني أو نظام شركتك بالجنيه المصري. اختر نوع المشروع والصفحات والمميزات لتحصل على سعر تقريبي ومدة تنفيذ فورًا من مطوّر ويب مستقل في مصر.",
    cloudTitle: "ليه النظام على السيرفر أفضل من النظام المحلي؟",
    cloudIntro: "كل نظام بعمله بيشتغل على سيرفر، سواء معاه موقع أو من غيره. مقارنةً ببرنامج متسطّب على جهاز واحد:",
    cloud: [
      "بياناتك محفوظة على السيرفر بنسخ احتياطية، فلو الجهاز باظ أو اتسرق مش هتخسر حاجة.",
      "تفتحه من أي جهاز: كمبيوتر المحل أو موبايلك أو من البيت.",
      "كل الفروع والموظفين شايفين نفس الأرقام لحظيًا، من غير نقل ملفات.",
      "التحديثات بتوصل للكل مرة واحدة، من غير تسطيب على كل جهاز.",
      "كل موظف ليه صلاحيات خاصة بيه، وكل عملية متسجلة.",
      "مش محتاج سيرفر أو جهاز قوي في مكانك.",
    ],
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/pricing">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/pricing", text[lang].title, text[lang].meta);
}

export default async function PricingPage({ params }: PageProps<"/[lang]/pricing">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getMessages(lang);
  const content = await getSiteContent();
  const c = text[lang];

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": `${siteUrl()}/${lang}/pricing`, url: `${siteUrl()}/${lang}/pricing`, name: c.title, description: c.meta, inLanguage: lang }} />
      <section className="container-x pt-28 pb-14 sm:pt-32 sm:pb-20" aria-labelledby="pricing-title">
        <SectionHeading as="h1" eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} id="pricing-title" className="mb-10" />
        <PriceCalculator />
      </section>
      <section className="container-x pb-16" aria-labelledby="cloud-title">
        <div className="card p-6 sm:p-8">
          <h2 id="cloud-title" className="text-xl font-bold sm:text-2xl">{c.cloudTitle}</h2>
          <p className="mt-2 text-muted">{c.cloudIntro}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {c.cloud.map((item) => (
              <li key={item} className="flex gap-2">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBanner content={content} locale={lang} t={t} />
    </>
  );
}
