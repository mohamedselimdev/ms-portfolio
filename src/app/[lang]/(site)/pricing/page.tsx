import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getMessages } from "@/i18n";
import { isLocale, tl } from "@/i18n/config";
import { pageMeta } from "@/lib/metadata";
import { getSiteContent } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PriceCalculator } from "@/components/ui/PriceCalculator";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { siteUrl } from "@/lib/utils";
import { PROJECT_TYPES, egp, startingPrice } from "@/lib/pricing";

const text = {
  en: {
    eyebrow: "Pricing",
    title: "Estimate your project cost",
    subtitle: "Pick your project type, pages and features to get an instant price range and timeline.",
    meta: "Estimate the cost and timeline of your website, online store or business system in EGP. Pick the project type, pages and features to get an instant price range from a freelance developer in Egypt.",
    startTitle: "Starting prices",
    startIntro: "Each price covers a custom design in one language. Extra pages, features or a second language add to it.",
    startCols: ["Project", "Starts from", "Working days"],
    pages: (n: number) => (n === 1 ? "One page" : `Up to ${n} pages`),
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
    startTitle: "الأسعار بتبدأ من كام؟",
    startIntro: "السعر شامل تصميم مخصص بلغة واحدة. الصفحات أو المميزات الزيادة أو اللغة التانية بتزوده.",
    startCols: ["المشروع", "يبدأ من حوالي", "أيام العمل"],
    pages: (n: number) => (n === 1 ? "صفحة واحدة" : `لحد ${n} صفحة`),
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
  const prices = PROJECT_TYPES.map((x) => startingPrice(x.id));

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": `${siteUrl()}/${lang}/pricing`, url: `${siteUrl()}/${lang}/pricing`, name: c.title, description: c.meta, inLanguage: lang, mainEntity: { "@type": "OfferCatalog", name: c.startTitle, itemListElement: prices.map((x) => ({ "@type": "Offer", name: tl(x.label, lang), priceSpecification: { "@type": "PriceSpecification", minPrice: x.price, priceCurrency: "EGP" } })) } }} />
      <section className="container-x pt-28 pb-14 sm:pt-32 sm:pb-20" aria-labelledby="pricing-title">
        <SectionHeading as="h1" eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} id="pricing-title" className="mb-10" />
        <PriceCalculator whatsapp={content.settings.whatsapp} />
      </section>
      <section className="container-x pb-10" aria-labelledby="start-title">
        <div className="card p-5 sm:p-8">
          <h2 id="start-title" className="text-xl font-bold sm:text-2xl">{c.startTitle}</h2>
          <p className="mt-2 text-muted">{c.startIntro}</p>
          <table className="mt-5 w-full text-start text-sm sm:text-base">
            <thead>
              <tr className="border-b border-line-strong text-muted">
                {c.startCols.map((x) => (
                  <th key={x} scope="col" className="py-2 pe-3 text-start font-medium last:pe-0">{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {prices.map((x) => (
                <tr key={x.label.en} className="border-b border-line-strong align-top last:border-0">
                  <th scope="row" className="py-3 pe-3 text-start font-semibold">
                    {tl(x.label, lang)}
                    <span className="mt-1 block text-xs font-normal text-muted sm:text-sm">{[c.pages(x.pages), ...x.includes.map((i) => tl(i, lang))].join(lang === "ar" ? "، " : ", ")}</span>
                  </th>
                  <td className="py-3 pe-3 font-semibold whitespace-nowrap tabular-nums">{egp(x.price, lang)}</td>
                  <td className="py-3 tabular-nums">{x.days}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
