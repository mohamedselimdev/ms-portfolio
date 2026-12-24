import type { L } from "@/lib/types";

/**
 * Comparison pages for the "X or Y" questions clients ask before hiring
 * (e.g. "Shopify ولا متجر مبرمج؟", "WordPress or custom website").
 *
 * Rules for this file:
 * - Fair to both sides: each option gets real reasons to pick it. No invented numbers about other products.
 * - The custom side's price comes from the pricing calculator through `service`, never written here.
 * - The first two sentences of `answer` must answer the question on their own.
 */
export interface ComparePage {
  slug: string;
  /** Service page this comparison belongs to; its starting price is shown and it links back. */
  service: string;
  /** Date the content was last reviewed (YYYY-MM-DD). */
  updated: string;
  metaTitle: L;
  metaDescription: L;
  /** Visible H1, phrased as the question people search. */
  title: L;
  /** Short direct answer, two or three sentences. */
  answer: L;
  /** Column names: [ready-made option, custom option]. */
  columns: [L, L];
  rows: { label: L; a: L; b: L }[];
  pickA: { title: L; points: L };
  pickB: { title: L; points: L };
  faqs: { q: L; a: L }[];
}

const l = (en: string, ar: string): L => ({ en, ar });

export const COMPARE_PAGES: ComparePage[] = [
  {
    slug: "ready-made-store-vs-custom-store",
    service: "ecommerce-development",
    updated: "2026-12-24",
    metaTitle: l(
      "Shopify or a custom online store? An honest comparison",
      "متجر جاهز زي Shopify ولا متجر مبرمج خصيصًا؟ مقارنة صريحة",
    ),
    metaDescription: l(
      "Ready-made store platforms or a custom-coded store: cost over time, monthly fees, control, Arabic support and when each one is the right choice.",
      "مقارنة بين منصات المتاجر الجاهزة زي Shopify والمتجر المبرمج خصيصًا: التكلفة على المدى الطويل، الاشتراك الشهري، التحكم، دعم العربي، وإمتى تختار كل واحد.",
    ),
    title: l("Ready-made store (Shopify and similar) or a custom store?", "متجر جاهز (زي Shopify) ولا متجر مبرمج خصيصًا؟"),
    answer: l(
      "If you are testing an idea with a small catalogue and want to sell this week, a ready-made platform is usually the cheaper start. If you already sell, want no monthly platform fees, need your own order flow, cash on delivery and an Arabic admin built around how you work, a custom store pays off. Many people start on a platform and move to custom once sales are steady.",
      "لو بتجرب فكرة بعدد منتجات قليل وعايز تبيع الأسبوع ده، المنصة الجاهزة غالبًا بداية أرخص. لو أنت بتبيع فعلًا ومش عايز اشتراك شهري للمنصة، ومحتاج طريقة طلب خاصة بيك والدفع عند الاستلام ولوحة تحكم عربي متفصلة على شغلك، المتجر المبرمج بيستاهل. ناس كتير بتبدأ على منصة وبتنقل لمتجر خاص لما المبيعات تثبت.",
    ),
    columns: [l("Ready-made platform", "منصة جاهزة"), l("Custom-coded store", "متجر مبرمج خصيصًا")],
    rows: [
      {
        label: l("Upfront cost", "التكلفة في الأول"),
        a: l("Low: a theme and setup.", "قليلة: قالب وتجهيز."),
        b: l("Higher: you pay once to build it.", "أعلى: بتدفع مرة واحدة عشان يتبني."),
      },
      {
        label: l("Monthly cost", "التكلفة الشهرية"),
        a: l("Platform subscription, paid apps and on some plans a fee per sale.", "اشتراك المنصة وتطبيقات مدفوعة، وفي بعض الباقات نسبة على كل بيعة."),
        b: l("Hosting only, usually small. No fee per sale from me.", "استضافة بس، وغالبًا مبلغ بسيط. مفيش نسبة على البيع."),
      },
      {
        label: l("Time to launch", "وقت الإطلاق"),
        a: l("Days.", "أيام."),
        b: l("A few weeks, depending on features.", "كام أسبوع حسب المميزات."),
      },
      {
        label: l("Control over design and flow", "التحكم في الشكل وطريقة الطلب"),
        a: l("Limited to what the theme and apps allow.", "في حدود اللي القالب والتطبيقات بتسمح بيه."),
        b: l("Full: checkout, shipping rules and admin are built for you.", "كامل: الطلب والشحن ولوحة التحكم متفصلين عليك."),
      },
      {
        label: l("Arabic and right-to-left", "العربي والاتجاه من اليمين"),
        a: l("Depends on the theme; often needs fixes.", "حسب القالب، وغالبًا محتاج تظبيط."),
        b: l("Built Arabic-first from the start.", "مبني بالعربي من الأول."),
      },
      {
        label: l("Cash on delivery and local shipping", "الدفع عند الاستلام والشحن المحلي"),
        a: l("Possible, often through extra apps.", "ممكن، وغالبًا بتطبيقات إضافية."),
        b: l("Part of the core order flow.", "جزء أساسي من طريقة الطلب."),
      },
      {
        label: l("Who owns the code and data", "مين يملك الكود والبيانات"),
        a: l("The platform hosts it; you can export your data.", "المنصة هي اللي مستضيفاه، وتقدر تصدّر بياناتك."),
        b: l("You own the code, the data and the domain.", "أنت مالك الكود والبيانات والدومين."),
      },
      {
        label: l("Maintenance", "الصيانة"),
        a: l("The platform handles updates.", "المنصة بتتولى التحديثات."),
        b: l("Needs a developer for changes and updates.", "محتاج مبرمج للتعديلات والتحديثات."),
      },
    ],
    pickA: {
      title: l("Pick a ready-made platform if", "اختار منصة جاهزة لو"),
      points: l(
        "You are testing a new product or idea\nYou have a small catalogue and a tight budget now\nYou need to start selling within days\nYou are fine with the platform's design and checkout limits",
        "بتجرب منتج أو فكرة جديدة\nعندك منتجات قليلة وميزانية محدودة دلوقتي\nمحتاج تبدأ تبيع خلال أيام\nمش فارق معاك حدود القالب وطريقة الطلب بتاعة المنصة",
      ),
    },
    pickB: {
      title: l("Pick a custom store if", "اختار متجر مبرمج لو"),
      points: l(
        "You already have steady orders and the monthly fees add up\nYou need your own order flow, shipping zones or wholesale prices\nYou want an Arabic admin, stock and sales reports in one place\nYou want to own the code and not depend on a platform's plans",
        "عندك طلبات ثابتة والاشتراكات الشهرية بقت مبلغ\nمحتاج طريقة طلب خاصة أو مناطق شحن أو أسعار جملة\nعايز لوحة تحكم عربي فيها المخزون وتقارير المبيعات في مكان واحد\nعايز تملك الكود ومتبقاش معتمد على باقات منصة",
      ),
    },
    faqs: [
      {
        q: l("Can I move from Shopify to a custom store later?", "ينفع أنقل من Shopify لمتجر مبرمج بعدين؟"),
        a: l(
          "Yes. Products, customers and orders can be exported and imported into the new store, and old links can be redirected so you keep your Google visibility.",
          "أيوه. المنتجات والعملاء والطلبات بتتصدّر وتتنقل للمتجر الجديد، واللينكات القديمة بتتحول للجديدة عشان متخسرش ظهورك على جوجل.",
        ),
      },
      {
        q: l("Is a custom store harder to manage?", "المتجر المبرمج أصعب في الإدارة؟"),
        a: l(
          "No. You get an admin panel in Arabic to add products, change prices and follow orders without touching code. Changes to how the store works need a developer.",
          "لا. بتستلم لوحة تحكم بالعربي تضيف منها المنتجات وتغير الأسعار وتتابع الطلبات من غير ما تلمس كود. أما التعديل على طريقة شغل المتجر نفسه فمحتاج مبرمج.",
        ),
      },
      {
        q: l("Which one is better for Google?", "أنهي واحد أحسن لجوجل؟"),
        a: l(
          "Both can rank. A custom store gives full control over page speed, titles and structured data; a platform gives good defaults with less control. Content and reviews matter more than the platform.",
          "الاتنين ممكن يظهروا. المتجر المبرمج بيديك تحكم كامل في السرعة والعناوين وبيانات جوجل، والمنصة بتديك إعدادات كويسة بتحكم أقل. المحتوى والتقييمات بيفرقوا أكتر من نوع المنصة.",
        ),
      },
    ],
  },
  {
    slug: "wordpress-vs-custom-website",
    service: "website-development",
    updated: "2026-12-24",
    metaTitle: l("WordPress or a custom-coded website? Which to choose", "ووردبريس ولا موقع مبرمج خصيصًا؟ تختار إيه"),
    metaDescription: l(
      "WordPress or a custom-coded website: cost, speed, security, editing and when each one fits. A fair comparison from a web developer in Egypt.",
      "ووردبريس ولا موقع مبرمج خصيصًا: التكلفة، السرعة، الحماية، سهولة التعديل، وإمتى يناسبك كل واحد. مقارنة صريحة من مبرمج مواقع في مصر.",
    ),
    title: l("WordPress or a custom-coded website?", "ووردبريس ولا موقع مبرمج خصيصًا؟"),
    answer: l(
      "For a blog or a content site you will edit every day, WordPress is a solid, cheap choice. For a fast company site, a booking or ordering flow, or anything tied to your own data, a custom site is faster, needs fewer plugins and has less to keep patched. The right choice depends on what the site must do, not on which is more popular.",
      "لو موقعك مدونة أو محتوى بتعدله كل يوم، ووردبريس اختيار كويس ورخيص. لو محتاج موقع شركة سريع، أو حجز أو طلبات، أو حاجة مربوطة ببياناتك، الموقع المبرمج بيبقى أسرع وبإضافات أقل وحاجات أقل محتاجة تحديث أمني. الاختيار الصح بيعتمد على الموقع هيعمل إيه، مش على مين الأشهر.",
    ),
    columns: [l("WordPress", "ووردبريس"), l("Custom-coded site", "موقع مبرمج خصيصًا")],
    rows: [
      {
        label: l("Upfront cost", "التكلفة في الأول"),
        a: l("Low with a ready theme.", "قليلة مع قالب جاهز."),
        b: l("Higher: built for your content and flows.", "أعلى: متفصل على محتواك وطريقة شغلك."),
      },
      {
        label: l("Speed", "السرعة"),
        a: l("Good if kept lean; heavy themes and plugins slow it down.", "كويسة لو خفيف، والقوالب والإضافات التقيلة بتبطّأه."),
        b: l("Fast by default: only the code the site needs.", "سريع من الأساس: بس الكود اللي الموقع محتاجه."),
      },
      {
        label: l("Security upkeep", "متابعة الحماية"),
        a: l("Core, theme and plugins need regular updates.", "النواة والقالب والإضافات محتاجين تحديث دايمًا."),
        b: l("Smaller attack surface; fewer moving parts to update.", "نقاط ضعف أقل وحاجات أقل محتاجة تحديث."),
      },
      {
        label: l("Editing content", "تعديل المحتوى"),
        a: l("Very easy: the built-in editor.", "سهل جدًا: المحرر الجاهز."),
        b: l("Through an admin panel made for your pages.", "من لوحة تحكم معمولة لصفحاتك."),
      },
      {
        label: l("Custom features", "مميزات خاصة"),
        a: l("Through plugins, which can conflict.", "عن طريق إضافات، وممكن تتعارض مع بعض."),
        b: l("Built in, working together from the start.", "متبنية جوه الموقع وشغالة مع بعض من الأول."),
      },
      {
        label: l("Hosting", "الاستضافة"),
        a: l("Needs a PHP server and a database.", "محتاج سيرفر PHP وقاعدة بيانات."),
        b: l("Can run on fast, low-cost cloud hosting.", "ممكن يشتغل على استضافة سحابية سريعة وتكلفتها قليلة."),
      },
    ],
    pickA: {
      title: l("Pick WordPress if", "اختار ووردبريس لو"),
      points: l(
        "The site is mostly articles or a blog\nSeveral people will publish content every day\nYou want the lowest start cost with a ready theme\nYou have someone to keep plugins updated",
        "الموقع أغلبه مقالات أو مدونة\nفي أكتر من حد هينشر محتوى كل يوم\nعايز أقل تكلفة بداية بقالب جاهز\nعندك حد يتابع تحديث الإضافات",
      ),
    },
    pickB: {
      title: l("Pick a custom site if", "اختار موقع مبرمج لو"),
      points: l(
        "Speed and a clean look are part of your brand\nYou need booking, ordering or a dashboard tied to your data\nYou do not want to manage plugin updates\nYou want a site that does exactly what your business needs",
        "السرعة والشكل النضيف جزء من البراند بتاعك\nمحتاج حجز أو طلبات أو لوحة تحكم مربوطة ببياناتك\nمش عايز تتابع تحديثات إضافات\nعايز موقع بيعمل اللي شغلك محتاجه بالظبط",
      ),
    },
    faqs: [
      {
        q: l("Is WordPress bad?", "هو ووردبريس وحش؟"),
        a: l(
          "No. It powers a large part of the web and is a good fit for content sites. Problems usually come from heavy themes, too many plugins and missed updates.",
          "لا. ووردبريس شغال عليه جزء كبير من مواقع الإنترنت ومناسب جدًا لمواقع المحتوى. المشاكل غالبًا بتيجي من القوالب التقيلة والإضافات الكتير والتحديثات اللي بتتنسي.",
        ),
      },
      {
        q: l("Can I edit a custom site myself?", "أقدر أعدل الموقع المبرمج بنفسي؟"),
        a: l(
          "Yes, the parts you need to change, such as text, images, projects or prices, through an admin panel. Changing the layout or adding features needs a developer.",
          "أيوه، الأجزاء اللي محتاج تغيرها زي النصوص والصور والأعمال والأسعار من لوحة تحكم. أما تغيير التصميم أو إضافة مميزات فمحتاج مبرمج.",
        ),
      },
      {
        q: l("Can you move my WordPress site to a custom one?", "ممكن تنقل موقعي من ووردبريس لموقع مبرمج؟"),
        a: l(
          "Yes. Pages and posts are moved over and old links are redirected to the new ones, so you keep your Google visibility.",
          "أيوه. الصفحات والمقالات بتتنقل، واللينكات القديمة بتتحول للجديدة عشان متخسرش ظهورك على جوجل.",
        ),
      },
    ],
  },
];

export const getComparePage = (slug: string) => COMPARE_PAGES.find((p) => p.slug === slug);

export const comparesFor = (service: string) => COMPARE_PAGES.filter((p) => p.service === service);
