import type { L } from "@/lib/types";
import { egp, startingPrice, type FeatureId, type ProjectTypeId } from "@/lib/pricing";

/**
 * Dedicated landing pages, one per commercial service people search for
 * (e.g. "برمجة متجر إلكتروني", "نظام مخازن ومبيعات", "e-commerce developer Egypt").
 *
 * Rules for this file:
 * - Every claim must be true of Mohamed's real work. Projects are referenced by CMS slug and only
 *   rendered when that project exists and is published, so nothing here invents a client or result.
 * - No prices, sales figures or reviews are written here: `cost` names calculator scopes and the numbers come from there.
 * - One page per service, never one page per city.
 */
export interface ServicePage {
  slug: string;
  /** Cost question, answered with the calculator's own numbers for these scopes. The first is the cheapest. */
  cost: { q: L; scopes: { type: ProjectTypeId; features?: FeatureId[] }[] };
  icon: string;
  /** <title> without the name suffix (the layout template adds it). */
  metaTitle: L;
  metaDescription: L;
  /** Visible H1. */
  title: L;
  /** Short line under the H1. */
  lead: L;
  /** Two or three short paragraphs: who it is for and how it works. */
  body: L;
  /** One feature per line. */
  features: L;
  /** Real projects (CMS slugs) that show this service. */
  projects: string[];
  faqs: { q: L; a: L }[];
}

const l = (en: string, ar: string): L => ({ en, ar });

/** Date the service pages were last reviewed (YYYY-MM-DD). Update it when their content changes. */
export const SERVICES_UPDATED = "2026-12-24";

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "ecommerce-development",
    cost: {
      q: l("How much does an online store cost in Egypt?", "تكلفة إنشاء متجر إلكتروني في مصر كام؟"),
      scopes: [{ type: "store" }],
    },
    icon: "shopping-cart",
    metaTitle: l("E-commerce Store Development in Egypt", "برمجة وتصميم متجر إلكتروني في مصر"),
    metaDescription: l(
      "Custom online stores in Arabic and English for shops in Cairo, Giza, 6th of October and across Egypt: catalog, cart, checkout, WhatsApp orders and an admin panel.",
      "برمجة متجر إلكتروني من الصفر بالعربي والإنجليزي للمحلات والشركات في القاهرة والجيزة و6 أكتوبر وكل مصر: منتجات وسلة ودفع وطلبات واتساب ولوحة تحكم.",
    ),
    title: l("E-commerce store development", "برمجة متجر إلكتروني من الصفر"),
    lead: l(
      "A store you own, built around how your shop actually sells: online, by WhatsApp and at the counter.",
      "متجر ملكك بالكامل، مبني على طريقة بيعك الحقيقية: أونلاين وعلى واتساب ومن داخل المحل.",
    ),
    body: l(
      "I build online stores from scratch for shops and brands in Egypt, with Arabic as a real right-to-left layout and an English version when you need it. Your customers browse, add to cart and order in a few taps on their phone, and you run products, orders, stock and coupons from your own dashboard without calling a developer.\n\nThe stores I have shipped include Hema Phone, a phones and accessories shop in 6th of October City, and Al Doktor, a dates and natural products store. Both run on their own domains with an admin panel the owner uses every day.\n\nIf you take orders on WhatsApp today, the store can keep that habit: the order is saved on the site and the customer confirms it in one tap. Online card payment can be added when you are ready.",
      "أبني متاجر إلكترونية من الصفر للمحلات والعلامات التجارية في مصر، بالعربي بتخطيط من اليمين لليسار فعلًا، ومعه نسخة إنجليزي لو احتجتها. العميل يتصفح ويضيف للسلة ويطلب من موبايله في خطوات قليلة، وأنت تدير المنتجات والطلبات والمخزون والكوبونات من لوحة تحكم خاصة بك من غير ما ترجع لمبرمج.\n\nمن المتاجر اللي سلمتها: هيما فون، محل موبايلات وإكسسوارات في مدينة 6 أكتوبر، والدكتور، متجر تمور ومنتجات طبيعية. الاتنين شغالين على دومين خاص ومعاهم لوحة تحكم بيستخدمها صاحب المحل كل يوم.\n\nولو بتستقبل طلباتك على واتساب حاليًا، المتجر يحافظ على نفس العادة: الطلب يتسجل على الموقع والعميل يأكده بضغطة واحدة. والدفع بالكارت أونلاين يتضاف وقت ما تكون جاهز.",
    ),
    features: l(
      "Arabic (RTL) and English storefront that works well on phones\nCategories, brands, search and product pages with photos\nCart and short checkout, delivery or pickup\nWhatsApp order confirmation with a ready-made message\nAdmin panel: products, orders, stock, coupons, shipping rates\nStaff accounts with roles, and alerts for new orders\nSearch-engine setup: titles, sitemap and product structured data\nHosting on Cloudflare with your own domain and HTTPS",
      "واجهة متجر بالعربي (من اليمين لليسار) وبالإنجليزي مناسبة للموبايل\nأقسام وماركات وبحث وصفحات منتجات بالصور\nسلة ودفع مختصر مع توصيل أو استلام من الفرع\nتأكيد الطلب على واتساب برسالة جاهزة\nلوحة تحكم: المنتجات والطلبات والمخزون والكوبونات وأسعار الشحن\nحسابات للموظفين بصلاحيات وتنبيهات بالطلبات الجديدة\nتجهيز لمحركات البحث: العناوين وخريطة الموقع وبيانات المنتجات المنظمة\nاستضافة على Cloudflare بدومين خاص وHTTPS",
    ),
    projects: ["hema-phone", "aldoctor-dates", "shrouk", "elshafey-fertilizers"],
    faqs: [
      {
        q: l("Do you build the store from scratch or on a platform like Shopify?", "بتبرمج المتجر من الصفر ولا على منصة زي شوبيفاي؟"),
        a: l(
          "From scratch, with my own code, so there are no monthly platform fees and you own the site and its data. If a ready platform suits you better, I will tell you honestly.",
          "من الصفر بكود خاص، فمفيش اشتراك شهري لمنصة والموقع وبياناته ملكك. ولو منصة جاهزة أنسب ليك هقولك بصراحة.",
        ),
      },
      {
        q: l("Can customers order on WhatsApp?", "ينفع العميل يطلب على واتساب؟"),
        a: l(
          "Yes. The order is saved on the site first, then the customer sends a pre-filled WhatsApp message with the order details, so nothing gets lost in chats.",
          "أيوه. الطلب بيتسجل على الموقع الأول، وبعدها العميل يبعت رسالة واتساب جاهزة فيها تفاصيل الطلب، فمفيش طلب بيضيع في الشات.",
        ),
      },
      {
        q: l("Do you work with shops outside Cairo?", "بتشتغل مع محلات بره القاهرة؟"),
        a: l(
          "Yes. I work remotely with clients in Cairo, Giza, 6th of October, Sheikh Zayed and the rest of Egypt, and with clients abroad.",
          "أيوه. بشتغل عن بُعد مع عملاء في القاهرة والجيزة و6 أكتوبر والشيخ زايد وباقي مصر، ومع عملاء بره مصر كمان.",
        ),
      },
    ],
  },
  {
    slug: "inventory-sales-systems",
    cost: {
      q: l("How much does an inventory and sales system cost?", "تكلفة نظام المخازن والمبيعات كام؟"),
      scopes: [{ type: "system" }, { type: "webapp" }],
    },
    icon: "database",
    metaTitle: l("Inventory, Sales & POS System Development", "برمجة نظام مخازن ومبيعات ونقاط بيع"),
    metaDescription: l(
      "Custom inventory, sales and point-of-sale systems in Arabic for shops and companies in Egypt: branches, stock, purchasing, returns, roles and reports.",
      "برمجة نظام إدارة مخازن ومبيعات وكاشير بالعربي للمحلات والشركات في مصر: فروع ومخزون ومشتريات ومرتجعات وصلاحيات وتقارير.",
    ),
    title: l("Inventory, sales and POS systems", "برمجة أنظمة المخازن والمبيعات ونقاط البيع"),
    lead: l(
      "One system for stock, sales and branches, so the numbers in the shop match the numbers on the screen.",
      "نظام واحد للمخزون والمبيعات والفروع، عشان أرقام المحل تطابق الأرقام اللي على الشاشة.",
    ),
    body: l(
      "When stock lives in a notebook and sales live in WhatsApp, you lose track of what is left and who sold what. I build Arabic-first systems that keep inventory, purchasing, sales, returns and cash in one place, with a point of sale for the counter that uses the same stock as your online store.\n\nI have built this kind of system for an optical chain with several branches (Shams), a fertilizer company (El Shafey) and the Al Doktor store, whose point of sale shares stock with the website. Each staff member only sees the screens their role allows, and sensitive actions are written to an audit log.",
      "لما المخزون يبقى في كشكول والمبيعات على واتساب، بتتوه في الباقي ومين باع إيه. بأبني أنظمة بالعربي الأول بتجمع المخزون والمشتريات والمبيعات والمرتجعات والخزنة في مكان واحد، ومعاها نقطة بيع (كاشير) للمحل بتسحب من نفس مخزون المتجر الإلكتروني.\n\nبنيت النوع ده من الأنظمة لسلسلة محلات نظارات بأكتر من فرع (شمس)، ولشركة أسمدة (الشافعي)، ولمتجر الدكتور اللي الكاشير بتاعه بيشارك نفس مخزون الموقع. كل موظف بيشوف بس الشاشات اللي صلاحيته تسمح بيها، والعمليات الحساسة بتتسجل في سجل مراجعة.",
    ),
    features: l(
      "Stock per branch, transfers and low-stock visibility\nPoint of sale (cashier) for in-store orders\nPurchasing, suppliers and returns\nCustomers, invoices and printable receipts\nRoles and permissions per employee and branch\nAudit log of sensitive actions\nReports by date range with export\nArabic interface with Egyptian pound formatting",
      "مخزون لكل فرع وتحويلات ومتابعة النواقص\nنقطة بيع (كاشير) لطلبات المحل\nمشتريات وموردين ومرتجعات\nعملاء وفواتير وإيصالات للطباعة\nصلاحيات لكل موظف ولكل فرع\nسجل مراجعة للعمليات الحساسة\nتقارير بالفترة مع التصدير\nواجهة عربية بتنسيق الجنيه المصري",
    ),
    projects: ["shams", "elshafey-fertilizers", "aldoctor-dates", "hesban"],
    faqs: [
      {
        q: l("Does the system work for more than one branch?", "النظام ينفع لأكتر من فرع؟"),
        a: l(
          "Yes. Stock, staff permissions and reports can be split by branch, with transfers between branches recorded so totals stay correct.",
          "أيوه. المخزون وصلاحيات الموظفين والتقارير بتتقسم حسب الفرع، والتحويل بين الفروع بيتسجل فالأرصدة متختلش.",
        ),
      },
      {
        q: l("Can it be connected to my online store?", "ينفع يتربط بالمتجر الإلكتروني بتاعي؟"),
        a: l(
          "Yes. The point of sale and the website can share the same products and stock, as in the Al Doktor store.",
          "أيوه. الكاشير والموقع ممكن يشتغلوا على نفس المنتجات ونفس المخزون، زي متجر الدكتور.",
        ),
      },
      {
        q: l("Is it a web system or a desktop program?", "النظام ويب ولا برنامج على الكمبيوتر؟"),
        a: l(
          "Usually a web system you open from any phone or computer. For shops with unreliable internet, an offline desktop point of sale is also possible.",
          "غالبًا نظام ويب بيفتح من أي موبايل أو كمبيوتر. وللمحلات اللي النت عندها مش ثابت، ممكن نقطة بيع على الكمبيوتر تشتغل من غير إنترنت.",
        ),
      },
      {
        q: l("Who owns the data?", "البيانات ملك مين؟"),
        a: l(
          "You do. The system runs on your own account and domain, and you can export your data.",
          "ملكك إنت. النظام بيشتغل على حسابك ودومينك، وتقدر تصدّر بياناتك.",
        ),
      },
    ],
  },
  {
    slug: "booking-systems",
    cost: {
      q: l("How much does a booking system cost?", "تكلفة نظام الحجز كام؟"),
      scopes: [{ type: "business", features: ["booking"] }, { type: "webapp" }],
    },
    icon: "workflow",
    metaTitle: l("Online Booking Systems for Clinics & Services", "برمجة نظام حجز مواعيد أونلاين للعيادات والخدمات"),
    metaDescription: l(
      "Online booking systems in Arabic and English for clinics, centers and consultants in Egypt: doctor schedules, no double bookings, WhatsApp confirmation and a dashboard.",
      "برمجة نظام حجز مواعيد أونلاين بالعربي والإنجليزي للعيادات والمراكز والاستشاريين في مصر: جداول الأطباء ومنع تكرار الحجز وتأكيد واتساب ولوحة تحكم.",
    ),
    title: l("Online booking systems", "برمجة أنظمة الحجز أونلاين"),
    lead: l(
      "Patients and clients book a free slot themselves, and your team sees every booking in one place.",
      "المريض أو العميل يحجز ميعاد فاضي بنفسه، وفريقك يشوف كل الحجوزات في مكان واحد.",
    ),
    body: l(
      "Taking bookings by phone and WhatsApp leads to double bookings and missed follow-ups. I build booking systems that compute free times from each doctor's or consultant's schedule, so two people can never take the same slot, and confirm the booking on WhatsApp.\n\nBasaer Medical Center, an eye clinic in 6th of October City, uses this kind of system with a dashboard for reception, doctors and management. I also built booking for a physiotherapy clinic with separate kids and adults centers, and viewing bookings for real estate consultants.",
      "الحجز بالتليفون وعلى واتساب بيعمل تكرار في المواعيد ومتابعات بتضيع. بأبني أنظمة حجز بتحسب المواعيد الفاضية من جدول كل دكتور أو استشاري، فمستحيل اتنين ياخدوا نفس الميعاد، والحجز بيتأكد على واتساب.\n\nمركز بصائر لطب وجراحة العيون في مدينة 6 أكتوبر شغال بنظام من النوع ده، مع لوحة تحكم للاستقبال والأطباء والإدارة. وبنيت كمان حجز لعيادة علاج طبيعي بمركزين للأطفال والكبار، وحجز معاينات لاستشاريين عقاريين.",
    ),
    features: l(
      "Booking wizard: service, doctor, free date and time, patient details\nRules you control: slot length, daily capacity, booking window\nNo double bookings, plus a waitlist for full days\nWhatsApp confirmation with a pre-filled message\nManage or cancel a booking without an account\nDashboard for reception, doctors and management with roles\nArabic and English pages with search-engine setup",
      "خطوات حجز: الخدمة والدكتور والميعاد الفاضي وبيانات المريض\nقواعد بتتحكم فيها: مدة الكشف والعدد اليومي وفترة الحجز\nمنع تكرار الحجز وقائمة انتظار للأيام الممتلئة\nتأكيد على واتساب برسالة جاهزة\nتعديل أو إلغاء الحجز من غير حساب\nلوحة تحكم للاستقبال والأطباء والإدارة بصلاحيات\nصفحات بالعربي والإنجليزي مجهزة لمحركات البحث",
    ),
    projects: ["basaer-medical-center", "life-clinic-physiotherapy", "hager-el-desouky", "ryadom"],
    faqs: [
      {
        q: l("Does the patient need to pay online?", "لازم المريض يدفع أونلاين؟"),
        a: l(
          "No. Most clinics I work with confirm by WhatsApp and take payment at the clinic. Online payment can be added if you want it.",
          "لا. أغلب العيادات اللي بشتغل معاها بتأكد على واتساب والدفع في العيادة. والدفع أونلاين يتضاف لو حابب.",
        ),
      },
      {
        q: l("Can each doctor have a different schedule?", "ينفع كل دكتور يبقى له جدول مختلف؟"),
        a: l(
          "Yes. Each doctor has their own days, hours and capacity, and you can block days off from the dashboard.",
          "أيوه. كل دكتور له أيامه وساعاته وعدد حالاته، وتقدر تقفل أيام الإجازات من لوحة التحكم.",
        ),
      },
      {
        q: l("Does it work for businesses other than clinics?", "ينفع لأنشطة غير العيادات؟"),
        a: l(
          "Yes: consultants, real estate viewings, training centers and any service sold by appointment.",
          "أيوه: الاستشاريين ومعاينات العقارات ومراكز التدريب وأي خدمة بتتباع بميعاد.",
        ),
      },
    ],
  },
  {
    slug: "business-management-systems",
    cost: {
      q: l("How much does a business management system cost?", "تكلفة نظام إدارة الشركات كام؟"),
      scopes: [{ type: "system" }, { type: "webapp" }],
    },
    icon: "briefcase",
    metaTitle: l("Custom Business Management Software", "برمجة أنظمة إدارة الشركات وبرمجيات مخصصة"),
    metaDescription: l(
      "Custom software for companies in Egypt: accounting ledgers, branches, employees and permissions, operations and internal tools, in Arabic first.",
      "برمجة أنظمة إدارة الشركات وبرمجيات مخصصة في مصر: حسابات الفروع والموظفين والصلاحيات والتشغيل والأدوات الداخلية، بالعربي أولًا.",
    ),
    title: l("Business management systems and custom software", "برمجة أنظمة إدارة الشركات والبرمجيات المخصصة"),
    lead: l(
      "Software shaped around your company's own workflow, instead of bending your work to fit a generic tool.",
      "برنامج متفصل على طريقة شغل شركتك، بدل ما تغيّر شغلك عشان يناسب أداة عامة.",
    ),
    body: l(
      "Many companies run on spreadsheets and group chats until something breaks: a wrong balance, a lost request, a staff member who still has access after leaving. I design and build internal systems that fit your process, with clear roles, a log of who did what, and reports you can trust.\n\nExamples from my own work: Al-Daftar, an Arabic ledger for businesses with several branches, money in and out and per-branch permissions; the Shams operations platform for a retail chain; and team and project management backends. I start with a short discovery call to map your process before writing any code.",
      "شركات كتير بتشتغل على شيتات وجروبات واتساب لحد ما حاجة تبوظ: رصيد غلط، طلب ضاع، موظف ساب الشغل ولسه معاه صلاحية. بصمم وأبرمج أنظمة داخلية على مقاس طريقة شغلك، بصلاحيات واضحة وسجل بمين عمل إيه وتقارير تقدر تثق فيها.\n\nأمثلة من شغلي: الدفتر، نظام حسابات بالعربي للشركات اللي عندها أكتر من فرع، بالداخل والخارج وصلاحيات لكل فرع؛ ومنصة شمس للتشغيل لسلسلة محلات؛ وأنظمة خلفية لإدارة الفرق والمشاريع. ببدأ بمكالمة قصيرة أفهم فيها طريقة شغلك قبل ما أكتب أي كود.",
    ),
    features: l(
      "Discovery call and a written scope before development\nBranches, departments and employees with permissions\nMoney in and out, transfers and balances\nRequests, approvals and task tracking\nAudit log and protection against duplicate entries\nReports and exports for management\nWorks on phones and computers, in Arabic and English",
      "مكالمة لفهم الشغل ونطاق مكتوب قبل التنفيذ\nفروع وأقسام وموظفين بصلاحيات\nداخل وخارج وتحويلات وأرصدة\nطلبات وموافقات ومتابعة مهام\nسجل مراجعة وحماية من تكرار الإدخال\nتقارير وتصدير للإدارة\nيشتغل على الموبايل والكمبيوتر بالعربي والإنجليزي",
    ),
    projects: ["al-daftar", "shams", "noor-business-os", "collabflow"],
    faqs: [
      {
        q: l("I'm not sure what system I need. Where do we start?", "مش عارف محتاج نظام إيه بالظبط، نبدأ منين؟"),
        a: l(
          "With a short call. You describe how work flows today and where it breaks, and I come back with a written scope, a timeline and a price.",
          "بمكالمة قصيرة. تحكيلي الشغل ماشي إزاي النهارده وبيقف فين، وأرجعلك بنطاق مكتوب ومدة وسعر.",
        ),
      },
      {
        q: l("Can the system grow later?", "ينفع النظام يكبر بعدين؟"),
        a: l(
          "Yes. I build in modules, so we can start with the most urgent part and add the rest in later phases.",
          "أيوه. ببني على مراحل، فنبدأ بالجزء الأهم ونضيف الباقي بعدين.",
        ),
      },
      {
        q: l("How is payment split?", "الدفع بيتقسم إزاي؟"),
        a: l(
          "Usually 50% at the start, 25% after the demo and 25% on final delivery.",
          "غالبًا 50% في البداية و25% بعد العرض التجريبي و25% عند التسليم النهائي.",
        ),
      },
    ],
  },
  {
    slug: "admin-dashboards",
    cost: {
      q: l("How much does an admin dashboard cost?", "تكلفة لوحة التحكم كام؟"),
      scopes: [{ type: "system" }],
    },
    icon: "layout-grid",
    metaTitle: l("Admin Dashboard & Web App Development", "برمجة لوحات التحكم وتطبيقات الويب"),
    metaDescription: l(
      "Admin dashboards and web applications for stores, clinics and companies in Egypt: orders, users, roles, analytics and content editing without code.",
      "برمجة لوحات تحكم وتطبيقات ويب للمتاجر والعيادات والشركات في مصر: الطلبات والمستخدمين والصلاحيات والإحصائيات وتعديل المحتوى من غير كود.",
    ),
    title: l("Admin dashboards and web applications", "برمجة لوحات التحكم وتطبيقات الويب"),
    lead: l(
      "The private side of your website, where your team runs orders, bookings, content and reports.",
      "الجزء الخاص بموقعك اللي فريقك بيدير منه الطلبات والحجوزات والمحتوى والتقارير.",
    ),
    body: l(
      "A good dashboard is the part of the project you use every day. I build admin panels and web apps where each screen does one job clearly: orders and their status, bookings, products, users and roles, analytics and site content, all editable without touching code.\n\nEvery client project I deliver comes with one, including the Hema Phone and Basaer Medical Center dashboards. This website is another example: its whole content, from the hero to each case study, is edited from a dashboard I built.",
      "لوحة التحكم الكويسة هي الجزء اللي بتستخدمه كل يوم. ببني لوحات تحكم وتطبيقات ويب كل شاشة فيها بتعمل حاجة واحدة بوضوح: الطلبات وحالتها، الحجوزات، المنتجات، المستخدمين والصلاحيات، الإحصائيات ومحتوى الموقع، وكل ده بيتعدل من غير كود.\n\nكل مشروع بسلمه لعميل بيبقى معاه لوحة تحكم، زي لوحة هيما فون ولوحة مركز بصائر. والموقع ده نفسه مثال تاني: كل محتواه، من أول الصفحة الرئيسية لحد كل دراسة حالة، بيتعدل من لوحة تحكم أنا بانيها.",
    ),
    features: l(
      "Overview with the numbers that matter to you\nOrders, bookings or requests with status and filters\nUsers, roles and permissions, with secure sign-in\nContent editing for pages, products and images\nAlerts for new orders or bookings\nAnalytics and reports\nFast, mobile-friendly and bilingual",
      "صفحة رئيسية بالأرقام اللي تهمك\nالطلبات أو الحجوزات بحالتها وفلاتر\nمستخدمين وصلاحيات وتسجيل دخول آمن\nتعديل محتوى الصفحات والمنتجات والصور\nتنبيهات بالطلبات أو الحجوزات الجديدة\nإحصائيات وتقارير\nسريعة ومناسبة للموبايل وبلغتين",
    ),
    projects: ["hema-phone", "basaer-medical-center", "store-admin-dashboard", "portfolio-cms"],
    faqs: [
      {
        q: l("Can you add a dashboard to my existing website?", "ينفع تعمل لوحة تحكم لموقعي الحالي؟"),
        a: l(
          "Often yes, depending on how the site is built. I review the code first and tell you whether to extend it or rebuild.",
          "غالبًا أيوه، حسب الموقع متبني إزاي. براجع الكود الأول وأقولك نطوّره ولا نعيد بناءه.",
        ),
      },
      {
        q: l("Is the dashboard secure?", "لوحة التحكم آمنة؟"),
        a: l(
          "Access is checked on the server for every action, passwords are hashed, and roles limit what each person can see and change.",
          "الصلاحية بتتراجع على السيرفر مع كل عملية، وكلمات السر متشفرة، والصلاحيات بتحدد كل شخص يشوف ويعدل إيه.",
        ),
      },
    ],
  },
  {
    slug: "website-development",
    cost: {
      q: l("How much does a website cost in Egypt?", "تكلفة عمل موقع إلكتروني في مصر كام؟"),
      scopes: [{ type: "landing" }, { type: "business" }],
    },
    icon: "globe",
    metaTitle: l("Website Design & Development in Egypt", "تصميم وبرمجة مواقع الشركات في مصر"),
    metaDescription: l(
      "Fast, bilingual websites for companies, clinics and consultants in Cairo, Giza, 6th of October and across Egypt, with contact forms, WhatsApp and SEO setup.",
      "تصميم وبرمجة مواقع سريعة بالعربي والإنجليزي للشركات والعيادات والاستشاريين في القاهرة والجيزة و6 أكتوبر وكل مصر، مع فورم تواصل وواتساب وتجهيز SEO.",
    ),
    title: l("Website design and development", "تصميم وبرمجة المواقع"),
    lead: l(
      "A fast website that explains what you do and turns visitors into calls and messages.",
      "موقع سريع بيشرح شغلك ويحوّل الزوار لمكالمات ورسايل.",
    ),
    body: l(
      "I design and build websites for companies, clinics and independent consultants in Egypt, in Arabic, English or both, with a proper right-to-left layout. Each site loads fast on phones, explains your services clearly, and makes it easy to reach you by WhatsApp, call or form.\n\nRecent sites include Basaer Medical Center in 6th of October City and websites for real estate consultants with property listings and viewing requests. Every site comes with the search-engine basics done properly: titles, descriptions, language alternates, a sitemap and structured data.",
      "بصمم وأبرمج مواقع للشركات والعيادات والاستشاريين في مصر، بالعربي أو الإنجليزي أو الاتنين، بتخطيط صحيح من اليمين لليسار. كل موقع سريع على الموبايل، بيشرح خدماتك بوضوح، وبيسهّل التواصل معاك على واتساب أو تليفون أو فورم.\n\nمن المواقع الأخيرة: مركز بصائر في مدينة 6 أكتوبر، ومواقع لاستشاريين عقاريين فيها عرض وحدات وطلب معاينة. وكل موقع بيتسلم وأساسيات محركات البحث متظبطة: العناوين والأوصاف وروابط اللغات وخريطة الموقع والبيانات المنظمة.",
    ),
    features: l(
      "Responsive design for phones, tablets and computers\nArabic, English or both with a correct RTL layout\nContact form, WhatsApp and call buttons\nContent you can edit from a dashboard\nSearch-engine setup and a share image for social media\nFast hosting on Cloudflare with HTTPS",
      "تصميم متجاوب للموبايل والتابلت والكمبيوتر\nعربي أو إنجليزي أو الاتنين بتخطيط RTL صحيح\nفورم تواصل وأزرار واتساب واتصال\nمحتوى تقدر تعدله من لوحة تحكم\nتجهيز لمحركات البحث وصورة مشاركة للسوشيال\nاستضافة سريعة على Cloudflare مع HTTPS",
    ),
    projects: ["basaer-medical-center", "hager-el-desouky", "menna-mostafa", "portfolio-cms"],
    faqs: [
      {
        q: l("How long does a company website take?", "موقع الشركة بياخد وقت قد إيه؟"),
        a: l(
          "The pricing calculator estimates about 3 days for a landing page and about 10 days for a multi-page business website with a dashboard, once the content is ready. It shows the estimate for your exact case.",
          "حاسبة الأسعار بتقدّر حوالي 3 أيام لصفحة الهبوط وحوالي 10 أيام لموقع شركة متعدد الصفحات بلوحة تحكم، بعد ما المحتوى يجهز. وبتوريك المدة المتوقعة لحالتك بالظبط.",
        ),
      },
      {
        q: l("Will my site appear on Google?", "موقعي هيظهر على جوجل؟"),
        a: l(
          "I set up everything Google needs to read and index the site. Ranking also depends on your content and other sites linking to you, so nobody can honestly promise first place.",
          "بجهز كل اللي جوجل محتاجه عشان يقرأ الموقع ويأرشفه. لكن الترتيب كمان بيعتمد على المحتوى والمواقع اللي بتشير ليك، فمحدش يقدر يوعدك بصراحة بالمركز الأول.",
        ),
      },
    ],
  },
];

export const getServicePage = (slug: string) => SERVICE_PAGES.find((p) => p.slug === slug);

export const servicePrices = (page: ServicePage) => page.cost.scopes.map((x) => startingPrice(x.type, x.features));

/** Number-first answer to "how much does it cost", shown on the page and in its FAQ markup. */
export function costFaq(page: ServicePage): { q: L; a: L } {
  const prices = servicePrices(page);
  return {
    q: page.cost.q,
    a: l(
      `${prices.map((x) => `${x.label.en}: from about ${egp(x.price, "en")}, about ${x.days} working days, ${x.pages === 1 ? "one page" : `up to ${x.pages} pages`}${x.includes.length ? `, including ${x.includes.map((i) => i.en.toLowerCase()).join(", ")}` : ""}.`).join(" ")} Extra pages, features or a second language add to the price. Domain and server costs are separate, usually a few hundred pounds a year. I confirm the final price after a short call.`,
      `${prices.map((x) => `${x.label.ar}: من حوالي ${egp(x.price, "ar")}، وحوالي ${x.days} يوم عمل، ${x.pages === 1 ? "صفحة واحدة" : `لحد ${x.pages} صفحات`}${x.includes.length ? `، وشامل ${x.includes.map((i) => i.ar).join("، ")}` : ""}.`).join(" ")} الصفحات أو المميزات الزيادة أو اللغة التانية بتزود السعر. الدومين والسيرفر حسابهم لوحدهم، وغالبًا بضع مئات من الجنيهات في السنة. وبأكد السعر النهائي بعد مكالمة قصيرة.`,
    ),
  };
}

/** Buyer questions on the home page. Same facts as the service pages and the calculator. */
export const HOME_FAQS: { q: L; a: L }[] = [
  {
    q: l("How much does a website or a system cost?", "الموقع أو السيستم بيتكلف كام؟"),
    a: l(
      `A landing page starts from about ${egp(startingPrice("landing").price, "en")}, a company website from about ${egp(startingPrice("business").price, "en")}, and an online store or a management system from about ${egp(startingPrice("store").price, "en")}. The calculator gives you a range for your exact case, and I confirm the final price after a short call.`,
      `صفحة الهبوط بتبدأ من حوالي ${egp(startingPrice("landing").price, "ar")}، وموقع الشركة من حوالي ${egp(startingPrice("business").price, "ar")}، والمتجر الإلكتروني أو السيستم الإداري من حوالي ${egp(startingPrice("store").price, "ar")}. الحاسبة بتديك سعر تقريبي لحالتك بالظبط، وبأكد السعر النهائي بعد مكالمة قصيرة.`,
    ),
  },
  {
    q: l("Will I pay a monthly platform fee?", "هدفع اشتراك شهري؟"),
    a: l(
      "No platform subscription. I write the code myself, so the site and its data are yours. The domain and server are separate, usually a few hundred pounds a year.",
      "مفيش اشتراك شهري لمنصة. أنا بكتب الكود بنفسي، فالموقع وبياناته ملكك. الدومين والسيرفر حسابهم لوحدهم، وغالبًا بضع مئات من الجنيهات في السنة.",
    ),
  },
  {
    q: l("How is payment split?", "الدفع بيتقسم إزاي؟"),
    a: l(
      "Usually 50% at the start, 25% after the demo and 25% on final delivery.",
      "غالبًا 50% في البداية و25% بعد العرض التجريبي و25% عند التسليم النهائي.",
    ),
  },
  {
    q: l("Do you work with clients outside Cairo?", "بتشتغل مع عملاء بره القاهرة؟"),
    a: l(
      "Yes. I work remotely with clients in Cairo, Giza, 6th of October, Sheikh Zayed and the rest of Egypt, and with clients abroad.",
      "أيوه. بشتغل عن بُعد مع عملاء في القاهرة والجيزة و6 أكتوبر والشيخ زايد وباقي مصر، ومع عملاء بره مصر كمان.",
    ),
  },
];
