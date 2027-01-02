import type { Content, L } from "./types";

// Initial CMS content. Only real, verifiable information is included.
// Anything unknown (stats, testimonials, results, live URLs…) starts empty and stays hidden until set from the dashboard.

const l = (en: string, ar: string): L => ({ en, ar });
const empty = l("", "");
const now = "2026-01-01T00:00:00.000Z";
const base = (id: string, order: number) => ({ id, order, status: "published" as const, updatedAt: now });

export function createSeed(): Content {
  return {
    version: 1,
    settings: {
      siteName: l("Mohamed Selim", "محمد سليم"),
      role: l("Full-Stack Web Developer", "مطوّر ويب متكامل"),
      logo: "/images/brand/logo.svg",
      email: "Mohamedosamaegy1@gmail.com",
      whatsapp: "+201023118421",
      phone: "",
      linkedin: "https://www.linkedin.com/in/mohamed-selim-249109239",
      github: "https://github.com/mohamedselimdev",
      instagram: "https://www.instagram.com/mohamedselim.dev",
      calendlyUrl: "",
      location: l("Cairo, Egypt · Working remotely with clients worldwide", "القاهرة، مصر · أعمل عن بُعد مع عملاء من كل مكان"),
      availabilityEnabled: true,
      availabilityText: l("Available for freelance projects", "متاح لمشاريع العمل الحر"),
      responseTime: empty,
      siteVisible: true,
      maintenanceMessage: l("The site is being updated. Please check back soon.", "الموقع قيد التحديث حاليًا. يُرجى العودة قريبًا."),
      resumeUrl: "",
    },
    theme: {
      primary: "#1F6BFF",
      accent: "#3DA5FF",
      background: "#050B18",
      surface: "#0B1428",
      radius: 16,
      glow: 35,
    },
    seo: {
      title: l("Mohamed Selim | Software Engineer & Full-Stack Web Developer in Egypt", "محمد سليم | مهندس برمجيات ومطور ويب ومتاجر إلكترونية في مصر"),
      description: l(
        "Software engineer in Egypt building online stores, booking, inventory and sales systems, admin dashboards and websites for businesses in Cairo, Giza and 6th of October.",
        "مهندس برمجيات ومطور ويب في مصر: متاجر إلكترونية، أنظمة حجز، أنظمة مخزون ومبيعات، لوحات تحكم ومواقع للشركات والمحلات في القاهرة والجيزة و6 أكتوبر.",
      ),
      keywords: l(
        "full-stack developer, freelance web developer, Next.js developer, React developer, e-commerce website, web application, Arabic website, RTL",
        "مطور ويب, مطور مواقع مستقل, تصميم مواقع, متجر إلكتروني, تطبيق ويب, Next.js, React, موقع عربي",
      ),
      ogImage: "",
      twitterHandle: "",
    },
    hero: {
      badge: l("Available for freelance projects", "متاح لمشاريع العمل الحر"),
      titleLine1: l("Full-Stack", "مطوّر"),
      titleHighlight: l("Web", "ويب"),
      titleLine2: l("Developer", "متكامل"),
      subtitle: l(
        "I build modern websites, web applications, e-commerce stores and scalable backend systems for businesses and ambitious founders — in English and Arabic.",
        "أبني مواقع حديثة وتطبيقات ويب ومتاجر إلكترونية وأنظمة خلفية قابلة للتوسع للشركات ورواد الأعمال الطموحين — بالعربية والإنجليزية.",
      ),
      techStack: "React, Next.js, TypeScript, Node.js, ASP.NET Core, PostgreSQL",
      primaryCta: l("Start a Project", "ابدأ مشروعك"),
      secondaryCta: l("View My Work", "شاهد أعمالي"),
      image: "/images/profile/portrait-cutout-v3.webp",
      note: l("Turning ideas into powerful web experiences.", "أحوّل الأفكار إلى تجارب ويب قوية."),
      showSignature: true,
    },
    about: {
      eyebrow: l("About me", "من أنا"),
      title: l("Building digital products", "أبني منتجات رقمية"),
      highlight: l("that matter", "تصنع فرقًا"),
      intro: l(
        "I'm Mohamed Selim, a full-stack web developer with a BSc in Software Engineering from Ural Federal University. I help businesses and founders turn ideas into fast, reliable websites and web applications.",
        "أنا محمد سليم، مطوّر ويب متكامل حاصل على بكالوريوس هندسة البرمجيات من جامعة الأورال الفيدرالية. أساعد الشركات ورواد الأعمال على تحويل أفكارهم إلى مواقع وتطبيقات ويب سريعة وموثوقة.",
      ),
      story: l(
        "My work covers the whole stack: responsive interfaces with React and Next.js, backend services and REST APIs with Node.js and ASP.NET Core, relational databases like PostgreSQL and SQLite, and deployment on modern cloud platforms.\n\nI'm a native Arabic speaker who also works in English and Russian, so I build truly bilingual products — proper right-to-left layouts, not just translated text. Alongside freelance work, I'm studying for an MSc in Artificial Intelligence Engineering, which keeps me close to where the web is heading.",
        "يغطي عملي كل طبقات التطوير: واجهات متجاوبة باستخدام React وNext.js، وخدمات خلفية وواجهات REST باستخدام Node.js وASP.NET Core، وقواعد بيانات علائقية مثل PostgreSQL وSQLite، والنشر على منصات سحابية حديثة.\n\nالعربية لغتي الأم وأعمل أيضًا بالإنجليزية والروسية، لذلك أبني منتجات ثنائية اللغة فعلًا — بتخطيط صحيح من اليمين إلى اليسار وليس مجرد نص مترجم. وإلى جانب العمل الحر أدرس الماجستير في هندسة الذكاء الاصطناعي، ما يبقيني قريبًا من مستقبل الويب.",
      ),
      quote: l(
        "For me, development is more than code — it's about solving real problems and turning ideas into real value.",
        "البرمجة بالنسبة لي أكثر من مجرد كود — إنها حل مشكلات حقيقية وتحويل الأفكار إلى قيمة حقيقية.",
      ),
      image: "/images/profile/portrait-v2.webp",
      secondaryImage: "",
      languages: l("Arabic (native) · Russian (B2) · English (B1)", "العربية (اللغة الأم) · الروسية (B2) · الإنجليزية (B1)"),
      degree: l("BSc in Software Engineering", "بكالوريوس هندسة البرمجيات"),
      university: l("Ural Federal University, Russia", "جامعة الأورال الفيدرالية، روسيا"),
      graduationYear: "2025",
    },
    pages: {
      projectsTitle: l("Selected *Projects*", "مشاريع *مختارة*"),
      projectsSubtitle: l(
        "Real projects built with modern technologies, clean code and a focus on performance and user experience.",
        "مشاريع حقيقية مبنية بتقنيات حديثة وكود نظيف مع تركيز على الأداء وتجربة المستخدم.",
      ),
      servicesTitle: l("Professional *Development* Services", "خدمات *تطوير* احترافية"),
      servicesSubtitle: l(
        "Modern, high-performance web solutions tailored to your business goals — from polished frontends to solid backends.",
        "حلول ويب حديثة وعالية الأداء مصممة لأهداف عملك — من واجهات أمامية مصقولة إلى أنظمة خلفية متينة.",
      ),
      contactTitle: l("Tell me about your *project*", "احكيلي عن *مشروعك*"),
      contactSubtitle: l(
        "Looking for a reliable full-stack developer for your website, web app or online store? Tell me about your project and let's make it happen.",
        "تبحث عن مطوّر ويب متكامل موثوق لموقعك أو تطبيقك أو متجرك الإلكتروني؟ أخبرني عن مشروعك ولنحوّله إلى واقع.",
      ),
      ctaTitle: l("Have a *project* in mind?", "لديك *مشروع* في بالك؟"),
      ctaSubtitle: l(
        "Let's discuss your idea and turn it into a powerful digital product. I'm available for freelance work.",
        "لنتناقش حول فكرتك ونحوّلها إلى منتج رقمي قوي. أنا متاح للعمل الحر.",
      ),
    },

    // Hidden until real numbers are added from the dashboard.
    stats: [],
    testimonials: [],

    categories: [
      {
        "id": "cat-ecommerce",
        "order": 1,
        "status": "published",
        "updatedAt": "2026-01-01T00:00:00.000Z",
        "slug": "e-commerce",
        "name": {
          "en": "E-Commerce",
          "ar": "متاجر إلكترونية"
        },
        "icon": "shopping-cart"
      },
      {
        "id": "cat-webapp",
        "order": 2,
        "status": "published",
        "updatedAt": "2026-01-01T00:00:00.000Z",
        "slug": "web-apps",
        "name": {
          "en": "Web Apps",
          "ar": "تطبيقات ويب"
        },
        "icon": "app-window"
      },
      {
        "id": "cat-backend",
        "order": 3,
        "status": "published",
        "updatedAt": "2026-01-01T00:00:00.000Z",
        "slug": "backend",
        "name": {
          "en": "Backend & APIs",
          "ar": "الخلفية والواجهات البرمجية"
        },
        "icon": "database"
      },
      {
        "id": "cat-healthcare",
        "order": 4,
        "status": "published",
        "updatedAt": "2026-10-03T01:34:07.959Z",
        "slug": "healthcare",
        "name": {
          "en": "Healthcare",
          "ar": "الرعاية الصحية"
        },
        "icon": "heart"
      }
    ],

    projects: [
      {
        "id": "prj-shams",
        "order": 11,
        "status": "published",
        "updatedAt": "2026-11-05T12:00:00.000Z",
        "slug": "shams",
        "category": "web-apps",
        "image": "/images/projects/shams/cover-v2.webp",
        "featured": true,
        "year": "2026",
        "role": {
          "en": "Full-Stack Developer",
          "ar": "مطوّر ويب متكامل"
        },
        "client": {
          "en": "",
          "ar": ""
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "title": {
          "en": "Shams — Optical Retail Platform",
          "ar": "شمس — منصة تجزئة النظارات"
        },
        "summary": {
          "en": "Commerce and operations platform for an optical chain: Arabic RTL storefront, lens configurator, multi-branch inventory, orders, returns, POS and reports.",
          "ar": "منصة تجارة وعمليات لسلسلة نظارات: متجر عربي RTL، ومُهيّئ العدسات، ومخزون متعدد الفروع، وطلبات ومرتجعات ونقطة بيع وتقارير."
        },
        "gallery": [
          {
            "src": "/images/projects/shams/cover-v2.webp",
            "caption": {
              "en": "Shams admin console",
              "ar": "لوحة إدارة شمس"
            }
          },
          {
            "src": "/images/projects/shams/dashboard-overview.webp",
            "caption": {
              "en": "Overview: net sales, average order, gross margin, refunds and conversion, with daily sales, sales by branch and a date and branch filter",
              "ar": "نظرة عامة: صافي المبيعات ومتوسط الطلب ومجمل الربح والمستردات ومعدل التحويل، مع المبيعات اليومية ومبيعات كل فرع وفلتر بالتاريخ والفرع"
            }
          },
          {
            "src": "/images/projects/shams/dashboard-orders.webp",
            "caption": {
              "en": "Orders: filters by status, branch and channel, payment and fulfilment per order, CSV export",
              "ar": "الطلبات: فلترة بالحالة والفرع والقناة، وحالة الدفع والاستلام لكل طلب، وتصدير CSV"
            }
          },
          {
            "src": "/images/projects/shams/dashboard-pos.webp",
            "caption": {
              "en": "Point of sale: scan a barcode or SKU, link the customer by mobile, apply a coupon, take cash or card, and see today's branch sales",
              "ar": "نقطة البيع: مسح الباركود أو SKU، وربط العميل برقم الموبايل، وكوبون خصم، ودفع نقدي أو بالبطاقة، ومبيعات اليوم للفرع"
            }
          },
          {
            "src": "/images/projects/shams/dashboard-inventory.webp",
            "caption": {
              "en": "Inventory: stock and value per branch, reserved and available per item, adjustments recorded in the stock ledger",
              "ar": "المخزون: الرصيد والقيمة لكل فرع، والمحجوز والمتاح لكل صنف، وتسويات تُسجَّل في دفتر الحركات"
            }
          },
          {
            "src": "/images/projects/shams/dashboard-roles.webp",
            "caption": {
              "en": "Roles: built-in roles such as owner, sales, accountant, inventory and branch manager, each with its permission and staff count",
              "ar": "الأدوار: أدوار جاهزة مثل المالك والمبيعات والمحاسب والمخزون ومدير الفرع، ولكل دور عدد صلاحياته وموظفيه"
            }
          }
        ],
        "stack": "Next.js, React, TypeScript, Prisma, PostgreSQL, Tailwind CSS, better-auth, Vitest, Playwright",
        "liveUrl": "",
        "githubUrl": "https://github.com/mohamedselimdev/shams-optical-platform",
        "projectStatus": "in-progress",
        "overview": {
          "en": "SHAMS is a commerce and operations platform for an Egyptian optical chain. It combines an Arabic, right-to-left online store with a staff dashboard that runs orders, branch inventory, purchasing, customers and reporting from one system.",
          "ar": "شمس منصة تجارة وتشغيل لسلسلة محلات نظارات في مصر. تجمع بين متجر إلكتروني عربي بالكامل (من اليمين لليسار) ولوحة تحكم للموظفين تدير الطلبات ومخزون الفروع والمشتريات والعملاء والتقارير من نظام واحد."
        },
        "challenge": {
          "en": "An optical retailer sells more than frames: lenses depend on prescription values, power limits and lens index, stock sits in several branches, and staff with different jobs must not see or change each other's data. Spreadsheets and a plain online store cannot keep prices, stock and prescriptions consistent.",
          "ar": "محل النظارات لا يبيع الإطارات فقط: العدسات تعتمد على قيم الروشتة وحدود القوة ومعامل العدسة، والمخزون موزع على أكثر من فرع، والموظفون لهم أدوار مختلفة ولا يجب أن يطّلع أحدهم على بيانات غيره أو يعدّلها. الجداول العادية والمتجر التقليدي لا يضمنان اتساق الأسعار والمخزون والروشتات."
        },
        "solution": {
          "en": "I built one Next.js and PostgreSQL application where the store, the point of sale and the dashboard share the same business services, so pricing, stock and payments have a single implementation. Every permission is checked on the server, every stock change goes through an append-only ledger, and payments are confirmed only by signed webhooks. A background worker handles notifications, reservation expiry and reconciliation.",
          "ar": "بنيت تطبيقًا واحدًا بـ Next.js وPostgreSQL يشترك فيه المتجر ونقطة البيع ولوحة التحكم في نفس خدمات العمل، فتكون للأسعار والمخزون والمدفوعات طريقة تنفيذ واحدة فقط. كل صلاحية تُفحص على الخادم، وكل تغيير في المخزون يمر عبر سجل لا يُعدَّل، ولا تُعتمد المدفوعات إلا بإشعارات ويب هوك موقّعة. وهناك عامل خلفي يتولى الإشعارات وانتهاء الحجوزات والمطابقة."
        },
        "features": {
          "en": "Arabic RTL storefront: categories, brands, collections, search with filters, product pages, compare and recently viewed\nPrescription-lens configurator with a lens type by index price matrix, options, compatibility rules and power limits, priced on the server\nSaved or uploaded customer prescriptions kept private, with staff verification before lenses are prepared\nCart for guests and signed-in customers with coupons, merged on login\nCheckout with delivery or branch pickup, governorate shipping rates, cash-on-delivery limits, loyalty points and duplicate-order protection\nCustomer account: orders, addresses, prescriptions, returns, loyalty and wishlist, plus guest order tracking by order number and phone\nMulti-branch inventory with reservations, adjustments, oversell protection and stock transfers between branches\nSuppliers, purchase orders and partial goods receipts with moving-average cost\nReturns with approval, restock or damage decisions and refunds capped at the amount paid\nPromotions and coupons, loyalty points, and moderated reviews with a verified-purchase flag\nPoint of sale for walk-in cash or card-terminal sales with customer lookup, receipt and daily summary\nReports with margin, stock valuation and attribution, exported to CSV or XLSX with formula-injection protection",
          "ar": "متجر عربي من اليمين لليسار: أقسام وماركات ومجموعات وبحث بفلاتر وصفحات منتجات ومقارنة وما شاهدته مؤخرًا\nمُهيّئ عدسات طبية بمصفوفة أسعار حسب النوع ومعامل الانكسار، مع خيارات وقواعد توافق وحدود للقوة، والسعر يُحسب على الخادم\nروشتات العملاء (محفوظة أو مرفوعة) تبقى خاصة، ويراجعها الموظف قبل تجهيز العدسات\nسلة للزائر وللعميل المسجّل مع كوبونات، وتُدمج السلتان عند تسجيل الدخول\nإتمام الطلب بتوصيل أو استلام من فرع، وأسعار شحن حسب المحافظة، وحدود للدفع عند الاستلام، ونقاط ولاء، وحماية من تكرار الطلب\nحساب العميل: الطلبات والعناوين والروشتات والمرتجعات والولاء وقائمة الرغبات، مع تتبع طلب الزائر برقم الطلب والهاتف\nمخزون متعدد الفروع مع حجوزات وتسويات وحماية من البيع بما لا يوجد، وتحويلات مخزون بين الفروع\nموردون وأوامر شراء واستلام جزئي للبضاعة مع متوسط تكلفة متحرك\nمرتجعات بموافقة وقرار إعادة للمخزون أو إتلاف، واسترداد لا يتجاوز المبلغ المدفوع\nعروض وكوبونات ونقاط ولاء وتقييمات تمر بمراجعة وعليها علامة شراء موثّق\nنقطة بيع للعملاء داخل الفرع بالنقد أو جهاز البطاقات، مع البحث عن العميل وإيصال وملخص يومي\nتقارير تشمل الهامش وقيمة المخزون ومصدر الزيارات، وتصدير CSV وXLSX مع حماية من حقن المعادلات"
        },
        "dashboard": {
          "en": "The staff dashboard at /admin opens on an overview with net sales, average order value, gross margin, discounts, refunds, buying customers, cart-to-order conversion, a sales chart, and lists of prescriptions and returns waiting for action. The sidebar is grouped into Operations (orders, point of sale, prescriptions, returns, payments, shipping), Catalog and stock (products, lenses, inventory, transfers, branches, suppliers, purchase orders), Customers and marketing (customers, promotions, loyalty, reviews, content), Analytics, and Administration (staff, roles, notifications, audit log, settings, integrations, system health). There are 11 system roles such as owner, branch manager, sales, inventory, purchasing, accountant and analytics viewer, plus custom roles over 52 permissions; menu items are hidden by permission, but every page and action is checked again on the server and staff can be limited to specific branches. The audit log is append-only, and the integrations page shows which services still need credentials.",
          "ar": "لوحة الموظفين على المسار /admin تفتح على نظرة عامة فيها صافي المبيعات ومتوسط قيمة الطلب ومجمل الربح والخصومات والمستردات والعملاء المشترين ومعدل التحويل من السلة إلى طلب، مع رسم للمبيعات وقوائم بالروشتات والمرتجعات المنتظرة. القائمة الجانبية مقسمة إلى: العمليات (الطلبات ونقطة البيع والروشتات والمرتجعات والمدفوعات والشحن)، الكتالوج والمخزون (المنتجات والعدسات والمخزون والتحويلات والفروع والموردون وأوامر الشراء)، العملاء والتسويق (العملاء والعروض والولاء والتقييمات والمحتوى)، التحليل، والإدارة (الموظفون والأدوار وسجل التدقيق والإعدادات والتكاملات وصحة النظام). يوجد 11 دورًا جاهزًا مثل المالك ومدير الفرع والمبيعات والمخزون والمشتريات والمحاسب ومشاهد التحليلات، مع أدوار مخصصة فوق 52 صلاحية. تُخفى عناصر القائمة حسب الصلاحية، لكن كل صفحة وكل إجراء يُفحص مرة أخرى على الخادم، ويمكن حصر الموظف في فروع محددة. سجل التدقيق لا يُعدَّل، وصفحة التكاملات توضح الخدمات التي ما زالت تنتظر بيانات اعتماد."
        },
        "responsibilities": {
          "en": "Designed the PostgreSQL schema (73 models) with CHECK constraints and append-only ledgers for stock, loyalty, audit and order events\nBuilt the storefront, lens configurator, cart, checkout and customer account\nBuilt the staff dashboard modules and the server-side role and branch permission system\nImplemented payments with signed webhooks, idempotency, refunds and a sandbox gateway\nWrote the background job worker, CSV and XLSX exports, and first-party analytics\nWrote unit, integration and Playwright acceptance tests, including a no-oversell concurrency test",
          "ar": "صممت مخطط قاعدة PostgreSQL (73 نموذجًا) بقيود CHECK وسجلات لا تُعدَّل للمخزون والولاء والتدقيق وأحداث الطلب\nبنيت المتجر ومُهيّئ العدسات والسلة وإتمام الطلب وحساب العميل\nبنيت وحدات لوحة الموظفين ونظام الأدوار وصلاحيات الفروع على الخادم\nنفذت المدفوعات بويب هوك موقّع ومنع التكرار والاسترداد وبوابة تجريبية\nكتبت عامل المهام الخلفية والتصدير إلى CSV وXLSX والتحليلات الخاصة بالمتجر\nكتبت اختبارات وحدة وتكامل وقبول بـ Playwright، منها اختبار تزامن يثبت عدم البيع بما لا يوجد"
        },
        "results": {
          "en": "The platform is feature-complete for the store, dashboard and point of sale on a sandbox payment gateway. Live Paymob, email, cloud storage and carrier integrations are written but not yet verified with real credentials, and staff two-factor authentication, split shipments and an English locale are not built.",
          "ar": "المنصة مكتملة في المتجر ولوحة التحكم ونقطة البيع على بوابة دفع تجريبية. تكاملات Paymob والبريد والتخزين السحابي وشركات الشحن مكتوبة لكنها لم تُجرَّب ببيانات حقيقية بعد، ولم يُنفَّذ بعد التحقق بخطوتين للموظفين ولا تقسيم الشحنة بين الفروع ولا النسخة الإنجليزية."
        }
      },
      {
        "id": "prj-hesban",
        "order": 12,
        "status": "published",
        "updatedAt": "2026-11-05T12:00:00.000Z",
        "slug": "hesban",
        "category": "web-apps",
        "image": "/images/projects/hesban/cover-v2.webp",
        "featured": true,
        "year": "2026",
        "role": {
          "en": "Full-Stack Developer",
          "ar": "مطوّر ويب متكامل"
        },
        "client": {
          "en": "",
          "ar": ""
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "title": {
          "en": "Hesban — Offline Arabic POS",
          "ar": "حِسبان — نقطة بيع عربية أوفلاين"
        },
        "summary": {
          "en": "Offline Windows point of sale for small Egyptian retail shops: sales, inventory, purchasing, balances and cash management, in Arabic first.",
          "ar": "نقطة بيع تعمل بدون إنترنت على ويندوز للمحلات الصغيرة في مصر: مبيعات ومخزون ومشتريات وأرصدة وخزينة، بالعربية أولًا."
        },
        "gallery": [
          {
            "src": "/images/projects/hesban/cover-v2.webp",
            "caption": {
              "en": "Hesban point of sale",
              "ar": "شاشة البيع في حسبان"
            }
          },
          {
            "src": "/images/projects/hesban/dashboard-invoice-grid-ui.webp",
            "caption": {
              "en": "Component gallery: planned sales layout with an RTL invoice grid and totals",
              "ar": "معرض المكوّنات: التصميم المخطط للمبيعات بجدول فاتورة عربي وإجماليات"
            }
          },
          {
            "src": "/images/projects/hesban/dashboard-first-run-setup.webp",
            "caption": {
              "en": "First-run setup that creates the owner account",
              "ar": "إعداد أول تشغيل لإنشاء حساب المالك"
            }
          },
          {
            "src": "/images/projects/hesban/dashboard-login.webp",
            "caption": {
              "en": "Login screen",
              "ar": "شاشة تسجيل الدخول"
            }
          }
        ],
        "stack": "Electron, React, TypeScript, SQLite (encrypted), Zod, Vitest",
        "liveUrl": "",
        "githubUrl": "https://github.com/mohamedselimdev/hesban",
        "projectStatus": "in-progress",
        "overview": {
          "en": "HESBAN is an Arabic-first Windows desktop application for small Egyptian retail shops, planned as an offline point of sale with inventory, purchasing, customer and supplier balances and daily cash management. It stores everything in an encrypted local database and needs no internet connection.",
          "ar": "حسبان برنامج مكتبي لويندوز بواجهة عربية للمحلات الصغيرة في مصر، مخطط له أن يعمل بدون إنترنت كنقطة بيع مع المخزون والمشتريات وأرصدة العملاء والموردين وإدارة خزنة اليوم. يحفظ كل بياناته في قاعدة بيانات محلية مشفّرة ولا يحتاج اتصالًا بالشبكة."
        },
        "challenge": {
          "en": "Small shops need fast barcode sales and numbers the owner can trust, but they often use paper or generic software that is online-dependent, hard to use in Arabic and easy to tamper with. Staff turnover is high, so cashiers must not see costs or profit.",
          "ar": "المحلات الصغيرة تحتاج بيعًا سريعًا بالباركود وأرقامًا يثق بها صاحب المحل، لكنها كثيرًا ما تستخدم الورق أو برامج عامة تعتمد على الإنترنت وصعبة بالعربي وسهلة العبث. ودوران العمالة عالٍ، فلا يجب أن يرى الكاشير التكلفة أو الربح."
        },
        "solution": {
          "en": "I started with the foundation the rest depends on: an Electron shell locked down with context isolation and sandboxing, an encrypted SQLite database whose key is protected by the operating system, a role-based permission model enforced in the main process, and an integer-based money and quantity engine. Receipt rendering and scanner or printer abstractions are in place, and the planning documents record each design decision.",
          "ar": "بدأت بالأساس الذي يقوم عليه كل شيء: غلاف Electron مؤمَّن بعزل السياق وبيئة معزولة، وقاعدة SQLite مشفّرة يحميها نظام التشغيل، ونموذج صلاحيات حسب الدور يُفرض في العملية الرئيسية، ومحرك للأموال والكميات يعمل بأعداد صحيحة. وجهّزت عرض الإيصالات وطبقات التعامل مع الطابعة والقارئ، ووثّقت كل قرار تصميم في ملفات التخطيط."
        },
        "features": {
          "en": "Encrypted local database (SQLCipher mode) with a random key wrapped by the operating system, so data stays offline\nFirst-run setup that creates the owner account and shows a one-time recovery key, with no backdoor password\nLogin with scrypt-hashed passwords and PINs, and escalating lockout after repeated failed attempts\nThree roles (owner, manager, cashier) over 26 permissions, checked in the main process before any command runs\nTamper-evident audit log where each row links to the hash of the previous one and cannot be edited or deleted\nIdempotent command log so a repeated command is not applied twice\nUsers can be deactivated but never deleted, and the last active owner cannot be demoted\nMoney kept in integer piastres and quantities in thousandths, with property-based tests on rounding and allocation\nReceipt layout for 58 mm and 80 mm paper, as HTML and plain text, with Arabic text wrapping\nKeyboard-wedge barcode scanner decoding with GTIN validation, and printer and cash-drawer interfaces\nArabic RTL interface with Western or Arabic-Indic digit display",
          "ar": "قاعدة بيانات محلية مشفّرة (وضع SQLCipher) بمفتاح عشوائي يحميه نظام التشغيل، فتبقى البيانات على الجهاز بدون إنترنت\nإعداد أول تشغيل ينشئ حساب المالك ويعرض مفتاح استرداد لمرة واحدة، بدون كلمة سر خلفية\nتسجيل دخول بكلمات سر ورموز PIN مُجزّأة بـ scrypt، وقفل متصاعد بعد تكرار المحاولات الخاطئة\nثلاثة أدوار (مالك ومدير وكاشير) فوق 26 صلاحية، تُفحص في العملية الرئيسية قبل تنفيذ أي أمر\nسجل تدقيق يكشف العبث: كل سطر مرتبط ببصمة السطر السابق ولا يمكن تعديله أو حذفه\nسجل أوامر يمنع تنفيذ نفس الأمر مرتين\nالمستخدم يُعطَّل ولا يُحذف، ولا يمكن خفض آخر مالك نشط أو تعطيله\nالأموال بالقروش كأعداد صحيحة والكميات بالألف، مع اختبارات خصائص على التقريب والتوزيع\nتنسيق إيصال لورق 58 و80 ملم بصيغة HTML ونص عادي، مع التفاف للنص العربي\nفك شفرة قارئ الباركود (نوع لوحة المفاتيح) مع التحقق من GTIN، وواجهات للطابعة وفتح الدُّرج\nواجهة عربية من اليمين لليسار مع اختيار الأرقام الغربية أو الهندية"
        },
        "dashboard": {
          "en": "The application window currently has three screens that run: first-run setup, login, and a signed-in welcome that shows the user's name and role. A component gallery, built only in test builds, shows the planned sales layout: a sidebar for sales, purchases, stock and reports, a product entry form, an invoice grid with quantity, price and line totals, and a digit-style switch. The planned screens for sales, purchases, stock, balances and cash closing are not built yet. The owner, manager and cashier roles are already enforced in the main process, the renderer cannot reach the database or the file system directly, and each window accepts only the trusted app page.",
          "ar": "نافذة البرنامج حاليًا فيها ثلاث شاشات تعمل: إعداد أول تشغيل، وتسجيل الدخول، وشاشة ترحيب بعد الدخول تعرض اسم المستخدم ودوره. وهناك معرض مكوّنات يُبنى في نسخ الاختبار فقط، يعرض التصميم المخطط للمبيعات: قائمة جانبية للمبيعات والمشتريات والمخزون والتقارير، ونموذج إدخال منتج، وجدول بنود الفاتورة بالكمية والسعر والإجمالي، ومفتاح لتبديل شكل الأرقام. أما شاشات المبيعات والمشتريات والمخزون والأرصدة وإقفال الخزنة فلم تُبنَ بعد. أدوار المالك والمدير والكاشير مفروضة فعلًا في العملية الرئيسية، والواجهة لا تصل إلى قاعدة البيانات أو الملفات مباشرة، وكل نافذة تقبل صفحة التطبيق الموثوقة فقط."
        },
        "responsibilities": {
          "en": "Wrote the product requirements, data model, business rules and threat model, and recorded 22 architecture decisions\nBuilt the Electron main, preload and renderer structure with strict window security and a content security policy\nImplemented the encrypted database layer, migrations, key storage, audit log and command log\nImplemented authentication, lockout, password policy and the role permission model\nBuilt the money, quantity, receipt and scanner modules with unit, property and security tests\nSet up packaging, secret scanning and dependency audit scripts",
          "ar": "كتبت وثيقة المتطلبات ونموذج البيانات وقواعد العمل ونموذج التهديدات، وسجلت 22 قرارًا معماريًا\nبنيت هيكل Electron (الرئيسية وpreload والواجهة) بأمان صارم للنوافذ وسياسة أمان للمحتوى\nنفذت طبقة قاعدة البيانات المشفّرة والترحيلات وتخزين المفتاح وسجل التدقيق وسجل الأوامر\nنفذت المصادقة والقفل وسياسة كلمات السر ونموذج صلاحيات الأدوار\nبنيت وحدات الأموال والكميات والإيصال والقارئ مع اختبارات وحدة وخصائص وأمان\nجهّزت التغليف وفحص الأسرار وسكربتات مراجعة الاعتماديات"
        },
        "results": {
          "en": "This is an early-stage product: the secure foundation (database, authentication, permissions, money engine, receipts, scanner) is built and tested, but the sales, purchasing, stock and cash screens are not yet implemented, so it is not ready for a shop to use.",
          "ar": "المنتج في مرحلة مبكرة: الأساس الآمن (قاعدة البيانات والمصادقة والصلاحيات ومحرك الأموال والإيصالات والقارئ) مبني ومختبَر، لكن شاشات المبيعات والمشتريات والمخزون والخزنة لم تُنفَّذ بعد، فلا يصلح للاستخدام الفعلي في محل حتى الآن."
        }
      },
      {
        "id": "prj-shrouk",
        "order": 13,
        "status": "published",
        "updatedAt": "2026-12-01T12:00:00.000Z",
        "slug": "shrouk",
        "category": "web-apps",
        "image": "/images/projects/shrouk/cover.webp",
        "featured": true,
        "year": "2026",
        "role": {
          "en": "Full-Stack Developer",
          "ar": "مطوّر ويب متكامل"
        },
        "client": {
          "en": "",
          "ar": ""
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "title": {
          "en": "Shrouk — Eyewear E-Commerce",
          "ar": "شروق — متجر نظارات إلكتروني"
        },
        "summary": {
          "en": "Arabic-first eyewear store for Egypt on Cloudflare Workers, with a staff dashboard protected by multi-factor login and branch-scoped roles.",
          "ar": "متجر نظارات عربي أولًا لمصر على Cloudflare Workers، مع لوحة موظفين بتحقق متعدد الخطوات وأدوار بنطاق الفرع."
        },
        "gallery": [
          {
            "src": "/images/projects/shrouk/cover.webp",
            "caption": {
              "en": "Storefront on desktop and mobile",
              "ar": "المتجر على الكمبيوتر والموبايل"
            }
          },
          {
            "src": "/images/projects/shrouk/shop.webp",
            "caption": {
              "en": "Shop page",
              "ar": "صفحة المتجر"
            }
          },
          {
            "src": "/images/projects/shrouk/page.webp",
            "caption": {
              "en": "Product page",
              "ar": "صفحة المنتج"
            }
          },
          {
            "src": "/images/projects/shrouk/mobile.webp",
            "caption": {
              "en": "Mobile experience",
              "ar": "تجربة الموبايل"
            }
          },
          {
            "src": "/images/projects/shrouk/dashboard-overview.webp",
            "caption": {
              "en": "Dashboard overview: KPI tiles, attention alert, range switch and daily revenue chart.",
              "ar": "نظرة عامة على لوحة التحكم: مؤشرات الأداء وتنبيه المتابعة وتبديل الفترة ورسم الإيراد اليومي."
            }
          },
          {
            "src": "/images/projects/shrouk/dashboard-orders.webp",
            "caption": {
              "en": "Orders list with status tabs, payment and fulfilment state and totals in EGP.",
              "ar": "قائمة الطلبات بتبويبات الحالة وحالة الدفع والتنفيذ والإجماليات بالجنيه."
            }
          },
          {
            "src": "/images/projects/shrouk/dashboard-inventory.webp",
            "caption": {
              "en": "Inventory screen with stock per branch.",
              "ar": "شاشة المخزون بالكميات لكل فرع."
            }
          },
          {
            "src": "/images/projects/shrouk/dashboard-finance.webp",
            "caption": {
              "en": "Finance screen: collected, refunded, net, cash on delivery due and CSV export.",
              "ar": "شاشة المالية: المحصّل والمسترد والصافي والمستحق عند التسليم وتصدير CSV."
            }
          },
          {
            "src": "/images/projects/shrouk/dashboard-coupons.webp",
            "caption": {
              "en": "Coupons management screen.",
              "ar": "شاشة إدارة الكوبونات."
            }
          },
          {
            "src": "/images/projects/shrouk/dashboard-audit.webp",
            "caption": {
              "en": "Audit log of staff actions.",
              "ar": "سجل مراجعة أفعال الموظفين."
            }
          }
        ],
        "stack": "React Router, Cloudflare Workers, Tailwind CSS, Drizzle, PostgreSQL (Hyperdrive), Cloudflare R2, Playwright",
        "liveUrl": "",
        "githubUrl": "https://github.com/mohamedselimdev/sherouk",
        "projectStatus": "in-progress",
        "overview": {
          "en": "Shrouk is a complete online store for an eyewear brand in Egypt, built from the first design audit to a hardened production release. Customers browse frames and sunglasses in Arabic or English, with full right-to-left layout, light and dark themes, a cart and a checkout that works on a phone. Behind the storefront sits a private staff dashboard where the team handles orders, stock across branches, coupons, blog posts and customer messages without touching code.",
          "ar": "شروق متجر إلكتروني متكامل لعلامة نظارات في مصر، اتبنى من أول مراجعة التصميم لحد إصدار الإنتاج المؤمَّن. العميل بيتصفح الإطارات والنظارات الشمسية بالعربي أو الإنجليزي بتخطيط RTL كامل ومظهر فاتح وداكن وسلة ودفع شغالين كويس على الموبايل. ووراء المتجر لوحة موظفين خاصة بيدير الفريق منها الطلبات والمخزون بين الفروع والكوبونات والمقالات ورسائل العملاء من غير ما يلمس كود."
        },
        "challenge": {
          "en": "A retail brand with several branches needs one source of truth for stock and orders, staff who each see only what their role allows, and a storefront that ranks in search in two languages. Payments add a further risk: a duplicated or forged payment notification must never mark an order as paid twice.",
          "ar": "براند تجزئة بعدة فروع محتاج مصدر واحد للحقيقة للمخزون والطلبات، وموظفين كل واحد يشوف بس اللي دوره يسمح بيه، وواجهة تظهر في البحث بلغتين. والدفع بيضيف خطر تاني: إشعار دفع مكرر أو مزوَّر لازم ما يخلّيش الطلب يتحسب مدفوع مرتين."
        },
        "solution": {
          "en": "The store runs on Cloudflare Workers with a PostgreSQL database reached through Hyperdrive and images in R2. Prices, shipping and coupons are always recalculated on the server, so nothing the browser sends can change what a customer pays. Stock moves through a ledger with reservations, and orders follow strict state machines for order, payment and fulfilment. Staff sign in with scrypt-hashed passwords, server-side sessions and mandatory two-factor codes, and their permissions are scoped per branch. The payment layer is a provider interface with a Paymob adapter that verifies HMAC signatures and handles each webhook event idempotently. A Content Security Policy with per-request nonces, an accessibility audit over the public pages in both languages and themes, and a tested backup and restore drill complete the hardening.",
          "ar": "المتجر شغال على Cloudflare Workers مع قاعدة PostgreSQL عبر Hyperdrive وصور على R2. الأسعار والشحن والكوبونات بتتحسب دايمًا على الخادم، فمفيش حاجة بيبعتها المتصفح تغيّر اللي العميل بيدفعه. المخزون بيتحرك عبر سجل حركات مع حجوزات، والطلبات ماشية على حالات صارمة للطلب والدفع والتجهيز. الموظفين بيدخلوا بكلمات سر مشفّرة بـ scrypt وجلسات على الخادم وكود تحقق ثنائي إلزامي، وصلاحياتهم محدودة بالفرع. طبقة الدفع واجهة مزوّد مع محوّل Paymob بيتحقق من توقيع HMAC وبيعالج كل webhook مرة واحدة فقط. وسياسة CSP بـ nonce لكل طلب ومراجعة وصول على الصفحات العامة باللغتين والمظهرين وتمرين نسخ احتياطي واستعادة مجرَّب بيكمّلوا التأمين."
        },
        "features": {
          "en": "A bilingual storefront with real right-to-left layout, light and dark themes, a product catalogue with filters, a cart and a sectioned checkout.\nAn announcement bar, a promotional slider and a floating WhatsApp button that the team can use to push offers and answer customers quickly.\nA bilingual blog with a draft and publish workflow, and a contact form that lands in a support inbox where staff can close and reopen tickets.\nCoupons that staff create, enable and disable from the dashboard, plus shipping rates calculated by the server.\nA staff dashboard covering orders, inventory by branch, customers, finance with CSV export, branches and a full audit log.\nMandatory two-factor sign-in for staff with a scannable QR code, invitations by email and permissions scoped to a branch.\nA payment provider interface with signed, idempotent webhooks, so an online payment can be switched on without reworking the order flow.\nSearch-engine setup done properly: canonical and hreflang tags, Open Graph, product structured data, breadcrumbs, a localised sitemap and robots file.",
          "ar": "متجر بلغتين بتخطيط RTL حقيقي ومظهر فاتح وداكن وكتالوج منتجات بفلاتر وسلة وإتمام طلب بأقسام.\nشريط إعلانات وسلايدر عروض وزر واتساب عائم يستخدمهم الفريق لدفع العروض والرد على العملاء بسرعة.\nمدونة بلغتين بسير مسودة ونشر، ونموذج تواصل بيوصل لصندوق دعم يقفل فيه الموظفين التذاكر ويفتحوها تاني.\nكوبونات ينشئها الموظف ويفعّلها ويوقفها من اللوحة، وأسعار شحن بتتحسب على الخادم.\nلوحة موظفين للطلبات والمخزون لكل فرع والعملاء والمالية مع تصدير CSV والفروع وسجل تدقيق كامل.\nدخول ثنائي إلزامي للموظفين مع QR قابل للمسح ودعوات بالبريد وصلاحيات محدودة بالفرع.\nواجهة مزوّد دفع مع webhooks موقّعة ومعالجة مرة واحدة، فتفعيل الدفع الإلكتروني ما يحتاجش إعادة بناء سير الطلب.\nإعداد محركات البحث بشكل سليم: canonical وhreflang وOpen Graph وبيانات منتجات منظمة ومسارات التنقل وخريطة موقع وrobots بكل لغة."
        },
        "dashboard": {
          "en": "The owner runs the whole store from one admin panel. The overview shows net revenue, order count, average order value and new customers, with an alert for orders that need attention, a 7, 30 or 90 day switch, a daily revenue chart, top products and branch performance.\nThe orders screen has status tabs (all, awaiting payment, confirmed, processing, completed, cancelled). Each row shows the order reference, customer, payment state (paid, cash on delivery, unpaid), fulfilment state, a needs-refund flag and the total in EGP.\nThe finance screen shows collected, refunded and net totals, cash still due on delivery and a breakdown by payment method, with CSV export. Inventory is tracked per branch.\nThe sidebar also covers products, branches, customers, coupons, a blog, contact messages, an audit log of staff actions and staff accounts, so the owner needs no developer for daily work.",
          "ar": "صاحب المتجر بيدير كل حاجة من لوحة تحكم واحدة. النظرة العامة بتعرض صافي الإيراد وعدد الطلبات ومتوسط قيمة الطلب والعملاء الجدد، مع تنبيه بالطلبات اللي محتاجة متابعة، وتبديل بين 7 و30 و90 يوم، ورسم بياني للإيراد اليومي، وأكتر المنتجات مبيعًا وأداء الفروع.\nشاشة الطلبات فيها تبويبات للحالات (الكل، في انتظار الدفع، مؤكد، قيد التجهيز، مكتمل، ملغي). كل صف بيعرض رقم الطلب والعميل وحالة الدفع (مدفوع، دفع عند الاستلام، غير مدفوع) وحالة التنفيذ وعلامة الاسترداد والإجمالي بالجنيه.\nشاشة المالية بتعرض المحصّل والمسترد والصافي والمبالغ المستحقة عند التسليم وتوزيع الدفع حسب الوسيلة، مع تصدير CSV. المخزون بيتتابع لكل فرع.\nوالقائمة الجانبية كمان فيها المنتجات والفروع والعملاء والكوبونات والمدونة ورسائل التواصل وسجل مراجعة لأفعال الموظفين وحسابات الموظفين، فصاحب المتجر مش محتاج مطور في الشغل اليومي."
        },
        "responsibilities": {
          "en": "I took the project from design audit and architecture to a tested production release.\nI built the storefront and the staff dashboard, including the database schema, pricing, stock and order logic.\nI set up staff authentication with two-factor codes, branch-scoped permissions and audit logging.\nI integrated the payment provider with signature checks and idempotent handling.\nI handled SEO, accessibility, security headers, backups and deployment on Cloudflare.",
          "ar": "أخدت المشروع من مراجعة التصميم والمعمارية لحد إصدار إنتاج مُختبَر.\nبنيت المتجر ولوحة الموظفين، بما فيها مخطط قاعدة البيانات ومنطق الأسعار والمخزون والطلبات.\nجهّزت دخول الموظفين بكود ثنائي وصلاحيات بالفرع وسجل تدقيق.\nربطت مزوّد الدفع مع فحص التوقيع والمعالجة لمرة واحدة.\nتعاملت مع SEO والوصول وترويسات الأمان والنسخ الاحتياطي والنشر على Cloudflare."
        },
        "results": {
          "en": "The production environment is configured and the storefront is polished with branded social links and a real branch. Online payments are not switched on and the product content is demonstration content until the real catalogue is added. Everything needed to launch is already in place.",
          "ar": "بيئة الإنتاج مُعدّة والمتجر مُحسَّن بروابط التواصل وفرع حقيقي. الدفع الإلكتروني غير مفعّل ومحتوى المنتجات تجريبي لحين إضافة الكتالوج الحقيقي. وكل اللي محتاجه الإطلاق جاهز بالفعل."
        }
      },
      {
        "id": "prj-aldoctor",
        "order": 14,
        "status": "published",
        "updatedAt": "2026-12-01T12:00:00.000Z",
        "slug": "aldoctor-dates",
        "category": "e-commerce",
        "image": "/images/projects/aldoctor/cover.webp",
        "featured": true,
        "year": "2026",
        "role": {
          "en": "Full-Stack Developer",
          "ar": "مطوّر ويب متكامل"
        },
        "client": {
          "en": "",
          "ar": ""
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "title": {
          "en": "Al Doktor — Dates & Natural Products Store",
          "ar": "الدكتور — متجر تمور ومنتجات طبيعية"
        },
        "summary": {
          "en": "Live Arabic/English online store for dates, honey and natural oils, with checkout, WhatsApp order confirmation and a full admin panel with push alerts.",
          "ar": "متجر إلكتروني شغّال بالعربية والإنجليزية للتمور والعسل والزيوت الطبيعية، مع سلة ودفع وتأكيد الطلب عبر واتساب ولوحة إدارة كاملة بإشعارات فورية."
        },
        "gallery": [
          {
            "src": "/images/projects/aldoctor/cover.webp",
            "caption": {
              "en": "Storefront on desktop and mobile",
              "ar": "المتجر على الكمبيوتر والموبايل"
            }
          },
          {
            "src": "/images/projects/aldoctor/shop.webp",
            "caption": {
              "en": "Shop and categories",
              "ar": "صفحة المتجر والأقسام"
            }
          },
          {
            "src": "/images/projects/aldoctor/page.webp",
            "caption": {
              "en": "About page",
              "ar": "صفحة من نحن"
            }
          },
          {
            "src": "/images/projects/aldoctor/mobile.webp",
            "caption": {
              "en": "Mobile experience",
              "ar": "تجربة الموبايل"
            }
          },
          {
            "src": "/images/projects/aldoctor/admin-dashboard.webp",
            "caption": {
              "en": "Admin home: today's orders and sales, orders awaiting confirmation, latest orders and low-stock warnings.",
              "ar": "الصفحة الرئيسية للوحة: طلبات ومبيعات اليوم والطلبات المنتظرة وآخر الطلبات وتنبيهات المخزون."
            }
          },
          {
            "src": "/images/projects/aldoctor/admin-orders.webp",
            "caption": {
              "en": "Orders list with status badges for the confirmation and shipping flow.",
              "ar": "قائمة الطلبات بشارات الحالة لمسار التأكيد والشحن."
            }
          },
          {
            "src": "/images/projects/aldoctor/admin-invoice.webp",
            "caption": {
              "en": "Printable sales invoice generated from a confirmed order.",
              "ar": "فاتورة مبيعات قابلة للطباعة من طلب مؤكد."
            }
          },
          {
            "src": "/images/projects/aldoctor/admin-products.webp",
            "caption": {
              "en": "Products and stock per size.",
              "ar": "المنتجات والمخزون لكل مقاس."
            }
          },
          {
            "src": "/images/projects/aldoctor/admin-pos.webp",
            "caption": {
              "en": "Cashier screen for in-store sales.",
              "ar": "شاشة الكاشير لمبيعات المحل."
            }
          },
          {
            "src": "/images/projects/aldoctor/admin-reports.webp",
            "caption": {
              "en": "Reports with KPIs, daily sales chart and governorate breakdown.",
              "ar": "التقارير بمؤشرات الأداء ورسم المبيعات اليومية وتوزيع المحافظات."
            }
          }
        ],
        "stack": "Next.js, React, Tailwind CSS, Cloudflare Workers, Cloudflare D1, Cloudflare R2, Web Push",
        "liveUrl": "https://aldoctordates.com",
        "githubUrl": "",
        "projectStatus": "completed",
        "overview": {
          "en": "Al Doktor is a live online store for dates, honey and natural oils, running on its own domain. Customers shop in Arabic or English, add products to a cart, pay and then confirm the order with one tap on WhatsApp. The owner runs the whole business from an admin panel on their phone or computer, and gets a push alert the moment an order arrives.",
          "ar": "الدكتور متجر إلكتروني شغّال فعليًا للتمور والعسل والزيوت الطبيعية على دومين خاص. العميل بيتسوق بالعربي أو الإنجليزي ويضيف للسلة ويدفع ويأكد الطلب بضغطة على واتساب. وصاحب النشاط بيدير شغله كله من لوحة إدارة على موبايله أو الكمبيوتر، وبيجيله إشعار فوري أول ما يوصل طلب."
        },
        "challenge": {
          "en": "A small family business needs to sell online without hiring a developer for every change. The owner has to price products, manage stock, run discounts, print invoices and follow up with customers alone, and cannot afford to miss an order or a failed checkout.",
          "ar": "نشاط عائلي صغير محتاج يبيع أونلاين من غير ما يشغّل مطوّر مع كل تعديل. صاحب النشاط لازم يسعّر ويدير المخزون ويعمل خصومات ويطبع فواتير ويتابع العملاء لوحده، وما يقدرش يفوّت طلب أو عملية دفع فاشلة."
        },
        "solution": {
          "en": "The storefront is exported as fast static pages and served from Cloudflare, while a Worker API with a D1 database and R2 image storage handles products, orders and customers. The admin panel is role based: the owner decides what each staff member can open, and every sensitive action is written to an audit log. Passwords are hashed, logins are rate limited, and prices are always recalculated on the server. Web Push notifies the owner of new orders and failed checkouts even when the panel is closed, and a built-in point of sale lets the team record in-person sales against the same stock.",
          "ar": "المتجر بيتصدّر كصفحات ثابتة سريعة وبيتقدّم من Cloudflare، وواجهة Worker مع قاعدة D1 وتخزين صور R2 بيدير المنتجات والطلبات والعملاء. لوحة الإدارة بصلاحيات: صاحب النشاط بيحدد لكل موظف إيه اللي يفتحه، وكل إجراء حساس بيتسجل في سجل تدقيق. كلمات السر مشفّرة والدخول محدود المحاولات والأسعار بتتحسب دايمًا على الخادم. وإشعارات Web Push بتنبّه صاحب النشاط بالطلبات الجديدة والدفع الفاشل حتى والمتصفح مقفول، ونقطة بيع مدمجة بتسجّل مبيعات المحل على نفس المخزون."
        },
        "features": {
          "en": "An Arabic-first storefront with an English version, category pages, search, product pages, a cart and a short checkout.\nWhatsApp order confirmation, so the customer sends a ready-made message with their order details in one tap.\nAn order tracking page where customers follow their order with their phone number.\nAn admin panel for orders, products, categories, coupons, shipping rates, customers, invoices and site settings, all editable without a developer.\nMarketing tools: discount coupons, campaigns that tag orders by source, and a traffic page that shows visits and where they come from.\nReports with date ranges and downloads, plus printable invoices.\nA point of sale for in-person orders that uses the same stock as the website.\nStaff accounts with roles, an audit log of every sensitive action, and Web Push alerts with a bell panel and sound for new orders and checkout failures.\nSearch-engine setup with a sitemap and structured product data, and a manifest so the admin panel can be installed on a phone.",
          "ar": "متجر عربي أولًا مع نسخة إنجليزية وصفحات أقسام وبحث وصفحات منتجات وسلة وإتمام طلب قصير.\nتأكيد الطلب عبر واتساب، فالعميل بيبعت رسالة جاهزة بتفاصيل طلبه بضغطة.\nصفحة تتبع الطلب يتابع فيها العميل طلبه برقم موبايله.\nلوحة إدارة للطلبات والمنتجات والأقسام والكوبونات وأسعار الشحن والعملاء والفواتير وإعدادات الموقع، كلها قابلة للتعديل من غير مطوّر.\nأدوات تسويق: كوبونات خصم وحملات بتوسم الطلبات بمصدرها وصفحة زيارات بتوضح الزيارات ومن فين جت.\nتقارير بنطاقات تاريخ وتحميل، وفواتير قابلة للطباعة.\nنقطة بيع للطلبات الحضورية على نفس مخزون الموقع.\nحسابات موظفين بأدوار وسجل تدقيق لكل إجراء حساس وإشعارات Web Push مع لوحة جرس وصوت للطلبات الجديدة وأخطاء الدفع.\nإعداد محركات البحث بخريطة موقع وبيانات منتجات منظمة، وملف manifest عشان تتثبّت لوحة الإدارة على الموبايل."
        },
        "dashboard": {
          "en": "The store owner and staff work from an Arabic, right-to-left admin panel. The home screen shows today's orders, today's sales, the last seven days of sales and the number of orders waiting for confirmation, with a table of the latest orders in coloured status badges and a low-stock warning list.\nThe orders screen lets staff move each order through confirmation and shipping. A confirmed order produces a printable invoice with invoice number, paid and remaining amounts, customer and address, itemised lines, coupon discount, shipping and the amount due, saved as PDF or printed.\nProducts and inventory track catalogue items and stock per size. A built-in cashier screen records in-store sales with a searchable product list, size picker, discount, payment method (cash, card, wallet) and amount received.\nReports cover 7, 30 and 90 day periods with CSV export and print: total sales, order count, average order, conversion rate, coupon discounts, cancelled and returned orders, a daily sales chart and breakdowns by governorate and top products.",
          "ar": "صاحب المتجر والموظفين بيشتغلوا من لوحة تحكم عربية بالكامل بتخطيط من اليمين لليسار. الشاشة الرئيسية بتعرض طلبات اليوم ومبيعات اليوم ومبيعات آخر 7 أيام وعدد الطلبات المنتظرة للتأكيد، مع جدول بآخر الطلبات بشارات حالة ملونة وقائمة تنبيه بالأصناف اللي مخزونها قليل.\nشاشة الطلبات بتخلّي الموظف ينقل كل طلب بين التأكيد والشحن. والطلب المؤكد بيطلع منه فاتورة قابلة للطباعة فيها رقم الفاتورة والمدفوع والمتبقي والعميل والعنوان وبنود الطلب وخصم الكوبون والشحن والمبلغ المستحق، وتتحفظ PDF أو تتطبع.\nالمنتجات والمخزون بيتابعوا الأصناف والكميات لكل مقاس. وفيه شاشة كاشير مدمجة بتسجل مبيعات المحل ببحث في المنتجات واختيار المقاس والخصم ووسيلة الدفع (كاش، كارت، محفظة) والمبلغ المستلم.\nالتقارير بتغطي فترات 7 و30 و90 يوم مع تصدير CSV وطباعة: إجمالي المبيعات وعدد الطلبات ومتوسط الطلب ومعدل التحويل وخصومات الكوبونات والطلبات الملغية والمرتجعة، ورسم للمبيعات اليومية وتوزيع حسب المحافظة وأكتر المنتجات مبيعًا."
        },
        "responsibilities": {
          "en": "I built the whole product alone: storefront, admin panel, API and database.\nI designed the order, stock and discount logic so totals are always computed on the server.\nI added security basics: hashed passwords, role checks on every admin route, rate limits and an audit log.\nI set up push notifications, WhatsApp ordering, SEO and performance tuning.\nI deployed and maintain it on Cloudflare with its own domain and HTTPS.",
          "ar": "بنيت المنتج كله لوحدي: المتجر ولوحة الإدارة والـ API وقاعدة البيانات.\nصمّمت منطق الطلبات والمخزون والخصومات بحيث الإجماليات تتحسب دايمًا على الخادم.\nضفت أساسيات الأمان: كلمات سر مشفّرة وفحص صلاحيات على كل مسار إدارة وحدود محاولات وسجل تدقيق.\nجهّزت الإشعارات الفورية والطلب عبر واتساب وSEO وتحسين الأداء.\nنشرته وبصونه على Cloudflare بدومين خاص وHTTPS."
        },
        "results": {
          "en": "The store is live on its own domain with HTTPS, indexed through Search Console, and managed day to day by its owner from the admin panel. New orders reach the owner as instant alerts, and the same stack can be reused for other small shops.",
          "ar": "المتجر شغّال على دومين خاص مع HTTPS ومُفهرس عبر Search Console ويديره صاحبه يوميًا من لوحة الإدارة. الطلبات الجديدة بتوصله كتنبيه فوري، ونفس الأساس ينفع لمتاجر صغيرة تانية."
        }
      },
      {
        "id": "prj-elshafey",
        "order": 15,
        "status": "published",
        "updatedAt": "2026-12-01T12:00:00.000Z",
        "slug": "elshafey-fertilizers",
        "category": "web-apps",
        "image": "/images/projects/elshafey/cover.webp",
        "featured": true,
        "year": "2026",
        "role": {
          "en": "Full-Stack Developer",
          "ar": "مطوّر ويب متكامل"
        },
        "client": {
          "en": "",
          "ar": ""
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "title": {
          "en": "El Shafey — Fertilizers Website & Inventory Dashboard",
          "ar": "الشافعي — موقع أسمدة ولوحة مخزون ومبيعات"
        },
        "summary": {
          "en": "Arabic RTL website for an agricultural fertilizer company with a product catalogue, plus a private dashboard for inventory, point of sale, returns and permissions.",
          "ar": "موقع عربي RTL لشركة أسمدة زراعية بكتالوج منتجات، مع لوحة خاصة للمخزون ونقطة البيع والمرتجعات والصلاحيات."
        },
        "gallery": [
          {
            "src": "/images/projects/elshafey/cover.webp",
            "caption": {
              "en": "Website on desktop and mobile",
              "ar": "الموقع على الكمبيوتر والموبايل"
            }
          },
          {
            "src": "/images/projects/elshafey/shop.webp",
            "caption": {
              "en": "Products catalogue",
              "ar": "كتالوج المنتجات"
            }
          },
          {
            "src": "/images/projects/elshafey/page.webp",
            "caption": {
              "en": "Product page",
              "ar": "صفحة المنتج"
            }
          },
          {
            "src": "/images/projects/elshafey/mobile.webp",
            "caption": {
              "en": "Mobile experience",
              "ar": "تجربة الموبايل"
            }
          },
          {
            "src": "/images/projects/elshafey/admin-overview.webp",
            "caption": {
              "en": "Admin overview with sales, stock and operations summary cards and a role-aware sidebar.",
              "ar": "نظرة عامة للوحة التحكم مع ملخصات المبيعات والمخزون والتشغيل وقائمة جانبية حسب الصلاحيات."
            }
          },
          {
            "src": "/images/projects/elshafey/admin-inventory.webp",
            "caption": {
              "en": "Inventory list across two warehouses with per-item quantities and stock levels.",
              "ar": "قائمة المخزون عبر مخزنين مع كميات كل صنف ومستويات المخزون."
            }
          },
          {
            "src": "/images/projects/elshafey/admin-pos.webp",
            "caption": {
              "en": "New sale screen: item search, cart lines, payment and customer fields, delivery toggle.",
              "ar": "شاشة بيع جديد: بحث عن الأصناف وبنود السلة وحقول الدفع والعميل وخيار التوصيل."
            }
          },
          {
            "src": "/images/projects/elshafey/admin-deliveries.webp",
            "caption": {
              "en": "Deliveries board with orders in several statuses assigned to staff.",
              "ar": "لوحة التوصيلات بطلبات بحالات متعددة موزعة على الموظفين."
            }
          },
          {
            "src": "/images/projects/elshafey/admin-roles.webp",
            "caption": {
              "en": "Roles and permissions screen controlling what each employee can access.",
              "ar": "شاشة الأدوار والصلاحيات التي تحدد ما يصل إليه كل موظف."
            }
          },
          {
            "src": "/images/projects/elshafey/admin-traffic.webp",
            "caption": {
              "en": "Website traffic analytics for the last 30 days.",
              "ar": "تحليلات زيارات الموقع لآخر 30 يومًا."
            }
          }
        ],
        "stack": "Next.js, React, TypeScript, Cloudflare Workers, Cloudflare D1, Vitest",
        "liveUrl": "https://elshafey.mohamedselim.workers.dev",
        "githubUrl": "https://github.com/mohamedselimdev/elshafey",
        "projectStatus": "in-progress",
        "overview": {
          "en": "El Shafey is a website and private dashboard for an agricultural fertilizer company. The public site presents organic and chemical products, services and a contact flow in Arabic, and visitors can send an order request. Behind it, staff run the real business: stock in several warehouses, sales at the counter, returns, deliveries, tasks and employees, all from one system.",
          "ar": "الشافعي موقع ولوحة خاصة لشركة أسمدة زراعية. الموقع العام بيعرض المنتجات العضوية والكيماوية والخدمات وطريقة التواصل بالعربي، وبيقدر الزائر يبعت طلب. ووراءه الموظفين بيديروا الشغل الفعلي: المخزون في عدة مخازن والبيع على الكاونتر والمرتجعات والتسليمات والمهام والموظفين، كله من نظام واحد."
        },
        "challenge": {
          "en": "The company ran on paper and spreadsheets, so stock, sales and returns rarely agreed. It needed one system where every quantity can be traced, cost prices stay hidden from staff who should not see them, and each employee only opens what their role allows.",
          "ar": "الشركة كانت شغالة بالورق والجداول، فالمخزون والمبيعات والمرتجعات نادرًا ما كانوا بيتطابقوا. محتاجة نظام واحد كل كمية فيه ليها أثر، وأسعار التكلفة مخفية عن اللي ما يصحش يشوفها، وكل موظف يفتح بس اللي دوره يسمح بيه."
        },
        "solution": {
          "en": "Public pages are static and fast, while the dashboard is rendered on the server and talks to a D1 database through parameterised SQL. Every stock change runs in one atomic transaction with a conditional update, so stock can never go negative, and every movement leaves an immutable ledger row. Permissions are checked on the server for every action and cost prices are never sent to the browser unless the role allows it. Logins are rate limited, security headers are enforced, and each sensitive action is recorded in an audit log. Integration tests run against the same SQL used in production, and a written security review ranks what is done and what is left.",
          "ar": "الصفحات العامة ثابتة وسريعة، واللوحة بتتصيّر على الخادم وبتكلم قاعدة D1 عبر SQL بمعاملات. كل تغيير في المخزون بيتنفذ في معاملة ذرية واحدة بتحديث مشروط، فالمخزون ما ينزلش تحت الصفر، وكل حركة بتساب في سجل لا يُعدَّل. الصلاحيات بتتفحص على الخادم لكل إجراء، وأسعار التكلفة ما بتتبعتش للمتصفح إلا لو الدور يسمح. محاولات الدخول محدودة وترويسات الأمان مفروضة وكل إجراء حساس متسجل في سجل تدقيق. واختبارات التكامل بتشتغل على نفس SQL المستخدم في الإنتاج، ومراجعة أمان مكتوبة بترتّب اللي اتعمل واللي فاضل."
        },
        "features": {
          "en": "An Arabic right-to-left website with a product catalogue, product pages, services, an about page and a contact page.\nA website order form with rate limiting that feeds the dashboard as new orders.\nInventory across warehouses: items, receipts, outgoing stock, counts, adjustments and low-stock alerts, with a full movement history.\nPrice list import from a spreadsheet, and CSV export of reports.\nA point of sale with payments, printable receipts and returns that put stock back correctly.\nDelivery tracking with status buttons, plus tasks for the team.\nEmployees and custom roles with fine-grained permissions, and an audit log of sensitive actions.\nAnalytics and a traffic page, and a content editor so the owner can change site text and products without a developer.",
          "ar": "موقع عربي RTL بكتالوج منتجات وصفحات منتجات وخدمات ومن نحن وتواصل.\nنموذج طلب من الموقع بحد معدّل طلبات بيوصل للوحة كطلبات جديدة.\nمخزون عبر مخازن: أصناف واستلام وصرف وجرد وتسويات وتنبيه نقص، مع سجل حركات كامل.\nاستيراد قائمة أسعار من جدول وتصدير التقارير CSV.\nنقطة بيع بمدفوعات وإيصالات قابلة للطباعة ومرتجعات بترجّع المخزون صح.\nتتبع التسليمات بأزرار حالة، ومهام للفريق.\nموظفين وأدوار مخصصة بصلاحيات دقيقة وسجل تدقيق للإجراءات الحساسة.\nتحليلات وصفحة زيارات، ومحرر محتوى يغيّر منه صاحب الشركة نصوص الموقع والمنتجات من غير مطوّر."
        },
        "dashboard": {
          "en": "Staff work from a role-aware admin panel: the sidebar shows only what each employee is allowed to open. The overview gives summary cards for sales, stock and operations.\nInventory lists every item across the warehouses with quantities and stock levels, plus stock movements and adjustments. The point-of-sale screen records a sale in seconds: search an item, add cart lines with unit, available stock and price, then set the warehouse, discount, payment method, amount paid, customer name and phone, notes and whether delivery is needed.\nThe deliveries board tracks orders by status and assigns each one to an employee. The roles screen controls permissions per role, so an owner can decide what each employee can see and do. A traffic screen shows website visits over the last 30 days, next to sales analytics, employees and tasks.",
          "ar": "الموظفين بيشتغلوا من لوحة تحكم بتعرف الصلاحيات: القائمة الجانبية بتظهر لكل موظف اللي مسموحله يفتحه بس. النظرة العامة فيها بطاقات ملخصة للمبيعات والمخزون والتشغيل.\nالمخزون بيعرض كل صنف في كل المخازن بالكميات ومستويات المخزون، مع حركات المخزون والتسويات. وشاشة نقطة البيع بتسجل البيع في ثواني: بتدور على الصنف وتضيف بنود السلة بالوحدة والمتاح والسعر، وبعدها المخزن والخصم ووسيلة الدفع والمبلغ المدفوع واسم العميل ورقمه والملاحظات وهل مطلوب توصيل.\nلوحة التوصيلات بتتابع الطلبات بالحالة وبتوزعها على الموظفين. وشاشة الأدوار بتتحكم في الصلاحيات لكل دور، فالمالك يقرر كل موظف يشوف إيه ويعمل إيه. وفيه شاشة لزيارات الموقع آخر 30 يوم، جنب تحليلات المبيعات والموظفين والمهام."
        },
        "responsibilities": {
          "en": "I designed the architecture, the database schema and the written decisions behind them.\nI built the public website and the full dashboard.\nI implemented sessions, lockout, role permissions and the audit trail.\nI wrote integration tests for stock, sales, returns, orders, deliveries and permissions.\nI carried out a security review and prepared the launch checklist and the Cloudflare deployment.",
          "ar": "صمّمت المعمارية ومخطط قاعدة البيانات والقرارات المكتوبة وراهم.\nبنيت الموقع العام واللوحة كاملة.\nنفّذت الجلسات والقفل المؤقت وصلاحيات الأدوار وسجل التدقيق.\nكتبت اختبارات تكامل للمخزون والمبيعات والمرتجعات والطلبات والتسليمات والصلاحيات.\nعملت مراجعة أمان وجهّزت قائمة الإطلاق والنشر على Cloudflare."
        },
        "results": {
          "en": "The public site is live and the dashboard is under active development, so the content shown is demonstration content until the real catalogue is entered. The system already handles stock, sales and returns with traced quantities, and shows how a business of this kind can move off paper.",
          "ar": "الموقع العام شغّال واللوحة قيد التطوير، فالمحتوى المعروض تجريبي لحين إدخال الكتالوج الحقيقي. النظام بالفعل بيدير المخزون والمبيعات والمرتجعات بكميات متتبَّعة، وبيوضح إزاي نشاط زي ده ينتقل من الورق."
        }
      },
      {
        "id": "prj-hager",
        "order": 1,
        "status": "published",
        "updatedAt": "2026-10-16T12:00:00.000Z",
        "slug": "hager-el-desouky",
        "title": {
          "en": "Hager El Desouky — Real Estate Portfolio",
          "ar": "هاجر الدسوقي — بورتفوليو عقارات"
        },
        "summary": {
          "en": "A bilingual real estate website with property search, viewing requests, WhatsApp contact and an admin dashboard.",
          "ar": "موقع عقاري بالعربية والإنجليزية، مع بحث عن الوحدات وطلبات معاينة وتواصل عبر واتساب ولوحة إدارة."
        },
        "category": "web-apps",
        "image": "/images/projects/hager/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/hager/cover.webp",
            "caption": {
              "en": "Website on desktop and mobile",
              "ar": "الموقع على الكمبيوتر والموبايل"
            }
          },
          {
            "src": "/images/projects/hager/home.webp",
            "caption": {
              "en": "Arabic homepage",
              "ar": "الصفحة الرئيسية بالعربية"
            }
          },
          {
            "src": "/images/projects/hager/properties.webp",
            "caption": {
              "en": "Property listings and filters; sample listings are labelled",
              "ar": "الوحدات والفلاتر مع توضيح البيانات التجريبية"
            }
          },
          {
            "src": "/images/projects/hager/booking.webp",
            "caption": {
              "en": "Viewing and consultation request form",
              "ar": "نموذج طلب معاينة أو استشارة"
            }
          },
          {
            "src": "/images/projects/hager/english.webp",
            "caption": {
              "en": "English homepage",
              "ar": "الصفحة الرئيسية بالإنجليزية"
            }
          },
          {
            "src": "/images/projects/hager/mobile.webp",
            "caption": {
              "en": "Responsive mobile homepage",
              "ar": "الصفحة الرئيسية على الموبايل"
            }
          },
          {
            "src": "/images/projects/hager/dashboard-dashboard.webp",
            "caption": {
              "en": "Admin home with unit and booking summary",
              "ar": "الصفحة الرئيسية للوحة الإدارة بملخص الوحدات والحجوزات"
            }
          },
          {
            "src": "/images/projects/hager/dashboard-properties.webp",
            "caption": {
              "en": "Properties screen: add, edit and remove units",
              "ar": "شاشة العقارات: إضافة الوحدات وتعديلها وحذفها"
            }
          },
          {
            "src": "/images/projects/hager/dashboard-bookings.webp",
            "caption": {
              "en": "Viewing requests with date, time and status",
              "ar": "طلبات المعاينة بالتاريخ والوقت والحالة"
            }
          },
          {
            "src": "/images/projects/hager/dashboard-settings.webp",
            "caption": {
              "en": "Settings: contact WhatsApp number",
              "ar": "الإعدادات: رقم واتساب للتواصل"
            }
          }
        ],
        "stack": "Next.js, React, TypeScript, Tailwind CSS, Zod, Cloudflare Workers, Cloudflare KV",
        "liveUrl": "https://hager-desouky-realestate.mohamedselim.workers.dev",
        "githubUrl": "https://github.com/mohamedselimdev/hagereldesouky-portfolio",
        "featured": true,
        "projectStatus": "completed",
        "year": "2026",
        "role": {
          "en": "Full-Stack Developer",
          "ar": "مطوّر ويب متكامل"
        },
        "client": {
          "en": "Hager El Desouky — Real Estate Consultant",
          "ar": "هاجر الدسوقي — مستشارة عقارية"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "A bilingual website for a real estate broker in Egypt. Visitors browse the available units, read the details and book a viewing online, and the broker manages everything from a private control panel.",
          "ar": "موقع ثنائي اللغة لسمسار عقاري في مصر. يتصفح الزائر الوحدات المتاحة ويطلع على تفاصيلها ثم يحجز معاينة مباشرة من الموقع، ويدير السمسار كل شيء من لوحة تحكم خاصة به."
        },
        "challenge": {
          "en": "The broker handled listings and viewing requests through chat messages and phone calls, so units went out of date and appointments overlapped or were forgotten. He needed a professional site he could update himself without a developer.",
          "ar": "كان السمسار يدير الوحدات وطلبات المعاينة عبر الرسائل والمكالمات، فتتأخر بيانات الوحدات ويحدث تضارب في المواعيد أو يُنسى بعضها. احتاج إلى موقع احترافي يحدّثه بنفسه دون الرجوع إلى مطوّر."
        },
        "solution": {
          "en": "I built the site on Next.js and deployed it to Cloudflare Workers, with listings, bookings and settings stored in Cloudflare KV. A protected admin area lets the broker add and edit units, follow booking requests and change his contact number. The booking form checks the time slot, so the same appointment cannot be taken twice.",
          "ar": "بنيت الموقع على Next.js ونشرته على Cloudflare Workers، وتُحفظ الوحدات والحجوزات والإعدادات في Cloudflare KV. تتيح لوحة الإدارة المحمية للسمسار إضافة الوحدات وتعديلها ومتابعة طلبات الحجز وتغيير رقم التواصل. ويتحقق نموذج الحجز من الموعد، فلا يُحجز الموعد نفسه مرتين."
        },
        "features": {
          "en": "Arabic and English interface with right-to-left layout\nLight and dark themes\nProperty listing page with unit details and images\nOnline viewing booking form with date and time slots\nA slot is locked once booked, so there are no double appointments\nRate limiting on the booking endpoint against spam\nOptional Telegram and email alerts for each new booking\nWhatsApp button that uses the number set in the dashboard\nAdmin area behind password authentication\nAdd, edit and delete units from the dashboard\nBooking management with confirm and cancel actions\nSearch-engine robots file and privacy page",
          "ar": "واجهة بالعربية والإنجليزية مع اتجاه من اليمين إلى اليسار\nوضعان فاتح وداكن\nصفحة عرض الوحدات بتفاصيل وصور لكل وحدة\nنموذج حجز معاينة بتحديد التاريخ والوقت\nقفل الموعد بعد حجزه لمنع تكرار المواعيد\nحدّ لعدد الطلبات على نقطة الحجز للحماية من الرسائل المزعجة\nتنبيهات اختيارية عبر تيليجرام والبريد عند كل حجز جديد\nزر واتساب يعتمد على الرقم المحفوظ في لوحة التحكم\nلوحة إدارة محمية بكلمة مرور\nإضافة الوحدات وتعديلها وحذفها من لوحة التحكم\nإدارة الحجوزات بأزرار التأكيد والإلغاء\nملف robots لمحركات البحث وصفحة الخصوصية"
        },
        "dashboard": {
          "en": "The admin area opens on a summary of units and bookings. The properties screen is where the broker adds a unit with its code, name, location, type, area, rooms, price and image, then edits or removes it, and the public site updates at once. The bookings screen lists every viewing request with the client's name, phone, unit, date and time, and lets him confirm or cancel each one. The settings screen holds his WhatsApp number, which feeds the contact buttons across the site.",
          "ar": "تفتح لوحة الإدارة على ملخص للوحدات والحجوزات. في شاشة العقارات يضيف السمسار الوحدة بكودها واسمها وموقعها ونوعها ومساحتها وعدد غرفها وسعرها وصورتها، ثم يعدّلها أو يحذفها فيتحدّث الموقع العام فورًا. وتعرض شاشة الحجوزات كل طلب معاينة باسم العميل ورقمه والوحدة والتاريخ والوقت، مع أزرار لتأكيد الحجز أو إلغائه. أما شاشة الإعدادات فتحتوي على رقم واتساب الذي تعتمد عليه أزرار التواصل في الموقع."
        },
        "responsibilities": {
          "en": "Analysed the broker's workflow and defined the booking and listing flow\nDesigned the bilingual, right-to-left interface\nBuilt the site and admin area with Next.js and TypeScript\nSet up Cloudflare KV storage, slot locking and rate limiting\nSecured the admin area and validated all input on the server\nDeployed to Cloudflare Workers",
          "ar": "تحليل طريقة عمل السمسار وتحديد مسار الحجز وعرض الوحدات\nتصميم واجهة ثنائية اللغة تدعم الاتجاه من اليمين إلى اليسار\nبناء الموقع ولوحة الإدارة بـ Next.js وTypeScript\nإعداد التخزين على Cloudflare KV وقفل المواعيد وتحديد معدل الطلبات\nحماية لوحة الإدارة والتحقق من كل المدخلات على الخادم\nالنشر على Cloudflare Workers"
        },
        "results": {
          "en": "The broker now publishes units and handles viewing requests on his own, and every appointment is recorded in one place. The dashboard was tested locally with demo data only.",
          "ar": "أصبح السمسار ينشر الوحدات ويتابع طلبات المعاينة بنفسه، وتُسجَّل كل المواعيد في مكان واحد. اختُبرت لوحة التحكم محليًا ببيانات تجريبية فقط."
        }
      },
      {
        "id": "prj-menna",
        "order": 2,
        "status": "published",
        "updatedAt": "2026-10-20T11:40:50.201Z",
        "slug": "menna-mostafa",
        "title": {
          "en": "Menna Mostafa — Real Estate Website & Dashboard",
          "ar": "منة مصطفى — موقع عقاري ولوحة تحكم"
        },
        "summary": {
          "en": "A bilingual real estate website for a property consultant: listings with search, viewing requests, WhatsApp contact and a dashboard to edit the whole site.",
          "ar": "موقع عقاري بالعربية والإنجليزية لمستشارة عقارية: عرض الوحدات مع البحث، وطلبات المعاينة، والتواصل عبر واتساب، ولوحة تحكم لتعديل الموقع كله."
        },
        "category": "web-apps",
        "image": "/images/projects/menna/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/menna/cover.webp",
            "caption": {
              "en": "Homepage on desktop and mobile",
              "ar": "الصفحة الرئيسية على الكمبيوتر والموبايل"
            }
          },
          {
            "src": "/images/projects/menna/properties.webp",
            "caption": {
              "en": "Property listings with search and filters; sample listings are labelled",
              "ar": "الوحدات مع البحث والفلاتر، والوحدات التجريبية موضّحة"
            }
          },
          {
            "src": "/images/projects/menna/booking.webp",
            "caption": {
              "en": "Viewing and consultation request form",
              "ar": "نموذج طلب معاينة أو استشارة"
            }
          },
          {
            "src": "/images/projects/menna/about.webp",
            "caption": {
              "en": "About page",
              "ar": "صفحة من أنا"
            }
          },
          {
            "src": "/images/projects/menna/mobile.webp",
            "caption": {
              "en": "Mobile views",
              "ar": "شاشات الموبايل"
            }
          },
          {
            "src": "/images/projects/menna/dashboard-dashboard.webp",
            "caption": {
              "en": "Dashboard home with booking counters and upcoming viewings",
              "ar": "الصفحة الرئيسية للوحة بعدّادات الحجوزات وأقرب المعاينات"
            }
          },
          {
            "src": "/images/projects/menna/dashboard-properties.webp",
            "caption": {
              "en": "Properties: add, edit and price units",
              "ar": "العقارات: إضافة الوحدات وتعديلها وتسعيرها"
            }
          },
          {
            "src": "/images/projects/menna/dashboard-bookings.webp",
            "caption": {
              "en": "Viewing requests with status",
              "ar": "طلبات المعاينة مع الحالة"
            }
          },
          {
            "src": "/images/projects/menna/dashboard-content.webp",
            "caption": {
              "en": "Site contact details editor",
              "ar": "تعديل بيانات التواصل في الموقع"
            }
          }
        ],
        "stack": "Next.js, React, TypeScript, Tailwind CSS, Zod, Cloudflare Workers, Cloudflare KV",
        "liveUrl": "https://menna-realestate.mohamedselim.workers.dev",
        "githubUrl": "https://github.com/mohamedselimdev/mennaportfolio",
        "featured": true,
        "projectStatus": "completed",
        "year": "2026",
        "role": {
          "en": "Full-Stack Developer",
          "ar": "مطوّر ويب متكامل"
        },
        "client": {
          "en": "Menna Mostafa — Real Estate Consultant",
          "ar": "منة مصطفى — مستشارة عقارية"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "A bilingual website for a real estate marketing company in Egypt. It presents the available units and projects, takes viewing bookings, and gives the team a private dashboard to run the content and follow the clients.",
          "ar": "موقع ثنائي اللغة لشركة تسويق عقاري في مصر. يعرض الوحدات والمشاريع المتاحة ويستقبل حجوزات المعاينة، ويمنح الفريق لوحة تحكم خاصة لإدارة المحتوى ومتابعة العملاء."
        },
        "challenge": {
          "en": "Listings, contact details and viewing requests were scattered across messages and spreadsheets. The company wanted one site where its team could change prices, units and contact data without waiting for a developer.",
          "ar": "كانت الوحدات وبيانات التواصل وطلبات المعاينة موزعة بين الرسائل وملفات الجداول. أرادت الشركة موقعًا واحدًا يعدّل فيه فريقها الأسعار والوحدات وبيانات التواصل دون انتظار مطوّر."
        },
        "solution": {
          "en": "I built the site on Next.js and deployed it to Cloudflare Workers, with content, units, bookings and uploaded images kept in Cloudflare KV. A protected dashboard covers units and prices, booking requests, site contact data and the WhatsApp number. Each change appears on the public site right after saving.",
          "ar": "بنيت الموقع على Next.js ونشرته على Cloudflare Workers، وتُحفظ المحتويات والوحدات والحجوزات والصور المرفوعة في Cloudflare KV. تغطي لوحة التحكم المحمية الوحدات والأسعار وطلبات الحجز وبيانات التواصل ورقم واتساب، ويظهر كل تعديل على الموقع العام بعد الحفظ مباشرة."
        },
        "features": {
          "en": "Arabic and English interface with right-to-left layout\nLight and dark themes\nProperty listing with area, rooms, price, status and installment tag\nPrice on request for units without a set price\nOnline viewing booking form with date and time slots\nBooked slots are locked to prevent double appointments\nRate limiting on the booking endpoint\nOptional Telegram and email alerts for each new booking\nWhatsApp contact button driven by a number set in the dashboard\nImage upload stored in Cloudflare KV and served from the site\nAdmin area behind password authentication\nDynamic sitemap and robots file for search engines",
          "ar": "واجهة بالعربية والإنجليزية مع اتجاه من اليمين إلى اليسار\nوضعان فاتح وداكن\nعرض الوحدات بالمساحة والغرف والسعر والحالة ووسم التقسيط\nخيار السعر عند الطلب للوحدات التي لا سعر لها\nنموذج حجز معاينة بتحديد التاريخ والوقت\nقفل المواعيد المحجوزة لمنع التكرار\nحدّ لعدد الطلبات على نقطة الحجز\nتنبيهات اختيارية عبر تيليجرام والبريد عند كل حجز جديد\nزر واتساب يعتمد على رقم يحدده الفريق من لوحة التحكم\nرفع الصور وحفظها في Cloudflare KV وعرضها من الموقع نفسه\nلوحة إدارة محمية بكلمة مرور\nخريطة موقع ديناميكية وملف robots لمحركات البحث"
        },
        "dashboard": {
          "en": "The dashboard opens on counters for total, pending and confirmed bookings and published units, with the next upcoming viewings and a bar view of booking status. The properties screen adds, edits and deletes units, including price, status, installments and image. The bookings screen lists each request with its date and time so the team can confirm or cancel it. A content screen edits the site's phone, email and address, and a settings screen sets the WhatsApp number used across the site.",
          "ar": "تفتح اللوحة على عدّادات إجمالي الحجوزات وما ينتظر منها وما تأكد، مع عدد الوحدات المنشورة وأقرب مواعيد المعاينة وعرض بالأشرطة لحالات الحجز. تتيح شاشة العقارات إضافة الوحدات وتعديلها وحذفها بسعرها وحالتها والتقسيط والصورة. وتعرض شاشة الحجوزات كل طلب بتاريخه ووقته ليؤكده الفريق أو يلغيه. وتعدّل شاشة بيانات الموقع الهاتف والبريد والعنوان، وتضبط شاشة الإعدادات رقم واتساب المستخدم في الموقع."
        },
        "responsibilities": {
          "en": "Planned the site structure and the booking and listing flow\nDesigned the bilingual, right-to-left interface with a light and dark theme\nBuilt the site and dashboard with Next.js and TypeScript\nSet up Cloudflare KV storage, image upload, slot locking and rate limiting\nSecured the admin area and validated all input on the server\nDeployed to Cloudflare Workers",
          "ar": "تخطيط هيكل الموقع ومسار الحجز وعرض الوحدات\nتصميم واجهة ثنائية اللغة تدعم الاتجاه من اليمين إلى اليسار بوضعين فاتح وداكن\nبناء الموقع ولوحة التحكم بـ Next.js وTypeScript\nإعداد التخزين على Cloudflare KV ورفع الصور وقفل المواعيد وتحديد معدل الطلبات\nحماية لوحة الإدارة والتحقق من كل المدخلات على الخادم\nالنشر على Cloudflare Workers"
        },
        "results": {
          "en": "The team now updates units, prices and contact data itself, and all viewing requests land in one list. The dashboard was tested locally with demo data only.",
          "ar": "أصبح الفريق يحدّث الوحدات والأسعار وبيانات التواصل بنفسه، وتصل كل طلبات المعاينة إلى قائمة واحدة. اختُبرت لوحة التحكم محليًا ببيانات تجريبية فقط."
        }
      },
      {
        "id": "prj-basaer",
        "order": 3,
        "status": "published",
        "updatedAt": "2026-10-03T01:34:07.959Z",
        "slug": "basaer-medical-center",
        "title": {
          "en": "Basaer Medical Center — Eye Clinic Booking Platform",
          "ar": "مركز بصائر لطب وجراحة العيون — منصة حجز وإدارة"
        },
        "summary": {
          "en": "Bilingual website and full clinic dashboard for an ophthalmology center: online booking with no double-booking, doctor schedules, patient records, staff roles and live new-booking alerts.",
          "ar": "موقع ثنائي اللغة ولوحة إدارة كاملة لمركز طب وجراحة عيون: حجز أونلاين بدون تكرار للمواعيد، جداول الأطباء، ملفات المرضى، صلاحيات الموظفين وتنبيهات فورية بالحجوزات الجديدة."
        },
        "category": "healthcare",
        "image": "/images/projects/basaer/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/basaer/cover.webp",
            "caption": {
              "en": "Website on desktop and mobile",
              "ar": "الموقع على الكمبيوتر والموبايل"
            }
          },
          {
            "src": "/images/projects/basaer/booking.webp",
            "caption": {
              "en": "Step-by-step booking wizard with live summary",
              "ar": "معالج الحجز خطوة بخطوة مع ملخص فوري"
            }
          },
          {
            "src": "/images/projects/basaer/home-en.webp",
            "caption": {
              "en": "English version (LTR)",
              "ar": "النسخة الإنجليزية"
            }
          },
          {
            "src": "/images/projects/basaer/dark.webp",
            "caption": {
              "en": "Dark theme, following the device setting",
              "ar": "المظهر الداكن حسب إعداد الجهاز"
            }
          },
          {
            "src": "/images/projects/basaer/services.webp",
            "caption": {
              "en": "Medical services catalogue",
              "ar": "صفحة الخدمات الطبية"
            }
          },
          {
            "src": "/images/projects/basaer/mobile.webp",
            "caption": {
              "en": "Booking and English homepage on mobile",
              "ar": "الحجز والنسخة الإنجليزية على الموبايل"
            }
          },
          {
            "src": "/images/projects/basaer/dashboard-appointments.webp",
            "caption": {
              "en": "Appointments: booking reference, patient, doctor, service and status, with upcoming and today tabs and phone or walk-in booking",
              "ar": "المواعيد: رقم الحجز والمريض والطبيب والخدمة والحالة، مع تبويب القادمة واليوم وإضافة موعد بالهاتف أو حضوري"
            }
          },
          {
            "src": "/images/projects/basaer/dashboard-calendar.webp",
            "caption": {
              "en": "Calendar: weekly view of appointments with a filter per doctor and colour-coded status",
              "ar": "التقويم: عرض أسبوعي للمواعيد مع فلتر لكل طبيب وحالة ملوّنة"
            }
          },
          {
            "src": "/images/projects/basaer/dashboard-doctors.webp",
            "caption": {
              "en": "Doctors: fee, number of services, weekly schedule and publish status for each doctor",
              "ar": "الأطباء: سعر الكشف وعدد الخدمات وجدول العمل الأسبوعي وحالة النشر لكل طبيب"
            }
          },
          {
            "src": "/images/projects/basaer/dashboard-patients.webp",
            "caption": {
              "en": "Patients: search by name or mobile, with appointment count and registration date",
              "ar": "المرضى: بحث بالاسم أو الموبايل، مع عدد المواعيد وتاريخ التسجيل"
            }
          },
          {
            "src": "/images/projects/basaer/dashboard-roles.webp",
            "caption": {
              "en": "Roles: roles such as doctor, reception and accountant, and a form to create a role with permissions per section",
              "ar": "الأدوار: أدوار مثل الطبيب والاستقبال والمحاسب، ونموذج لإنشاء دور بصلاحيات لكل قسم"
            }
          }
        ],
        "stack": "Next.js, React, TypeScript, Tailwind CSS, Prisma, Zod, Cloudflare Workers, Cloudflare D1, Cloudflare R2, Vitest, Playwright",
        "liveUrl": "https://basaercenter.com",
        "githubUrl": "",
        "featured": true,
        "projectStatus": "completed",
        "year": "2026",
        "role": {
          "en": "Full-Stack Developer (design, development & deployment)",
          "ar": "مطوّر ويب متكامل (تصميم وتطوير ونشر)"
        },
        "client": {
          "en": "Basaer Medical Center — eye clinic, 6th of October",
          "ar": "مركز بصائر لطب وجراحة العيون — 6 أكتوبر"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "Basaer Medical Center is a bilingual website for an eye medicine and surgery center in 6th of October City, Egypt. Patients browse doctors, services and offers, then book an appointment online in a few taps. The clinic manages everything from a private dashboard.",
          "ar": "موقع مركز بصائر لطب وجراحة العيون في مدينة 6 أكتوبر، بالعربية والإنجليزية. يتصفح المريض الأطباء والخدمات والعروض ثم يحجز موعده من الموقع في خطوات قليلة، وتدير إدارة المركز كل شيء من لوحة تحكم خاصة."
        },
        "challenge": {
          "en": "The clinic took bookings by phone and WhatsApp, with no single view of doctors' schedules, so double bookings and missed follow-ups were hard to avoid. It needed online booking that respects each doctor's hours and capacity, without payments, and a team-friendly dashboard for reception, doctors and management.",
          "ar": "كان المركز يستقبل الحجوزات بالهاتف والواتساب دون رؤية موحدة لجداول الأطباء، فكان تفادي تكرار الحجز ومتابعة المرضى صعبًا. المطلوب حجز إلكتروني يحترم مواعيد كل طبيب وسعة اليوم، بلا مدفوعات، ولوحة تحكم تناسب الاستقبال والأطباء والإدارة."
        },
        "solution": {
          "en": "I built the site with Next.js and Prisma on Cloudflare Workers, using D1 for data and R2 for uploads. A booking engine computes free slots from each doctor's schedule, day blocks, branch hours and daily capacity, and a unique slot key prevents two patients taking the same time. Confirmation goes through a pre-filled WhatsApp message, and patients can later view, cancel or reschedule using a one-time code. A role-based Arabic dashboard gives each staff member only the screens they need.",
          "ar": "بنيت الموقع بـ Next.js وPrisma فوق Cloudflare Workers، مع D1 لقاعدة البيانات وR2 للملفات المرفوعة. يحسب محرك الحجز المواعيد المتاحة من جدول كل طبيب وإجازاته وساعات الفرع وسعة اليوم، ويمنع مفتاح فريد لكل موعد حجز الوقت نفسه لمريضين. يتم التأكيد برسالة واتساب جاهزة، ويستطيع المريض لاحقًا عرض حجزه أو إلغاءه أو تغيير موعده برمز تحقق لمرة واحدة. أما لوحة التحكم العربية فتوزع الصلاحيات حسب الدور فلا يرى كل موظف إلا ما يحتاجه."
        },
        "features": {
          "en": "Arabic (default, right-to-left) and English versions of every public page, with light and dark themes\nOnline booking wizard: choose a service and doctor, pick a free date and time, enter patient details\nBooking rules set by the clinic: booking window, same-day booking, slot length, daily capacity, cancel and reschedule cutoff\nWaitlist for fully booked days\nManage a booking without an account: one-time code by WhatsApp or SMS, then view, cancel or reschedule\nDoctor profiles, service pages, branch details, FAQ and patient reviews\nInsurance companies page and insurance review requests\nOffers and discount coupons\nWhatsApp confirmation button with a pre-filled booking message; no online payment\nSearch-engine setup: page titles and descriptions, language alternates, sitemap and structured data\nFast on the Cloudflare edge: public pages cached for minutes, photos pre-built in WebP sizes",
          "ar": "كل صفحات الموقع بالعربية (الافتراضية) والإنجليزية، مع وضع فاتح وداكن\nحجز إلكتروني على خطوات: اختيار الخدمة والطبيب ثم يوم وموعد متاح وبيانات المريض\nقواعد حجز يضبطها المركز: مدة الحجز المسبق، الحجز في اليوم نفسه، مدة الموعد، سعة اليوم، وآخر وقت للإلغاء أو التعديل\nقائمة انتظار للأيام المكتملة\nإدارة الحجز دون حساب: رمز لمرة واحدة عبر واتساب أو رسالة نصية ثم عرض الحجز أو إلغاؤه أو تغيير موعده\nصفحات للأطباء والخدمات والفرع والأسئلة الشائعة وآراء المرضى\nصفحة شركات التأمين وطلبات مراجعة التغطية التأمينية\nعروض وكوبونات خصم\nزر تأكيد عبر واتساب برسالة جاهزة بتفاصيل الحجز، دون دفع إلكتروني\nتهيئة لمحركات البحث: عناوين ووصف لكل صفحة، وروابط اللغتين، وخريطة موقع، وبيانات منظمة\nسرعة عالية على شبكة Cloudflare: تخزين مؤقت للصفحات العامة لدقائق، وصور مجهزة بأحجام WebP"
        },
        "dashboard": {
          "en": "The dashboard is Arabic-only and starts with today's schedule and one-tap status buttons (confirmed, arrived, in consultation, completed, no-show). New online bookings trigger a chime, a badge and optional browser notifications. Sections cover the appointment list and calendar, manual booking for walk-in and phone patients, waitlist, doctors with weekly schedules and day blocks, services, branches, patient records, insurance, reviews, offers, messages, site content, banners, FAQ and settings, plus reports and an audit log of staff actions. Seven default roles (owner, developer, manager, reception, accountant, doctor, customer service) are built from 29 granular permissions, so a doctor sees only their own patients and blocks only their own days. Staff sign in with hashed passwords and server-side sessions, and role edits are capped at the editor's own permissions.",
          "ar": "لوحة التحكم بالعربية فقط، وتبدأ بجدول اليوم وأزرار تغيير الحالة بلمسة واحدة (مؤكد، وصل، في الكشف، مكتمل، لم يحضر). وعند وصول حجز جديد من الموقع يصدر تنبيه صوتي وشارة، مع إشعارات المتصفح اختياريًا. تشمل الأقسام قائمة المواعيد والتقويم، والحجز اليدوي لمرضى الهاتف والحضور المباشر، وقائمة الانتظار، والأطباء بجداولهم الأسبوعية وإجازاتهم، والخدمات والفروع، وسجلات المرضى، والتأمين، وآراء المرضى، والعروض، والرسائل، ومحتوى الموقع والبانرات والأسئلة الشائعة والإعدادات، إضافة إلى التقارير وسجل مراجعة لأعمال الموظفين. وتُبنى الأدوار الافتراضية السبعة (المالك، المطور، المدير، الاستقبال، المحاسب، الطبيب، خدمة العملاء) من 29 صلاحية دقيقة، فيرى الطبيب مرضاه فقط ويحجب أيامه فقط. يسجل الموظفون الدخول بكلمات مرور مشفرة وجلسات على الخادم، ولا يستطيع أحد تعديل الأدوار أو الحسابات فوق صلاحياته."
        },
        "responsibilities": {
          "en": "Product design and bilingual Arabic/English interface\nBooking engine with double-booking protection and waitlist\nRole-based staff dashboard, reports and audit log\nSecurity hardening: server-side permission checks, rate limits, session rotation, CSP\nCloudflare Workers, D1 and R2 setup, deployment and SEO",
          "ar": "تصميم الواجهة بالعربية والإنجليزية\nمحرك الحجز مع منع التكرار وقائمة الانتظار\nلوحة تحكم بصلاحيات حسب الدور مع تقارير وسجل مراجعة\nتعزيز الأمان: فحص الصلاحيات على الخادم، وتحديد المحاولات، وتجديد الجلسات، وسياسة CSP\nإعداد Cloudflare Workers وD1 وR2 والنشر وتحسين محركات البحث"
        },
        "results": {
          "en": "The center runs its online booking and daily schedule from one place, live at basaercenter.com. No usage figures are claimed here.",
          "ar": "يدير المركز حجوزاته الإلكترونية وجدول يومه من مكان واحد، والموقع يعمل على basaercenter.com. لا أذكر هنا أرقام استخدام لعدم توفر قياس مؤكد."
        }
      },
      {
        "id": "prj-lifeclinic",
        "order": 16,
        "status": "published",
        "updatedAt": "2026-12-09T16:25:34.088Z",
        "slug": "life-clinic-physiotherapy",
        "title": {
          "en": "Life Clinic — Physiotherapy Booking & Clinic Management",
          "ar": "عيادات الحياة للعلاج الطبيعي — منصة حجز وإدارة"
        },
        "summary": {
          "en": "Bilingual website and Arabic clinic dashboard for a physiotherapy clinic with two centers, kids and adults: online booking per center, doctor schedules, patient records, a cashier for payments at the clinic and stock tracking.",
          "ar": "موقع ثنائي اللغة ولوحة إدارة عربية لعيادة علاج طبيعي بمركزين للأطفال والكبار: حجز أونلاين لكل مركز، جداول الأطباء، ملفات المرضى، خزنة لتسجيل المدفوعات داخل العيادة ومتابعة المخزون."
        },
        "category": "healthcare",
        "image": "/images/projects/lifeclinic/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/lifeclinic/cover.webp",
            "caption": {
              "en": "Arabic homepage: choose the kids or the adults center",
              "ar": "الصفحة الرئيسية بالعربية: اختيار مركز الأطفال أو الكبار"
            }
          },
          {
            "src": "/images/projects/lifeclinic/kids.webp",
            "caption": {
              "en": "Kids center page with real photos from the clinic's asset kit",
              "ar": "صفحة مركز الأطفال بصور حقيقية من ملفات العيادة"
            }
          },
          {
            "src": "/images/projects/lifeclinic/adults.webp",
            "caption": {
              "en": "Adults rehabilitation center page with illustrations",
              "ar": "صفحة مركز تأهيل الكبار برسومات توضيحية"
            }
          },
          {
            "src": "/images/projects/lifeclinic/booking.webp",
            "caption": {
              "en": "Booking wizard: center, service, doctor, then a free time",
              "ar": "معالج الحجز: المركز والخدمة والطبيب ثم موعد متاح"
            }
          },
          {
            "src": "/images/projects/lifeclinic/home-en.webp",
            "caption": {
              "en": "English version (LTR)",
              "ar": "النسخة الإنجليزية"
            }
          },
          {
            "src": "/images/projects/lifeclinic/dark.webp",
            "caption": {
              "en": "Dark theme, following the device setting",
              "ar": "المظهر الداكن حسب إعداد الجهاز"
            }
          },
          {
            "src": "/images/projects/lifeclinic/mobile.webp",
            "caption": {
              "en": "Homepage, kids center and booking on mobile",
              "ar": "الرئيسية ومركز الأطفال والحجز على الموبايل"
            }
          },
          {
            "src": "/images/projects/lifeclinic/dashboard-overview.webp",
            "caption": {
              "en": "Dashboard overview: today's schedule and quick status buttons (local demo data)",
              "ar": "نظرة عامة على لوحة التحكم: جدول اليوم وأزرار الحالة السريعة (بيانات تجريبية محلية)"
            }
          },
          {
            "src": "/images/projects/lifeclinic/dashboard-appointments.webp",
            "caption": {
              "en": "Appointments with upcoming and today views and manual booking",
              "ar": "المواعيد مع عرض القادمة واليوم والحجز اليدوي"
            }
          },
          {
            "src": "/images/projects/lifeclinic/dashboard-finance.webp",
            "caption": {
              "en": "Cashier: payments by method, daily and monthly totals, outstanding balances",
              "ar": "الخزنة: المدفوعات حسب طريقة الدفع، وإجمالي اليوم والشهر، والمبالغ المتبقية"
            }
          },
          {
            "src": "/images/projects/lifeclinic/dashboard-inventory.webp",
            "caption": {
              "en": "Inventory per center with low-stock alerts",
              "ar": "المخزون لكل مركز مع تنبيه عند نقص الكمية"
            }
          },
          {
            "src": "/images/projects/lifeclinic/dashboard-doctors.webp",
            "caption": {
              "en": "Doctors with weekly schedules and publish status",
              "ar": "الأطباء بجداولهم الأسبوعية وحالة النشر"
            }
          },
          {
            "src": "/images/projects/lifeclinic/dashboard-roles.webp",
            "caption": {
              "en": "Roles built from granular permissions per section",
              "ar": "أدوار مبنية من صلاحيات دقيقة لكل قسم"
            }
          }
        ],
        "stack": "Next.js, React, TypeScript, Tailwind CSS, Prisma, Zod, Cloudflare Workers, Cloudflare D1, Cloudflare R2, Vitest, Playwright",
        "liveUrl": "https://lifeclinic.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": true,
        "projectStatus": "in-progress",
        "year": "2026",
        "role": {
          "en": "Full-Stack Developer (design, development & deployment)",
          "ar": "مطوّر ويب متكامل (تصميم وتطوير ونشر)"
        },
        "client": {
          "en": "Life Clinic — physiotherapy for kids and adults",
          "ar": "عيادات الحياة للعلاج الطبيعي — أطفال وكبار"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "Life Clinic is a physiotherapy clinic with two centers: one for kids and one for adult rehabilitation. The bilingual website presents each center with its own services and lets patients book online, and the clinic runs bookings, payments and stock from one Arabic dashboard.",
          "ar": "عيادات الحياة عيادة علاج طبيعي بمركزين: مركز للأطفال ومركز لتأهيل الكبار. يعرض الموقع ثنائي اللغة كل مركز بخدماته ويتيح الحجز أونلاين، وتدير العيادة الحجوزات والمدفوعات والمخزون من لوحة تحكم عربية واحدة."
        },
        "challenge": {
          "en": "Two centers with different audiences had to share one system without mixing their schedules, payments or stock. Parents of kids and adult patients need a different tone and look, and the clinic records payments in person, so it needed a cashier view instead of an online payment gateway.",
          "ar": "مركزان بجمهور مختلف كان لازم يشتغلوا على نظام واحد من غير ما تختلط المواعيد أو المدفوعات أو المخزون. أهالي الأطفال ومرضى الكبار محتاجين أسلوب وشكل مختلف، والعيادة بتحصّل المدفوعات داخلها، فكان المطلوب خزنة داخلية بدل بوابة دفع أونلاين."
        },
        "solution": {
          "en": "I built it on Next.js and Prisma over Cloudflare Workers, with D1 for data and R2 for uploads. Each center is a branch with its own doctors, hours, services, payments and stock. The booking engine computes free slots from each doctor's schedule, day blocks and daily capacity, and a unique slot key prevents double booking. The kids pages use real photos and the adults pages use illustrations, all from the clinic's approved asset kit. Nothing is invented: doctors, prices and hours stay hidden until the clinic adds them.",
          "ar": "بنيته بـ Next.js وPrisma فوق Cloudflare Workers، مع D1 لقاعدة البيانات وR2 للملفات. كل مركز فرع مستقل بأطبائه ومواعيده وخدماته ومدفوعاته ومخزونه. يحسب محرك الحجز المواعيد المتاحة من جدول كل طبيب وإجازاته وسعة اليوم، ويمنع مفتاح فريد لكل موعد الحجز المكرر. صفحات الأطفال بصور حقيقية وصفحات الكبار برسومات توضيحية، والكل من ملفات الهوية المعتمدة للعيادة. ولا توجد بيانات مختلقة: الأطباء والأسعار والمواعيد مخفية لحين إضافتها من العيادة."
        },
        "features": {
          "en": "Arabic (default, right-to-left) and English versions of every public page, with light and dark themes\nSeparate kids and adults center pages, each with its own services and look\nOnline booking wizard per center: service, doctor, free date and time, patient details\nBooking rules set by the clinic: slot length, daily capacity, booking window, cancel and reschedule cutoff, manual or automatic confirmation\nWaitlist for fully booked days\nManage a booking without an account through a private link\nWhatsApp confirmation with a pre-filled booking message\nSearch-engine setup: titles, descriptions, language alternates, sitemap and structured data",
          "ar": "كل صفحات الموقع بالعربية (الافتراضية) والإنجليزية، مع وضع فاتح وداكن\nصفحات منفصلة لمركز الأطفال ومركز الكبار، لكل منهما خدماته وشكله\nحجز أونلاين لكل مركز: الخدمة والطبيب واليوم والموعد المتاح وبيانات المريض\nقواعد حجز تضبطها العيادة: مدة الجلسة، سعة اليوم، مدة الحجز المسبق، آخر وقت للإلغاء أو التعديل، وتأكيد يدوي أو تلقائي\nقائمة انتظار للأيام المكتملة\nإدارة الحجز دون حساب عبر رابط خاص\nتأكيد عبر واتساب برسالة جاهزة بتفاصيل الحجز\nتهيئة لمحركات البحث: عناوين ووصف وروابط اللغتين وخريطة موقع وبيانات منظمة"
        },
        "dashboard": {
          "en": "The dashboard is Arabic-only and starts with today's schedule and one-tap status buttons. It covers appointments and calendar, manual booking, waitlist, doctors with weekly schedules and day blocks, services, centers, patient records, reviews, offers, site content and settings, reports and an audit log. The cashier records payments made at the clinic by cash, card, wallet, transfer or insurance, links them to a booking reference, and shows daily and monthly totals and outstanding balances. Inventory tracks items per center with low-stock alerts. Staff roles are built from granular permissions, and every action is checked on the server.",
          "ar": "لوحة التحكم بالعربية فقط، وتبدأ بجدول اليوم وأزرار تغيير الحالة بلمسة واحدة. تشمل المواعيد والتقويم، والحجز اليدوي، وقائمة الانتظار، والأطباء بجداولهم وإجازاتهم، والخدمات والمراكز، وملفات المرضى، والآراء، والعروض، ومحتوى الموقع والإعدادات، والتقارير وسجل المراجعة. تسجّل الخزنة المدفوعات داخل العيادة نقدًا أو بالكارت أو المحفظة أو التحويل أو التأمين، وتربطها برقم الحجز، وتعرض إجمالي اليوم والشهر والمبالغ المتبقية. ويتابع المخزون الأصناف لكل مركز مع تنبيه عند نقص الكمية. تُبنى أدوار الموظفين من صلاحيات دقيقة، ويُفحص كل إجراء على الخادم."
        },
        "responsibilities": {
          "en": "Two-center information architecture and bilingual Arabic/English interface\nBooking engine with double-booking protection and waitlist\nCashier and inventory modules scoped per center\nRole-based dashboard, reports and audit log\nCloudflare Workers, D1 and R2 setup and deployment",
          "ar": "هيكلة الموقع لمركزين وواجهة بالعربية والإنجليزية\nمحرك الحجز مع منع التكرار وقائمة الانتظار\nموديول الخزنة والمخزون لكل مركز\nلوحة تحكم بصلاحيات حسب الدور مع تقارير وسجل مراجعة\nإعداد Cloudflare Workers وD1 وR2 والنشر"
        },
        "results": {
          "en": "The site is live on a Cloudflare preview address while the clinic adds its doctors, prices and hours. Dashboard screenshots use local demo data. No usage figures are claimed here.",
          "ar": "الموقع شغال على رابط معاينة على Cloudflare لحين إضافة العيادة لأطبائها وأسعارها ومواعيدها. صور لوحة التحكم ببيانات تجريبية محلية. لا أذكر هنا أرقام استخدام لعدم توفر قياس مؤكد."
        }
      },
      {
        "id": "prj-hema",
        "order": 4,
        "status": "published",
        "updatedAt": "2026-10-03T01:34:07.959Z",
        "slug": "hema-phone",
        "title": {
          "en": "Hema Phone — Bilingual E-Commerce Store",
          "ar": "هيما فون — متجر إلكتروني ثنائي اللغة"
        },
        "summary": {
          "en": "Live Arabic/English store for a phones & accessories shop: catalog, cart, WhatsApp ordering, maintenance requests and a full admin panel with products, orders, team roles and an analytics dashboard.",
          "ar": "متجر عربي/إنجليزي شغّال لمحل هواتف وإكسسوارات: كتالوج وسلة وطلب عبر واتساب وطلبات صيانة، ولوحة تحكم كاملة للمنتجات والطلبات وصلاحيات الفريق ولوحة تقارير وإحصائيات."
        },
        "category": "e-commerce",
        "image": "/images/projects/hema-phone/cover-live.webp",
        "gallery": [
          {
            "src": "/images/projects/hema-phone/cover-live.webp",
            "caption": {
              "en": "Storefront on desktop and mobile",
              "ar": "المتجر على الكمبيوتر والموبايل"
            }
          },
          {
            "src": "/images/projects/hema-phone/products-live.webp",
            "caption": {
              "en": "Product cards with discounts and stock status",
              "ar": "بطاقات المنتجات مع الخصومات وحالة المخزون"
            }
          },
          {
            "src": "/images/projects/hema-phone/order-live.webp",
            "caption": {
              "en": "Cart and checkout",
              "ar": "السلة وخطوات إتمام الطلب"
            }
          },
          {
            "src": "/images/projects/hema-phone/mobile-live.webp",
            "caption": {
              "en": "Mobile storefront and product grid",
              "ar": "المتجر وشبكة المنتجات على الموبايل"
            }
          },
          {
            "src": "/images/projects/hema-phone/admin-team-live.webp",
            "caption": {
              "en": "Admin: team accounts and role-based permissions",
              "ar": "لوحة التحكم: حسابات الفريق والصلاحيات"
            }
          },
          {
            "src": "/images/projects/hema-phone/dashboard-overview-live.webp",
            "caption": {
              "en": "Dashboard overview (demo data)",
              "ar": "نظرة عامة على لوحة التحكم (بيانات تجريبية)"
            }
          },
          {
            "src": "/images/projects/hema-phone/dashboard-orders-live.webp",
            "caption": {
              "en": "Orders board by status (demo data)",
              "ar": "لوحة الطلبات حسب الحالة (بيانات تجريبية)"
            }
          }
        ],
        "stack": "Next.js, React, TypeScript, Tailwind CSS, Drizzle ORM, Zod, Recharts, Cloudflare Workers, Cloudflare D1, Cloudflare R2",
        "liveUrl": "https://hemaphone.net",
        "githubUrl": "",
        "featured": true,
        "projectStatus": "completed",
        "year": "2026",
        "role": {
          "en": "Full-Stack Developer",
          "ar": "مطوّر ويب متكامل"
        },
        "client": {
          "en": "Hema Phone — mobile phones & accessories retailer",
          "ar": "هيما فون — متجر هواتف وإكسسوارات"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "Hema Phone is a bilingual online store for a mobile accessories shop in 6th of October City, Egypt, with a full dashboard for the shop's team. Customers browse by category and brand, order for pickup or delivery, and request repairs. The owner runs products, orders, content and reports from one place.",
          "ar": "هيما فون متجر إلكتروني بالعربية والإنجليزية لمحل إكسسوارات موبايل في مدينة 6 أكتوبر، معه لوحة تحكم كاملة لفريق المحل. يتصفح العميل الأقسام والماركات ويطلب للاستلام من الفرع أو للتوصيل ويرسل طلب صيانة، ويدير صاحب المحل المنتجات والطلبات والمحتوى والتقارير من مكان واحد."
        },
        "challenge": {
          "en": "The shop needed to sell online without a heavy platform, let non-technical staff update everything themselves, and control who on the team can see what, while staying fast on mid-range phones and cheap to host.",
          "ar": "احتاج المحل إلى البيع عبر الإنترنت دون منصة ثقيلة، وأن يحدّث فريق غير تقني كل المحتوى بنفسه، وأن يتحكم فيمن يرى ماذا من الفريق، مع سرعة جيدة على الهواتف المتوسطة وتكلفة استضافة منخفضة."
        },
        "solution": {
          "en": "I built the store on vinext (Next.js App Router on Vite) with React 19, running on Cloudflare Workers with D1 for data and R2 for photos. Pages are rendered on the server, product photos are compressed to WebP in the browser and stored in three sizes, and every API route validates input with Zod. The dashboard lets the team manage the catalogue, orders, storefront and shipping fees without touching code.",
          "ar": "بنيت المتجر على vinext (Next.js App Router فوق Vite) مع React 19، ويعمل على Cloudflare Workers مع D1 للبيانات وR2 للصور. تُعرض الصفحات من الخادم، وتُضغط صور المنتجات إلى WebP في المتصفح قبل الرفع وتُحفظ بثلاثة أحجام، وتتحقق كل واجهة برمجية من المدخلات باستخدام Zod. وتتيح لوحة التحكم للفريق إدارة الكتالوج والطلبات وواجهة المتجر ورسوم الشحن دون كتابة كود."
        },
        "features": {
          "en": "Arabic and English with right-to-left and left-to-right layouts, light and dark themes\nServer-rendered home page: banner slider, categories, brands, offers and products\nCategory and product pages with search, filters and sorting; product grid loads as the visitor scrolls\nProduct pages with photo gallery and zoom, colour options, stock and warranty details\nCart, wishlist and checkout with branch pickup or delivery priced per governorate\nRepair pickup requests handled separately from orders\nExchange and return policy, about page and branches with opening details\nSearch-engine setup: per-page titles, canonical links, share previews, structured data, sitemap\nPhotos compressed in the browser and served at 240, 480 and 960 px from Cloudflare's edge cache\nAnonymous visit statistics: no IP address, name or phone number stored\nDaily database backup and hourly photo backup through a separate Worker",
          "ar": "عربي وإنجليزي بتخطيط من اليمين لليسار والعكس، ووضع فاتح وداكن\nصفحة رئيسية تُعرض من الخادم: شرائح البانر والأقسام والماركات والعروض والمنتجات\nصفحة لكل قسم ومنتج مع بحث وفلاتر وترتيب، وتُحمَّل المنتجات تباعًا أثناء التمرير\nصفحات منتجات بمعرض صور وتكبير وألوان متاحة والمخزون وتفاصيل الضمان\nسلة ومفضلة وإتمام الطلب بالاستلام من الفرع أو التوصيل بسعر حسب المحافظة\nطلبات استلام أجهزة للصيانة منفصلة عن الطلبات\nصفحة سياسة الاستبدال والاسترجاع وصفحة من نحن والفروع\nتهيئة لمحركات البحث: عنوان ووصف لكل صفحة وروابط أساسية ومعاينة مشاركة وبيانات منظمة وخريطة موقع\nصور تُضغط في المتصفح وتُقدَّم بعرض 240 و480 و960 بكسل من ذاكرة Cloudflare المؤقتة\nإحصاءات زيارات مجهولة الهوية دون حفظ عنوان IP أو اسم أو رقم هاتف\nنسخ احتياطي يومي لقاعدة البيانات وكل ساعة للصور عبر Worker منفصل"
        },
        "dashboard": {
          "en": "The dashboard opens on an overview, with sections for reports, orders, repair requests, products, categories, brands, colours, warranty options, storefront, offer banner, delivery, shipping fees per governorate, and footer and branches. Orders can be moved between statuses and exported to Excel or PDF, and new orders or repair requests raise a live alert with optional sound. Reports show visitors, sales, conversion, traffic sources, top products and searches that returned nothing, with tips drawn from the shop's own numbers. A team page manages accounts with four roles (owner, deputy, developer, employee) and five permissions (orders, catalog, appearance, users, reports), with password reset links and an activity log of every change. Sessions are server-side in an HttpOnly cookie, passwords use PBKDF2, sign-in attempts are rate limited, and each route checks permission and request origin.",
          "ar": "تفتح لوحة التحكم على نظرة عامة، وفيها أقسام للتقارير والطلبات وطلبات الصيانة والمنتجات والفئات والماركات والألوان وخيارات الضمان وواجهة المتجر وبانر العرض والتوصيل ورسوم الشحن لكل محافظة والفوتر والفروع. يمكن نقل الطلبات بين الحالات وتصديرها إلى Excel أو PDF، وينبه النظام فورًا بصوت اختياري عند وصول طلب أو طلب صيانة جديد. وتعرض التقارير الزوار والمبيعات ونسبة التحويل ومصادر الزيارات وأكثر المنتجات مبيعًا وعمليات البحث التي لم تعطِ نتيجة، مع نصائح مبنية على أرقام المحل نفسه. وتدير صفحة الفريق الحسابات بأربعة أدوار (المالك، النائب، المطور، الموظف) وخمس صلاحيات (الطلبات، الكتالوج، المظهر، المستخدمون، التقارير) مع روابط إعادة تعيين كلمة المرور وسجل نشاط لكل تغيير. الجلسات على الخادم داخل كوكي HttpOnly، وكلمات المرور بخوارزمية PBKDF2، ومحاولات الدخول محدودة، وتفحص كل واجهة الصلاحية ومصدر الطلب."
        },
        "responsibilities": {
          "en": "Storefront design and development in Arabic and English\nDashboard for catalogue, orders, repairs, content and shipping\nRoles, permissions, activity log and security hardening\nReports and image pipeline for speed\nCloudflare deployment, domain, backups and SEO",
          "ar": "تصميم وتطوير واجهة المتجر بالعربية والإنجليزية\nلوحة تحكم للكتالوج والطلبات والصيانة والمحتوى والشحن\nالأدوار والصلاحيات وسجل النشاط وتعزيز الأمان\nالتقارير ومسار معالجة الصور للسرعة\nالنشر على Cloudflare والدومين والنسخ الاحتياطي وتحسين محركات البحث"
        },
        "results": {
          "en": "The shop runs its online sales and team workflow from one system, live at hemaphone.net. No sales figures are claimed here.",
          "ar": "يدير المحل مبيعاته الإلكترونية وعمل فريقه من نظام واحد، والمتجر يعمل على hemaphone.net. لا أذكر أرقام مبيعات لعدم توفر قياس مؤكد."
        }
      },
      {
        "id": "prj-portfolio",
        "order": 5,
        "status": "published",
        "updatedAt": "2026-10-09T20:21:25.217Z",
        "slug": "portfolio-cms",
        "title": {
          "en": "Personal Portfolio — Bilingual Site with Built-in CMS",
          "ar": "البورتفوليو الشخصي — موقع ثنائي اللغة بلوحة تحكم"
        },
        "summary": {
          "en": "This website: an English/Arabic portfolio with project case studies, a contact inquiry form and a full admin dashboard that edits every section, running on Cloudflare Workers.",
          "ar": "هذا الموقع: بورتفوليو بالعربية والإنجليزية فيه دراسات حالة للمشاريع ونموذج طلب مشروع ولوحة تحكم كاملة لتعديل كل الأقسام، ويعمل على Cloudflare Workers."
        },
        "category": "web-apps",
        "image": "/images/projects/portfolio/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/portfolio/cover.webp",
            "caption": {
              "en": "Homepage on desktop and mobile",
              "ar": "الصفحة الرئيسية على الكمبيوتر والموبايل"
            }
          },
          {
            "src": "/images/projects/portfolio/arabic.webp",
            "caption": {
              "en": "Arabic version with a true right-to-left layout",
              "ar": "النسخة العربية بتخطيط حقيقي من اليمين لليسار"
            }
          },
          {
            "src": "/images/projects/portfolio/projects.webp",
            "caption": {
              "en": "Projects page with category filters",
              "ar": "صفحة المشاريع مع التصفية حسب التصنيف"
            }
          },
          {
            "src": "/images/projects/portfolio/case-study.webp",
            "caption": {
              "en": "Project case study page",
              "ar": "صفحة دراسة حالة لمشروع"
            }
          },
          {
            "src": "/images/projects/portfolio/contact.webp",
            "caption": {
              "en": "Project inquiry form with validation",
              "ar": "نموذج طلب المشروع مع التحقق من البيانات"
            }
          },
          {
            "src": "/images/projects/portfolio/mobile.webp",
            "caption": {
              "en": "Mobile views in English and Arabic",
              "ar": "شاشات الموبايل بالإنجليزية والعربية"
            }
          },
          {
            "src": "/images/projects/portfolio/dashboard-overview.webp",
            "caption": {
              "en": "Overview: counts of projects, services, messages and visitors, a page-view chart and quick actions",
              "ar": "نظرة عامة: عدد المشاريع والخدمات والرسائل والزوار، ورسم لمشاهدات الصفحات، وإجراءات سريعة"
            }
          },
          {
            "src": "/images/projects/portfolio/dashboard-projects.webp",
            "caption": {
              "en": "Projects: search and filter, publish status, reorder, edit, hide or delete each project",
              "ar": "المشاريع: بحث وفلترة وحالة النشر، وترتيب وتعديل وإخفاء أو حذف كل مشروع"
            }
          },
          {
            "src": "/images/projects/portfolio/dashboard-hero.webp",
            "caption": {
              "en": "Home hero editor: Arabic and English fields with character limits, call-to-action buttons and a preview",
              "ar": "محرر واجهة الرئيسية: حقول عربية وإنجليزية بحد للحروف، وأزرار الدعوة لإجراء، ومعاينة"
            }
          },
          {
            "src": "/images/projects/portfolio/dashboard-seo.webp",
            "caption": {
              "en": "SEO: Arabic and English title, description and keywords, X handle and a 1200x630 share image",
              "ar": "تحسين محركات البحث: العنوان والوصف والكلمات المفتاحية بالعربي والإنجليزي، وحساب X، وصورة مشاركة 1200x630"
            }
          },
          {
            "src": "/images/projects/portfolio/dashboard-media.webp",
            "caption": {
              "en": "Media library: drag-and-drop upload to Cloudflare R2, with copy link and delete for each file",
              "ar": "مكتبة الوسائط: رفع بالسحب والإفلات على Cloudflare R2، مع نسخ الرابط والحذف لكل ملف"
            }
          }
        ],
        "stack": "Next.js, React, TypeScript, Tailwind CSS, Cloudflare Workers, Cloudflare D1, Cloudflare R2",
        "liveUrl": "https://mohamedselim.dev",
        "githubUrl": "https://github.com/mohamedselimdev/ms-portfolio",
        "featured": true,
        "projectStatus": "completed",
        "year": "2026",
        "role": {
          "en": "Full-Stack Developer (design, development & deployment)",
          "ar": "مطوّر ويب متكامل (تصميم وتطوير ونشر)"
        },
        "client": {
          "en": "Personal project",
          "ar": "مشروع شخصي"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "A bilingual (English and Arabic, with true right-to-left layout) freelance portfolio that doubles as its own content management system. Every word, image, project and colour on the public site is edited from a private admin dashboard, with no code changes and no redeploys. It runs on Cloudflare Workers with D1 for content and R2 for uploads.",
          "ar": "موقع أعمال شخصي ثنائي اللغة (الإنجليزية والعربية بتخطيط يمين-يسار حقيقي) يعمل في الوقت نفسه كنظام إدارة محتوى خاص به. كل نص وصورة ومشروع ولون في الموقع العام يُعدَّل من لوحة تحكم خاصة، دون تعديل في الكود ودون إعادة نشر. يعمل على Cloudflare Workers مع قاعدة D1 للمحتوى وR2 للملفات المرفوعة."
        },
        "challenge": {
          "en": "A freelancer's portfolio goes stale because every change needs a developer. It also has to read naturally in two languages, rank in search, and stay fast, without leaning on a heavy CMS or third-party trackers.",
          "ar": "موقع الأعمال الشخصي يتقادم لأن كل تعديل فيه يحتاج إلى مطوّر. كما يجب أن يُقرأ بطبيعية بلغتين، وأن يظهر في نتائج البحث، وأن يبقى سريعًا، دون الاعتماد على نظام إدارة محتوى ثقيل أو أدوات تتبّع خارجية."
        },
        "solution": {
          "en": "I built the public site and the CMS as one Next.js application. Content lives as structured documents in D1, seeded on first run and editable section by section from the dashboard, while uploads go to R2 after file-type checks. Language is part of the URL, search metadata is generated per page, and analytics are simple aggregate counters stored in the same database.",
          "ar": "بنيت الموقع العام ونظام الإدارة كتطبيق Next.js واحد. يُحفظ المحتوى كمستندات منظَّمة في D1، تُزرع بياناتها عند أول تشغيل ويمكن تعديلها قسمًا قسمًا من اللوحة، وتذهب الملفات المرفوعة إلى R2 بعد فحص نوعها. اللغة جزء من الرابط، وبيانات محركات البحث تُولَّد لكل صفحة، والإحصاءات عدّادات مجمَّعة بسيطة محفوظة في قاعدة البيانات نفسها."
        },
        "features": {
          "en": "English and Arabic versions from shared translation files, with real RTL layout and the chosen language remembered\nFilterable projects gallery with a full case-study page for each project\nServices, packages, process steps, benefits, testimonials, FAQs, stats, journey, certificates and skills sections\nContact form that stores every inquiry in a private inbox, with optional email notification\nSpam filtering that keeps suspicious messages in a separate tab instead of deleting them\nPer-page SEO: metadata, language alternates, auto-generated share image, JSON-LD, sitemap and robots file\nPrivacy-friendly visitor analytics using aggregate counts only, with no third-party trackers\nTheme colours, navigation, social links and contact details changeable without code\nMaintenance mode to hide the site while it is being updated\nSections with no data yet stay hidden on the public site instead of showing empty placeholders\nLocalized 404 page and a favicon built from the owner's logo",
          "ar": "نسختان عربية وإنجليزية من ملفات ترجمة مشتركة، بتخطيط يمين-يسار حقيقي مع تذكّر اللغة المختارة\nمعرض مشاريع قابل للتصفية مع صفحة دراسة حالة كاملة لكل مشروع\nأقسام للخدمات والباقات وخطوات العمل والمزايا وآراء العملاء والأسئلة الشائعة والأرقام والمسيرة والشهادات والمهارات\nنموذج تواصل يحفظ كل رسالة في صندوق وارد خاص، مع إشعار بالبريد اختياريًا\nترشيح للرسائل المزعجة يضعها في تبويب منفصل بدل حذفها\nتحسين محركات البحث لكل صفحة: بيانات وصفية وروابط اللغات البديلة وصورة مشاركة تُولَّد تلقائيًا وJSON-LD وخريطة موقع وملف robots\nإحصاءات زوّار تحترم الخصوصية بعدّادات مجمَّعة فقط ودون أدوات تتبّع خارجية\nتغيير ألوان الموقع والقائمة وروابط التواصل الاجتماعي وبيانات الاتصال دون كود\nوضع الصيانة لإخفاء الموقع أثناء التحديث\nالأقسام التي لم تُملأ بعد تبقى مخفية في الموقع العام بدل ظهورها فارغة\nصفحة 404 مترجمة وأيقونة موقع مبنية من شعار صاحب الموقع"
        },
        "dashboard": {
          "en": "The admin area lives at /en/admin and /ar/admin, behind a login. Access is a single owner account whose password is stored as a PBKDF2 hash. The session is a signed seven-day cookie, login attempts are rate limited, and every admin route is checked on the server. The overview shows content counts, unread inquiries and a 30-day chart of visitors and page views. The sidebar groups an editor for each part of the site: hero, about, page copy, projects with screenshots, categories, services, packages, process, benefits, testimonials, FAQs, stats, journey, certificates, skills and principles. Collections support publish or draft, reordering, search, filtering, preview and delete confirmation, and fields are validated before saving. A system group holds the inquiries inbox with read status and a spam tab, plus a media library for uploading images to R2. Settings, social links, navigation, SEO and theme colours finish the list.",
          "ar": "تقع منطقة الإدارة على /en/admin و/ar/admin خلف تسجيل دخول. الوصول لحساب مالك واحد تُحفظ كلمة مروره مجزّأة بخوارزمية PBKDF2، والجلسة ملف تعريف ارتباط موقَّع صالح سبعة أيام، ومحاولات الدخول محدودة المعدل، وكل مسار إداري يُتحقق منه من جهة الخادم. تعرض الصفحة الرئيسية أعداد المحتوى والرسائل غير المقروءة ومخططًا لزوّار الموقع ومشاهداته خلال 30 يومًا. يضم الشريط الجانبي محررًا لكل جزء من الموقع: الواجهة والتعريف بصاحب الموقع ونصوص الصفحات والمشاريع مع لقطاتها والتصنيفات والخدمات والباقات وخطوات العمل والمزايا وآراء العملاء والأسئلة الشائعة والأرقام والمسيرة والشهادات والمهارات والمبادئ. تدعم القوائم النشر أو المسودة وإعادة الترتيب والبحث والتصفية والمعاينة وتأكيد الحذف، وتُفحص الحقول قبل الحفظ. وتضم مجموعة النظام صندوق الرسائل بحالة القراءة وتبويب للرسائل المزعجة، ومكتبة وسائط لرفع الصور إلى R2. وتكتمل القائمة بالإعدادات وروابط التواصل والتنقل وSEO وألوان الموقع."
        },
        "responsibilities": {
          "en": "Designed and built the public site and the admin CMS as one Next.js application\nModelled content in D1 with a seed, section-level validation and publish or draft states\nBuilt the bilingual routing and true RTL layout\nImplemented owner login, signed sessions, rate limiting, same-origin checks and upload type sniffing\nAdded SEO output, spam handling and privacy-friendly analytics\nDeployed to Cloudflare Workers with D1 and R2 and set up the custom domain",
          "ar": "تصميم وبناء الموقع العام ولوحة إدارة المحتوى كتطبيق Next.js واحد\nنمذجة المحتوى في D1 مع بيانات أولية وفحص على مستوى كل قسم وحالات النشر والمسودة\nبناء التوجيه ثنائي اللغة وتخطيط يمين-يسار حقيقي\nتنفيذ دخول المالك والجلسات الموقَّعة وتحديد المعدل وفحص المصدر نفسه وفحص نوع الملفات المرفوعة\nإضافة مخرجات SEO ومعالجة الرسائل المزعجة وإحصاءات تحترم الخصوصية\nالنشر على Cloudflare Workers مع D1 وR2 وإعداد النطاق المخصص"
        },
        "results": {
          "en": "The portfolio is live on its own domain and every section can be updated from the dashboard in minutes. It serves as the working proof of my own CMS and bilingual build.",
          "ar": "الموقع منشور على نطاقه الخاص، ويمكن تحديث أي قسم منه من اللوحة خلال دقائق. وهو في الوقت نفسه نموذج عملي لنظام الإدارة والبناء ثنائي اللغة الذي أقدّمه."
        }
      },
      {
        "id": "prj-al-daftar",
        "order": 6,
        "status": "published",
        "updatedAt": "2026-10-12T07:54:15.309Z",
        "slug": "al-daftar",
        "title": {
          "en": "Al-Daftar — Multi-Branch Ledger for Small Businesses",
          "ar": "الدفتر — دفتر حسابات متعدد الفروع للأنشطة الصغيرة"
        },
        "summary": {
          "en": "Arabic-first ledger web app for small businesses: branches, employees with per-branch permissions, money in and out, transfers between branches and a full audit trail, running on Cloudflare Workers.",
          "ar": "تطبيق ويب عربي لدفتر الحسابات للأنشطة الصغيرة: فروع، وموظفون بصلاحيات لكل فرع، وحركات داخل وخارج، وتحويلات بين الفروع، وسجل نشاط كامل، ويعمل على Cloudflare Workers."
        },
        "category": "web-apps",
        "image": "/images/projects/al-daftar/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/al-daftar/cover.webp",
            "caption": {
              "en": "Balance overview and transaction log on desktop and mobile",
              "ar": "نظرة على الرصيد وسجل الحركات على الكمبيوتر والموبايل"
            }
          },
          {
            "src": "/images/projects/al-daftar/branches.webp",
            "caption": {
              "en": "Branches, each with its own balance and log",
              "ar": "الفروع، لكل فرع رصيده وسجله"
            }
          },
          {
            "src": "/images/projects/al-daftar/members.webp",
            "caption": {
              "en": "Employees and per-branch permissions",
              "ar": "الموظفون وصلاحيات كل فرع"
            }
          },
          {
            "src": "/images/projects/al-daftar/new-entry.webp",
            "caption": {
              "en": "Recording a new transaction",
              "ar": "تسجيل حركة جديدة"
            }
          },
          {
            "src": "/images/projects/al-daftar/activity.webp",
            "caption": {
              "en": "Activity log: who did what, and when",
              "ar": "سجل النشاط: مين عمل إيه وإمتى"
            }
          },
          {
            "src": "/images/projects/al-daftar/mobile.webp",
            "caption": {
              "en": "Mobile views",
              "ar": "شاشات الموبايل"
            }
          },
          {
            "src": "/images/projects/al-daftar/dashboard-ledger.webp",
            "caption": {
              "en": "Movements tab: balance, total in and out, and a filterable ledger",
              "ar": "تبويب الحركات: الرصيد وإجمالي الداخل والخارج وسجل قابل للتصفية"
            }
          },
          {
            "src": "/images/projects/al-daftar/dashboard-branches.webp",
            "caption": {
              "en": "Branches tab with a balance per branch",
              "ar": "تبويب الفروع مع رصيد كل فرع"
            }
          },
          {
            "src": "/images/projects/al-daftar/dashboard-members.webp",
            "caption": {
              "en": "Staff tab: employees and per-branch access",
              "ar": "تبويب الموظفين وصلاحية كل منهم على الفروع"
            }
          },
          {
            "src": "/images/projects/al-daftar/dashboard-activity.webp",
            "caption": {
              "en": "Activity log showing who did what",
              "ar": "سجل النشاط: من فعل ماذا"
            }
          },
          {
            "src": "/images/projects/al-daftar/dashboard-new-entry.webp",
            "caption": {
              "en": "New entry form for money in or out",
              "ar": "نموذج إضافة حركة داخل أو خارج"
            }
          }
        ],
        "stack": "React, vinext, TypeScript, Tailwind CSS, Drizzle ORM, Cloudflare Workers, Cloudflare D1",
        "liveUrl": "https://al-daftar.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": true,
        "projectStatus": "completed",
        "year": "2026",
        "role": {
          "en": "Full-Stack Developer (design, development & deployment)",
          "ar": "مطوّر ويب متكامل (تصميم وتطوير ونشر)"
        },
        "client": {
          "en": "",
          "ar": ""
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "Al-Daftar (\"The Ledger\") is an Arabic, right-to-left ledger web app for small businesses with several branches. A company records money in and out per branch, assigns staff to specific branches, and keeps a permanent history of who did what. It runs on Cloudflare Workers with a D1 (SQLite) database.",
          "ar": "«الدفتر» تطبيق ويب عربي بتخطيط يمين-يسار لحسابات الأنشطة الصغيرة ذات الفروع المتعددة. تسجّل الشركة فيه الداخل والخارج لكل فرع، وتحدد لكل موظف الفروع المسموح له بها، وتحتفظ بسجل دائم لمن فعل ماذا. يعمل على Cloudflare Workers مع قاعدة بيانات D1 (SQLite)."
        },
        "challenge": {
          "en": "Small multi-branch businesses often track cash in notebooks or shared spreadsheets, where entries get edited silently, staff see more than they should, and nobody can tell who made a mistake.",
          "ar": "كثير من الأنشطة الصغيرة متعددة الفروع تتتبع النقد في دفاتر أو جداول مشتركة، حيث تُعدَّل القيود دون أثر، ويرى الموظف أكثر مما يجب، ولا أحد يعرف من ارتكب الخطأ."
        },
        "solution": {
          "en": "Entries are append-only. A mistake is fixed with a reversing entry that links back to the original, and a transfer between branches is written as two matching entries in one atomic batch. Amounts are stored as integer piastres to avoid rounding errors. Each staff member gets read or write access per branch, enforced on the server, and every company's data is isolated from the others.",
          "ar": "القيود في الدفتر لا تُعدَّل ولا تُحذف. يُصحَّح الخطأ بقيد عكسي مرتبط بالأصلي، ويُسجَّل التحويل بين فرعين كقيدين متقابلين في عملية واحدة غير قابلة للتجزئة. تُخزَّن المبالغ كأعداد صحيحة بالقروش لتفادي أخطاء التقريب. ولكل موظف صلاحية قراءة أو كتابة على كل فرع على حدة، تُفرض من الخادم، مع عزل بيانات كل شركة عن غيرها."
        },
        "features": {
          "en": "Company workspace with any number of branches and a live balance per branch and overall\nRecord money in or out with amount, date, category and description\nReversal entries that correct a mistake while keeping the original visible, and a block on reversing twice\nTransfers between branches posted as two matching entries so totals never drift\nStaff accounts added by mobile number or email, with read-only or read-and-write access per branch\nDeactivating a staff member immediately cuts off their access\nSearch by description, employee or category, plus branch and date-range filters\nTotals for money in, money out and current balance for whatever is filtered\nActivity log for admins showing who did what and when\nDuplicate-submission protection, so a double tap never records an entry twice\nArabic interface with Egyptian pound formatting and Cairo time\nWorks on phones, with a sign-in that locks for 15 minutes after five wrong passwords",
          "ar": "مساحة عمل للشركة بعدد غير محدود من الفروع، مع رصيد مباشر لكل فرع وللجميع\nتسجيل الداخل والخارج بالمبلغ والتاريخ والتصنيف والوصف\nقيود عكسية تصحّح الخطأ مع إبقاء القيد الأصلي ظاهرًا، ومنع عكس القيد مرتين\nتحويلات بين الفروع تُسجَّل كقيدين متقابلين فلا تختل الأرصدة\nحسابات للموظفين تُضاف برقم الموبايل أو البريد، مع صلاحية قراءة فقط أو قراءة وكتابة لكل فرع\nإيقاف حساب الموظف يقطع وصوله فورًا\nبحث بالوصف أو الموظف أو التصنيف، وتصفية بالفرع وبنطاق التاريخ\nإجماليات الداخل والخارج والرصيد الحالي لما تم تصفيته\nسجل نشاط للمدير يبيّن من فعل ماذا ومتى\nحماية من تكرار الإرسال، فلا يُسجَّل القيد مرتين عند الضغط المزدوج\nواجهة عربية بتنسيق الجنيه المصري وتوقيت القاهرة\nيعمل على الهاتف، مع قفل تسجيل الدخول 15 دقيقة بعد خمس محاولات خاطئة"
        },
        "dashboard": {
          "en": "After signing in with a mobile number or email and password, the workspace has up to four tabs. Movements shows the current balance, total in and total out, with a searchable ledger filtered by branch and dates; from here a user adds a new entry, reverses one, or transfers between branches. Branches lists each branch with its balance, and admins add new ones. Staff and Activity appear for admins only. Staff manages employees: name, mobile or email, active status and read or write access per branch. Activity is the audit trail answering who did what, recorded for every change. Admins see all company data, while employees see only the branches granted to them. Passwords are hashed with PBKDF2, sessions are HTTP-only cookies, and every write checks the request origin.",
          "ar": "بعد تسجيل الدخول برقم الموبايل أو البريد وكلمة المرور، تضم مساحة العمل حتى أربعة تبويبات. تبويب الحركات يعرض الرصيد الحالي وإجمالي الداخل والخارج مع سجل قابل للبحث ومصفّى بالفرع والتاريخ، ومنه يضيف المستخدم حركة جديدة أو يعكس حركة أو يحوّل بين فرعين. تبويب الفروع يسرد كل فرع برصيده، ويضيف المدير فروعًا جديدة. أما الموظفون والنشاط فيظهران للمدير فقط. الموظفون لإدارة العاملين: الاسم ورقم الموبايل أو البريد وحالة التفعيل وصلاحية القراءة أو الكتابة لكل فرع. والنشاط سجل مراجعة يجيب عن سؤال من فعل ماذا، ويُسجَّل لكل تغيير. يرى المدير بيانات الشركة كلها، بينما يرى الموظف الفروع الممنوحة له فقط. تُجزَّأ كلمات المرور بخوارزمية PBKDF2، والجلسات ملفات ارتباط HTTP-only، وكل عملية كتابة تتحقق من مصدر الطلب."
        },
        "responsibilities": {
          "en": "Designed the ledger model: branches, append-only entries, reversals and atomic transfers\nBuilt the Arabic right-to-left interface and the admin and staff workflows\nImplemented sign-in, password hashing, sessions, lockout and origin checks\nEnforced per-branch permissions and company isolation on the server\nWrote automated tests for arithmetic, permissions, duplicates, validation and isolation\nSet up the Cloudflare Workers and D1 deployment",
          "ar": "تصميم نموذج الدفتر: الفروع والقيود غير القابلة للتعديل والقيود العكسية والتحويلات الذرية\nبناء الواجهة العربية يمين-يسار ومسارات عمل المدير والموظف\nتنفيذ تسجيل الدخول وتجزئة كلمات المرور والجلسات والقفل المؤقت وفحص المصدر\nفرض صلاحيات الفروع وعزل الشركات من جهة الخادم\nكتابة اختبارات آلية للحسابات والصلاحيات والتكرار والتحقق والعزل\nإعداد النشر على Cloudflare Workers وD1"
        },
        "results": {
          "en": "The app ships with an automated test suite for money arithmetic, reversals, transfers, permissions and company isolation. The source is ready to deploy behind its own sign-in.",
          "ar": "يأتي التطبيق مع مجموعة اختبارات آلية لحساب المبالغ والقيود العكسية والتحويلات والصلاحيات وعزل الشركات، ومصدره جاهز للنشر خلف تسجيل الدخول الخاص به."
        }
      },
      {
        "id": "prj-collabflow",
        "order": 7,
        "status": "published",
        "updatedAt": "2026-10-12T07:33:14.730Z",
        "slug": "collabflow",
        "title": {
          "en": "CollabFlow — SaaS Project Management API",
          "ar": "CollabFlow — واجهة برمجية لإدارة المشاريع (SaaS)"
        },
        "summary": {
          "en": "Multi-tenant backend for a team project-management SaaS: JWT auth, workspaces with member roles, and project CRUD on ASP.NET Core 9 and PostgreSQL.",
          "ar": "نظام خلفي متعدد المستأجرين لمنصة SaaS لإدارة مشاريع الفرق: مصادقة JWT ومساحات عمل بأدوار للأعضاء وإدارة المشاريع على ASP.NET Core 9 وPostgreSQL."
        },
        "category": "backend",
        "image": "/images/projects/collabflow/board.webp",
        "gallery": [
          {
            "src": "/images/projects/collabflow/board.webp",
            "caption": {
              "en": "Interface design: project task board",
              "ar": "تصميم الواجهة: لوحة مهام المشروع"
            }
          },
          {
            "src": "/images/projects/collabflow/workspace.webp",
            "caption": {
              "en": "Interface design: workspace and projects",
              "ar": "تصميم الواجهة: مساحة العمل والمشاريع"
            }
          },
          {
            "src": "/images/projects/collabflow/login.webp",
            "caption": {
              "en": "Interface design: sign-in screen",
              "ar": "تصميم الواجهة: شاشة تسجيل الدخول"
            }
          }
        ],
        "stack": "ASP.NET Core 9, C#, Entity Framework Core, PostgreSQL, JWT, Docker",
        "liveUrl": "",
        "githubUrl": "https://github.com/mohamedselimdev/collabflow-saas-project-management",
        "featured": true,
        "projectStatus": "in-progress",
        "year": "",
        "role": {
          "en": "Backend Developer & Architect",
          "ar": "مطوّر خلفي ومصمم معمارية النظام"
        },
        "client": {
          "en": "Personal product",
          "ar": "منتج شخصي"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "CollabFlow is the backend of a multi-tenant project management platform. Teams organise their work in separate workspaces, control who can do what through roles, and track projects with clear statuses. It is built as an ASP.NET Core 9 Web API on PostgreSQL.",
          "ar": "كولاب فلو هو الواجهة الخلفية لمنصة إدارة مشاريع تخدم عدة فرق في الوقت نفسه. ينظّم كل فريق عمله داخل مساحة عمل مستقلة، ويحدّد صلاحيات أعضائه بحسب أدوارهم، ويتابع مشاريعه بحالات واضحة. بُنيت المنصة على ASP.NET Core 9 وقاعدة بيانات PostgreSQL."
        },
        "challenge": {
          "en": "A shared SaaS product has to keep every team's data separate and make sure each person only sees and changes what their role allows, all from one codebase and one database.",
          "ar": "المنتج المشترك بين عدة شركات يجب أن يفصل بيانات كل فريق عن غيره، وأن يضمن أن كل شخص يرى ويعدّل فقط ما يسمح به دوره، وذلك من قاعدة شيفرة وقاعدة بيانات واحدة."
        },
        "solution": {
          "en": "Every workspace has its own members, and each member holds one role: Admin, Manager or Member. The API checks membership and role on each request, so access rules live on the server and not in the screen. Passwords are hashed, sign-in returns a signed JWT, and the schema is managed with EF Core migrations and a Docker Compose database for quick local setup.",
          "ar": "لكل مساحة عمل أعضاؤها، ولكل عضو دور واحد: مدير النظام أو مدير مشروع أو عضو. تتحقق الواجهة البرمجية من العضوية والدور في كل طلب، فتبقى قواعد الوصول على الخادم وليست في الشاشة. كلمات المرور تُخزَّن مشفّرة، وتسجيل الدخول يُصدر رمز JWT موقّعاً، ويُدار هيكل البيانات عبر ترحيلات EF Core مع قاعدة بيانات تعمل بـ Docker Compose لتشغيل سريع محلياً."
        },
        "features": {
          "en": "Account registration and login with signed JWT tokens\nPasswords stored as salted hashes, with unique email addresses\nSeparate workspaces for each team; the creator becomes its Admin and owner\nAdd members by email and assign them a role\nThree roles: Admin, Manager and Member, each with different permissions\nChange a member's role or remove them, with the workspace owner protected from both\nProjects inside each workspace with name, description, deadline and an Active, Completed or Archived status\nOnly Admins and Managers can create, edit or archive projects; Members can view them\nEach user sees only the workspaces they belong to\nData model ready for tasks with four statuses and four priorities, plus comments, file attachments, notifications and an activity log\nHealth-check endpoint, OpenAPI document in development and database migrations included",
          "ar": "إنشاء حساب وتسجيل دخول برموز JWT موقّعة\nكلمات المرور مخزّنة بتشفير أحادي الاتجاه مع منع تكرار البريد الإلكتروني\nمساحات عمل منفصلة لكل فريق، ومنشئ المساحة يصبح مديرها ومالكها\nإضافة الأعضاء بالبريد الإلكتروني وتحديد دور كل منهم\nثلاثة أدوار: مدير النظام ومدير المشروع وعضو، لكل منها صلاحيات مختلفة\nتغيير دور العضو أو إزالته، مع حماية مالك المساحة من الأمرين\nمشاريع داخل كل مساحة بالاسم والوصف والموعد النهائي وحالة: نشط أو مكتمل أو مؤرشف\nالمديرون ومديرو المشاريع فقط يمكنهم إنشاء المشاريع وتعديلها وأرشفتها، والأعضاء يطّلعون عليها\nيرى كل مستخدم المساحات التي ينتمي إليها فقط\nنموذج بيانات جاهز للمهام بأربع حالات وأربع أولويات، إضافة إلى التعليقات والمرفقات والإشعارات وسجل النشاط\nنقطة فحص حالة الخدمة، ووثيقة OpenAPI في بيئة التطوير، وترحيلات قاعدة البيانات"
        },
        "responsibilities": {
          "en": "Designed the PostgreSQL schema and EF Core migrations\nBuilt the REST API with controllers, services and DTOs\nImplemented JWT authentication and password hashing\nImplemented workspace-level role permissions\nSet up Docker Compose for the local database and wrote the setup guide",
          "ar": "تصميم مخطط قاعدة بيانات PostgreSQL وترحيلات EF Core\nبناء واجهة REST بطبقات المتحكمات والخدمات وكائنات نقل البيانات\nتنفيذ المصادقة برموز JWT وتشفير كلمات المرور\nتنفيذ صلاحيات الأدوار على مستوى مساحة العمل\nإعداد Docker Compose لقاعدة البيانات المحلية وكتابة دليل التشغيل"
        },
        "results": {
          "en": "The API for authentication, workspaces, members and projects is complete and documented. Tasks, comments, files and notifications exist in the data model but their endpoints and the client app are not built yet.",
          "ar": "واجهة المصادقة ومساحات العمل والأعضاء والمشاريع مكتملة وموثّقة. المهام والتعليقات والملفات والإشعارات موجودة في نموذج البيانات، أما نقاطها البرمجية وتطبيق العميل فلم تُنفَّذ بعد."
        }
      },
      {
        "id": "prj-ryadom",
        "order": 8,
        "status": "published",
        "updatedAt": "2026-10-12T07:33:14.730Z",
        "slug": "ryadom",
        "title": {
          "en": "Ryadom — Psychological Support Platform",
          "ar": "ريادوم — منصة للدعم النفسي"
        },
        "summary": {
          "en": "Online platform for psychological support: specialist booking, a 24/7 AI assistant chat and a knowledge library, in English, Russian and Arabic (RTL). My software engineering graduation project, graded 5/5.",
          "ar": "منصة أونلاين للدعم النفسي: حجز جلسات مع مختصين، ومساعد ذكي للمحادثة على مدار الساعة، ومكتبة معرفية، بالإنجليزية والروسية والعربية (RTL). مشروع تخرجي في هندسة البرمجيات بتقدير 5/5."
        },
        "category": "web-apps",
        "image": "/images/projects/ryadom/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/ryadom/cover.webp",
            "caption": {
              "en": "Homepage in English and Arabic (RTL)",
              "ar": "الصفحة الرئيسية بالإنجليزية والعربية"
            }
          },
          {
            "src": "/images/projects/ryadom/booking.webp",
            "caption": {
              "en": "Specialist listings and session booking",
              "ar": "قائمة المختصين وحجز الجلسات"
            }
          },
          {
            "src": "/images/projects/ryadom/chat.webp",
            "caption": {
              "en": "24/7 AI assistant chat in three languages",
              "ar": "مساعد ذكي للمحادثة بثلاث لغات"
            }
          }
        ],
        "stack": "Node.js, Express, PostgreSQL, JWT, REST API, Python, JavaScript",
        "liveUrl": "",
        "githubUrl": "https://github.com/mohamedselimdev/Ryadom",
        "featured": true,
        "projectStatus": "completed",
        "year": "2025",
        "role": {
          "en": "Lead Developer & Architect",
          "ar": "المطوّر الرئيسي ومصمم المعمارية"
        },
        "client": {
          "en": "Graduation project — Ural Federal University",
          "ar": "مشروع تخرج — جامعة الأورال الفيدرالية"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "Ryadom (\"nearby\" in Russian) is an online psychological support platform. Visitors can book a video, audio or chat session with a specialist, talk to an AI assistant at any time, and read articles in the knowledge library.",
          "ar": "ريادوم (تعني «بجانبك» بالروسية) منصة أونلاين للدعم النفسي. يستطيع الزائر حجز جلسة فيديو أو صوت أو محادثة مع مختص، والتحدث مع مساعد ذكي في أي وقت، وقراءة مقالات المكتبة المعرفية."
        },
        "challenge": {
          "en": "People looking for psychological help often face barriers before they even reach a specialist. The platform had to feel approachable while handling sensitive user data securely.",
          "ar": "كثيرًا ما يواجه الباحثون عن الدعم النفسي عقبات قبل الوصول إلى المختص. كان على المنصة أن تكون سهلة ومريحة مع التعامل الآمن مع بيانات المستخدمين الحساسة."
        },
        "solution": {
          "en": "A Node.js and Express backend with a PostgreSQL database, a REST API and JWT authentication. Specialists are listed with their role, experience and schedule, and a session is booked in a few clicks. The support chat answers instantly and can hand replies to an optional Python AI service. The whole interface is available in English, Russian and Arabic with a proper right-to-left layout.",
          "ar": "نظام خلفي بـ Node.js وExpress مع قاعدة بيانات PostgreSQL وواجهة REST ومصادقة JWT. يُعرض المختصون بتخصصهم وخبرتهم ومواعيدهم، ويتم حجز الجلسة في خطوات قليلة. محادثة الدعم ترد فورًا ويمكن ربطها بخدمة ذكاء اصطناعي اختيارية مكتوبة بـ Python. الواجهة كلها متاحة بالإنجليزية والروسية والعربية بتخطيط صحيح من اليمين لليسار."
        },
        "features": {
          "en": "Specialist listings with role, experience and schedule\nSession booking in a few clicks\n24/7 AI assistant support chat\nOptional Python AI service for replies\nKnowledge library and plans pages\nEnglish, Russian and Arabic (RTL)\nJWT authentication and REST API\nMobile-first responsive interface",
          "ar": "قائمة المختصين بالتخصص والخبرة والمواعيد\nحجز الجلسات في خطوات قليلة\nمحادثة دعم بمساعد ذكي على مدار الساعة\nخدمة ذكاء اصطناعي اختيارية بـ Python للردود\nمكتبة معرفية وصفحة الباقات\nالإنجليزية والروسية والعربية (RTL)\nمصادقة JWT وواجهة REST\nواجهة متجاوبة تبدأ من الموبايل"
        },
        "responsibilities": {
          "en": "System architecture\nDatabase schema design\nBackend and REST API development\nAuthentication flows\nResponsive multilingual UI (RTL & LTR)\nProject documentation",
          "ar": "معمارية النظام\nتصميم مخطط قاعدة البيانات\nتطوير النظام الخلفي وواجهة REST\nمسارات المصادقة\nواجهة متجاوبة متعددة اللغات (RTL وLTR)\nتوثيق المشروع"
        },
        "results": {
          "en": "Defended as a graduation project and graded Excellent (5/5).",
          "ar": "نوقش كمشروع تخرج وحصل على تقدير ممتاز (5/5)."
        }
      },
      {
        "status": "published",
        "updatedAt": "2026-10-29T12:00:00.000Z",
        "gallery": [
          {
            "src": "/images/projects/noor-business-os/dashboard-home.webp",
            "caption": {
              "en": "Home screen with daily brief and business KPIs",
              "ar": "الشاشة الرئيسية مع الملخص اليومي ومؤشرات العمل"
            }
          },
          {
            "src": "/images/projects/noor-business-os/dashboard-leads.webp",
            "caption": {
              "en": "Leads page with search and status filters",
              "ar": "صفحة الفرص مع البحث وفلاتر الحالة"
            }
          },
          {
            "src": "/images/projects/noor-business-os/dashboard-projects.webp",
            "caption": {
              "en": "Projects table with client, status, priority and progress",
              "ar": "جدول المشاريع بالعميل والحالة والأولوية والتقدم"
            }
          },
          {
            "src": "/images/projects/noor-business-os/dashboard-calendar.webp",
            "caption": {
              "en": "Calendar view of appointments and events",
              "ar": "عرض التقويم للمواعيد والأحداث"
            }
          }
        ],
        "image": "",
        "featured": false,
        "projectStatus": "in-progress",
        "year": "2026",
        "timeline": {
          "en": "",
          "ar": ""
        },
        "results": {
          "en": "A working personal business OS used on the owner's own machine, with the project's documentation recording 374 passing backend tests and 7 frontend tests at the last verification. Instagram publishing and Reels/voice-over are built or planned but not enabled or tested live, and the final visual check of the UI and microphone was left to the owner.",
          "ar": "نظام إدارة أعمال شخصي يعمل على جهاز المالك، وتوثّق وثائق المشروع نجاح 374 اختبارًا للخدمة و7 اختبارات للواجهة عند آخر تحقق. نشر إنستجرام والريلز والتعليق الصوتي مبنية أو مخططة لكنها لم تُفعَّل ولم تُجرَّب فعليًا، وترك المالك التحقق البصري الأخير للواجهة والميكروفون لنفسه."
        },
        "id": "prj-noor",
        "order": 10,
        "slug": "noor-business-os",
        "title": {
          "en": "NOOR — Personal Business OS",
          "ar": "نور — نظام تشغيل شخصي للأعمال"
        },
        "summary": {
          "en": "An Arabic-first, local-first desktop app with an AI manager and voice commands that run fully on the user's own machine.",
          "ar": "تطبيق مكتبي بالعربية يعمل محليًا أولًا، مع مدير بالذكاء الاصطناعي وأوامر صوتية تعمل بالكامل على جهاز المستخدم."
        },
        "category": "web-apps",
        "stack": "Tauri, React, TypeScript, FastAPI, SQLAlchemy, SQLite, llama.cpp, faster-whisper",
        "liveUrl": "",
        "githubUrl": "",
        "role": {
          "en": "Full-Stack Developer",
          "ar": "مطوّر ويب متكامل"
        },
        "client": {
          "en": "Personal project",
          "ar": "مشروع شخصي"
        },
        "overview": {
          "en": "Noor is an Arabic-first desktop app that gives a freelancer or small agency one place to run the whole business: clients, leads, projects, tasks, calendar, mail and content. It runs on the owner's own Windows machine, keeps its data in a local database, and includes an AI manager that works through a controlled set of tools.",
          "ar": "نور تطبيق مكتبي عربي أولًا، يجمع إدارة العمل كلها في مكان واحد لصاحب عمل حر أو وكالة صغيرة: العملاء والفرص والمشاريع والمهام والتقويم والبريد والمحتوى. يعمل على جهاز المالك نفسه ويحفظ بياناته في قاعدة بيانات محلية، ومعه مدير ذكي يتحرك داخل أدوات محددة وصلاحيات واضحة."
        },
        "challenge": {
          "en": "A one-person business scatters its work across mail, chat apps, spreadsheets and notes, and most cloud tools send client data to third parties. The owner wanted a single Arabic workspace where an AI assistant could help without ever having free access to the data, and without internet-dependent services for the core features.",
          "ar": "صاحب العمل الفردي يتوزع شغله بين البريد وتطبيقات المحادثة والجداول والملاحظات، ومعظم الأدوات السحابية ترسل بيانات العملاء إلى جهات خارجية. المطلوب كان مساحة عمل عربية واحدة يساعد فيها مساعد ذكي دون أن يملك وصولًا مفتوحًا إلى البيانات، ودون الاعتماد على الإنترنت في الوظائف الأساسية."
        },
        "solution": {
          "en": "The app is a Tauri shell around a React interface, backed by a local FastAPI service and a SQLite database. The AI manager runs on a local llama.cpp model with faster-whisper for voice, and it can only call registered tools, each with a permission level; sensitive actions wait for the user's approval and every call is logged. Gmail, Google Calendar, Telegram, Instagram and WhatsApp Business are added as isolated connectors that feed one unified inbox.",
          "ar": "التطبيق غلاف Tauri حول واجهة React، ويعتمد على خدمة FastAPI محلية وقاعدة SQLite. المدير الذكي يعمل بنموذج llama.cpp محلي مع faster-whisper للصوت، ولا يستدعي إلا أدوات مسجلة لكل منها مستوى صلاحية؛ والإجراءات الحساسة تنتظر موافقة المستخدم وكل استدعاء يُسجَّل. أما Gmail وGoogle Calendar وتليجرام وإنستجرام وWhatsApp Business فتُضاف كموصلات معزولة تغذي صندوق وارد موحدًا."
        },
        "features": {
          "en": "Arabic right-to-left interface with light and dark themes and a morning/evening daily brief\nClients, leads, projects, tasks and notes with search, filters, priorities and due dates\nCalendar with local events and read-only Google Calendar sync\nUnified inbox that classifies mail (client, job, invoice, follow-up, spam) and links senders to clients and leads\nTelegram bot control: check status, list tasks and mark them done from the phone\nAI manager that answers in text or voice, running on a local model with no cloud calls by default\nTool permission levels (read, draft, execute, confirm, blocked) with an audit log of every AI action\nReply drafts and auto-reply rules; nothing is sent to a third party without approval\nFreelance opportunity tracking with skill matching and proposal drafts (applying stays manual)\nContent studio for weekly post plans, editable slides and Arabic designs exported as PNG, JPEG, SVG and MP4\nPricing rules, quotes and sales metrics for leads and proposals\nDaily automatic backups, one-click restore, full JSON/CSV export and recovery from a damaged database\nSecrets encrypted with Windows DPAPI; backend bound to 127.0.0.1 only",
          "ar": "واجهة عربية من اليمين لليسار بوضعين فاتح وداكن، وملخص يومي للصباح والمساء\nالعملاء والفرص والمشاريع والمهام والملاحظات مع بحث وفلاتر وأولويات ومواعيد تسليم\nتقويم بأحداث محلية ومزامنة للقراءة فقط مع Google Calendar\nصندوق وارد موحد يصنّف البريد (عميل، وظيفة، فاتورة، متابعة، مزعج) ويربط المرسل بالعميل أو الفرصة\nتحكم عبر بوت تليجرام: عرض الحالة والمهام وإنهاؤها من الهاتف\nمدير ذكي يجيب كتابةً أو صوتًا، ويعمل بنموذج محلي دون اتصال سحابي افتراضيًا\nمستويات صلاحية للأدوات (قراءة، مسودة، تنفيذ، تأكيد، محظور) وسجل تدقيق لكل إجراء ينفذه المساعد\nمسودات ردود وقواعد رد تلقائي، ولا يُرسل شيء لطرف خارجي دون موافقة\nمتابعة فرص العمل الحر مع مطابقة المهارات ومسودات العروض (التقديم نفسه يدوي)\nاستوديو محتوى لخطط منشورات أسبوعية وشرائح قابلة للتعديل وتصاميم عربية تُصدَّر PNG وJPEG وSVG وMP4\nقواعد تسعير وعروض أسعار ومؤشرات مبيعات للفرص والعروض\nنسخ احتياطي يومي تلقائي واسترجاع بضغطة وتصدير كامل JSON/CSV واستعادة عند تلف قاعدة البيانات\nأسرار مشفرة عبر Windows DPAPI، والخدمة تستمع على 127.0.0.1 فقط"
        },
        "dashboard": {
          "en": "The home screen opens with a greeting card, a morning/evening brief generated from your data, and KPI tiles for new leads, active projects, open and overdue tasks, unread messages and active clients, followed by quick actions, upcoming tasks, recent activity and latest projects. A sidebar leads to Messages, Clients, Leads, Projects, Tasks, Jobs and Reminders, Content Studio, Calendar, Analytics, Gym and Settings. Records pages are searchable tables with status and priority filters and progress bars on projects. The top bar holds the assistant buttons for typed or spoken requests and a notice bell for connector failures, urgent messages and backup problems. Settings covers integrations, AI model and activity log, backups and daily brief options.",
          "ar": "تفتح الشاشة الرئيسية ببطاقة ترحيب وملخص صباحي أو مسائي يُبنى من بياناتك، ثم مؤشرات للفرص الجديدة والمشاريع النشطة والمهام المفتوحة والمتأخرة والرسائل غير المقروءة والعملاء النشطين، يليها إجراءات سريعة والمهام القادمة وآخر النشاطات وأحدث المشاريع. يقود الشريط الجانبي إلى الرسائل والعملاء والفرص والمشاريع والمهام والتشغيل والتذكيرات واستوديو المحتوى والتقويم والتحليلات والجيم والإعدادات. وصفحات السجلات جداول قابلة للبحث مع فلاتر للحالة والأولوية وشريط تقدم للمشاريع. في الشريط العلوي أزرار المساعد للطلبات المكتوبة أو الصوتية وجرس تنبيهات لأعطال الموصلات والرسائل العاجلة ومشاكل النسخ الاحتياطي. وتضم الإعدادات التكاملات ونموذج الذكاء وسجل نشاطه والنسخ الاحتياطي وخيارات الملخص اليومي."
        },
        "responsibilities": {
          "en": "Designed the local-first architecture: Tauri desktop shell, FastAPI service and SQLite with numbered migrations\nBuilt the Arabic RTL React interface and the shared record pages, forms and dashboard\nImplemented the AI tool layer with permission levels, confirmation flow and audit log\nIntegrated local llama.cpp and faster-whisper for text and voice, with optional Ollama and OpenAI providers\nBuilt isolated connectors for Gmail, Google Calendar, Telegram, Instagram and WhatsApp Business with a unified inbox\nAdded security, backup and recovery features, and an automated test suite (hundreds of backend tests plus frontend tests)",
          "ar": "تصميم معمارية تعمل محليًا أولًا: غلاف Tauri وخدمة FastAPI وقاعدة SQLite بمهاجرات مرقّمة\nبناء واجهة React عربية من اليمين لليسار، مع صفحات السجلات والنماذج ولوحة الرئيسية\nتنفيذ طبقة أدوات الذكاء الاصطناعي بمستويات صلاحية وتدفق تأكيد وسجل تدقيق\nدمج llama.cpp وfaster-whisper محليًا للنص والصوت، مع خيار Ollama وOpenAI\nبناء موصلات معزولة لـ Gmail وGoogle Calendar وتليجرام وإنستجرام وWhatsApp Business مع صندوق وارد موحد\nإضافة ميزات الأمان والنسخ الاحتياطي والاستعادة، ومجموعة اختبارات آلية للخدمة والواجهة"
        }
      },
      {
        "status": "published",
        "updatedAt": "2026-10-29T12:00:00.000Z",
        "gallery": [
          {
            "src": "/images/projects/pricing-calculator/dashboard-packages.webp",
            "caption": {
              "en": "Package cards with price and delivery time",
              "ar": "بطاقات الباقات بالسعر ومدة التنفيذ"
            }
          },
          {
            "src": "/images/projects/pricing-calculator/dashboard-summary.webp",
            "caption": {
              "en": "Total, price breakdown and 50/25/25 payment plan",
              "ar": "الإجمالي وتفصيل السعر وخطة الدفع 50/25/25"
            }
          },
          {
            "src": "/images/projects/pricing-calculator/dashboard-quote.webp",
            "caption": {
              "en": "Generated quote text in another currency and language",
              "ar": "نص عرض السعر بعملة ولغة أخرى"
            }
          }
        ],
        "image": "",
        "featured": false,
        "projectStatus": "completed",
        "year": "2026",
        "timeline": {
          "en": "",
          "ar": ""
        },
        "results": {
          "en": "A small tool the owner can use during a chat to produce a consistent quote in seconds. It is a client-side calculator only: it does not store quotes on a server, and exchange rates are manual values rather than live rates.",
          "ar": "أداة صغيرة يستخدمها المالك أثناء المحادثة لإصدار عرض سعر متسق خلال ثوانٍ. هي حاسبة تعمل في المتصفح فقط: لا تحفظ العروض على خادم، وأسعار الصرف قيم يدخلها المالك يدويًا وليست أسعارًا مباشرة."
        },
        "id": "prj-pricing-calculator",
        "order": 11,
        "slug": "pricing-calculator",
        "title": {
          "en": "Pricing Calculator",
          "ar": "حاسبة التسعير"
        },
        "summary": {
          "en": "A bilingual single-page pricing calculator with adjustable items, payment tracking and a language switch.",
          "ar": "حاسبة تسعير من صفحة واحدة بالعربية والإنجليزية، مع بنود قابلة للتعديل ومتابعة الدفعات وتبديل اللغة."
        },
        "category": "web-apps",
        "stack": "HTML, CSS, JavaScript, Cloudflare Workers",
        "liveUrl": "",
        "githubUrl": "",
        "role": {
          "en": "Developer",
          "ar": "مطوّر"
        },
        "client": {
          "en": "Personal project",
          "ar": "مشروع شخصي"
        },
        "overview": {
          "en": "A mobile-friendly pricing calculator for a web developer who sells websites in Egypt and abroad. The client picks a package and add-ons, and the page produces the total, a three-stage payment plan and a ready-to-send quote text in Arabic or English.",
          "ar": "حاسبة تسعير تعمل جيدًا على الجوال لمطوّر مواقع يبيع خدماته داخل مصر وخارجها. تختار الباقة والإضافات، فتُنتج الصفحة الإجمالي وخطة دفع من ثلاث دفعات ونص عرض سعر جاهزًا للإرسال بالعربية أو الإنجليزية."
        },
        "challenge": {
          "en": "Quoting by hand for every enquiry was slow and inconsistent, and clients in different countries needed prices in different currencies. The owner needed one quick tool for chat conversations, with prices he could change at any time.",
          "ar": "كان تسعير كل استفسار يدويًا بطيئًا وغير متسق، وكان العملاء في دول مختلفة يطلبون الأسعار بعملات مختلفة. احتاج صاحب العمل أداة سريعة تصلح للاستخدام أثناء المحادثات، وبأسعار يعدّلها متى أراد."
        },
        "solution": {
          "en": "A single static page in plain HTML, CSS and JavaScript, hosted on Cloudflare Workers with no backend. Prices, currency rates and the owner's choices are stored in the browser, so edits apply instantly and nothing is sent to a server.",
          "ar": "صفحة ثابتة واحدة بـ HTML وCSS وJavaScript خالصة، تُستضاف على Cloudflare Workers دون خادم خلفي. تُحفظ الأسعار وأسعار العملات واختيارات المالك في المتصفح، فتُطبَّق التعديلات فورًا ولا يُرسل شيء إلى أي خادم."
        },
        "features": {
          "en": "Three packages (Starter, Business, Pro + Admin System) with included items and estimated delivery time\nNine optional add-ons such as extra pages, bilingual site, online store, booking system and hosting\nRush-delivery surcharge, optional monthly maintenance and a percentage discount\nAutomatic split into three payments (50% / 25% / 25%) with a received/remaining tracker\nFive currencies (EGP, USD, SAR, AED, RUB) with editable exchange rates\nArabic and English interface with right-to-left layout, plus light and dark themes\nOne-tap copy of a formatted quote ready to paste into WhatsApp\nEditable price list that is saved on the device and can be reset to defaults",
          "ar": "ثلاث باقات (ستارتر وبيزنس وبرو مع نظام إداري) بمحتواها ومدة التنفيذ التقديرية\nتسع إضافات اختيارية مثل الصفحات الإضافية والموقع بلغتين والمتجر ونظام الحجز والاستضافة\nزيادة للتسليم المستعجل وصيانة شهرية اختيارية وخصم بنسبة مئوية\nتقسيم تلقائي إلى ثلاث دفعات (50% و25% و25%) مع متابعة المستلم والمتبقي\nخمس عملات (جنيه، دولار، ريال سعودي، درهم، روبل) بأسعار صرف قابلة للتعديل\nواجهة بالعربية والإنجليزية مع اتجاه من اليمين لليسار، ووضعان فاتح وداكن\nنسخ نص عرض السعر منسقًا بضغطة واحدة ليُلصق في واتساب\nقائمة أسعار قابلة للتعديل تُحفظ على الجهاز ويمكن إعادتها للقيم الافتراضية"
        },
        "dashboard": {
          "en": "The interface is one scrolling page with a header for language, currency and settings. Below it come the package cards, the add-on list with toggles and quantity steppers, and price adjustments for rush delivery, maintenance and discount, followed by client and project name fields. The summary card shows the total, an itemised price breakdown, a coloured 50/25/25 payment bar and a payment timeline where each stage can be marked as received. A text box holds the generated quote, and a settings drawer lets the owner edit every price and exchange rate. A sticky bar at the bottom keeps the running total visible on a phone.",
          "ar": "الواجهة صفحة واحدة قابلة للتمرير، وفي أعلاها اللغة والعملة والإعدادات. تتبعها بطاقات الباقات وقائمة الإضافات بمفاتيح تشغيل وأزرار للكمية، ثم تعديلات السعر للاستعجال والصيانة والخصم، وبعدها حقلا اسم العميل والمشروع. تعرض بطاقة الملخص الإجمالي وتفصيل البنود وشريطًا ملونًا لتقسيم 50/25/25 وجدولًا زمنيًا للدفعات يمكن تعليم كل دفعة فيه كمستلمة. ويحتوي مربع نصي على عرض السعر المولَّد، وتتيح الإعدادات تعديل كل سعر وسعر صرف. وشريط ثابت في الأسفل يُبقي الإجمالي ظاهرًا على الجوال."
        },
        "responsibilities": {
          "en": "Defined the packages, add-ons and payment structure with the owner\nBuilt the calculation logic, including currency conversion and rounding per currency\nDesigned the bilingual RTL interface with light and dark themes and a mobile-first layout\nAdded local saving of prices, rates and client details in the browser\nDeployed the static site on Cloudflare Workers",
          "ar": "تحديد الباقات والإضافات وهيكل الدفعات مع صاحب العمل\nبناء منطق الحساب، ومنه تحويل العملات والتقريب لكل عملة\nتصميم واجهة ثنائية اللغة من اليمين لليسار بوضعين فاتح وداكن وتخطيط يبدأ من الجوال\nإضافة حفظ محلي للأسعار وأسعار الصرف وبيانات العميل في المتصفح\nنشر الموقع الثابت على Cloudflare Workers"
        }
      },
      {
        "id": "prj-zell",
        "order": 17,
        "status": "published",
        "updatedAt": "2026-12-25T10:00:00.000Z",
        "slug": "zell-streetwear",
        "title": {
          "en": "ZELL — Streetwear Storefront Concept",
          "ar": "ظل — تصميم متجر ملابس ستريت وير"
        },
        "summary": {
          "en": "A bilingual streetwear storefront where shopping starts from the outfit: browse a runway of five looks, open one, and add the full look to the bag, or pick single pieces in the shop.",
          "ar": "واجهة متجر ستريت وير بالعربية والإنجليزية يبدأ فيها التسوق من الإطلالة: تصفح خمس إطلالات على الرانواي، وافتح أي واحدة وأضفها كاملة إلى السلة، أو اختر القطع منفردة من المتجر."
        },
        "category": "e-commerce",
        "image": "/images/projects/zell/cover-v2.webp",
        "gallery": [
          {
            "src": "/images/projects/zell/cover-v2.webp",
            "caption": {
              "en": "Homepage on desktop and mobile",
              "ar": "الصفحة الرئيسية على الكمبيوتر والموبايل"
            }
          },
          {
            "src": "/images/projects/zell/runway-v2.webp",
            "caption": {
              "en": "Runway: five looks side by side, each one opens",
              "ar": "الرانواي: خمس إطلالات جنبًا إلى جنب، وكل واحدة تُفتح"
            }
          },
          {
            "src": "/images/projects/zell/look-v2.webp",
            "caption": {
              "en": "A single look with its pieces, sizes and full-look price",
              "ar": "إطلالة واحدة بقطعها ومقاساتها وسعرها الكامل"
            }
          },
          {
            "src": "/images/projects/zell/shop-v2.webp",
            "caption": {
              "en": "Shop grid with category filters and search",
              "ar": "المتجر مع تصنيفات القطع والبحث"
            }
          },
          {
            "src": "/images/projects/zell/campaign-v2.webp",
            "caption": {
              "en": "Campaign section",
              "ar": "قسم الحملة"
            }
          },
          {
            "src": "/images/projects/zell/home-ar-v2.webp",
            "caption": {
              "en": "Arabic version, right-to-left",
              "ar": "النسخة العربية من اليمين إلى اليسار"
            }
          },
          {
            "src": "/images/projects/zell/mobile-v2.webp",
            "caption": {
              "en": "Homepage, a look and the bag on mobile",
              "ar": "الرئيسية وإطلالة والسلة على الموبايل"
            }
          }
        ],
        "stack": "HTML, CSS, JavaScript, Cloudflare Workers",
        "liveUrl": "https://zell-streetwear.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": false,
        "projectStatus": "completed",
        "year": "2026",
        "role": {
          "en": "Design and front-end development",
          "ar": "تصميم وتطوير الواجهة الأمامية"
        },
        "client": {
          "en": "Self-initiated concept",
          "ar": "مشروع مفاهيمي ذاتي"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "ZELL is a self-initiated concept, not a client project: a front-end demo of a streetwear store with five looks, fifteen pieces and a size finder. It takes no payments and processes no orders.",
          "ar": "ظل مشروع مفاهيمي ذاتي وليس عملًا لعميل: نموذج واجهة أمامية لمتجر ملابس ستريت وير بخمس إطلالات وخمس عشرة قطعة وأداة لتقدير المقاس. لا توجد فيه عمليات دفع ولا استقبال طلبات."
        },
        "challenge": {
          "en": "Make an editorial, motion-led page still work as a store, on phones and in right-to-left Arabic.",
          "ar": "أن تظل صفحة بطابع المجلات ومليئة بالحركة تعمل كمتجر فعلًا، على الموبايل وبالعربية من اليمين إلى اليسار."
        },
        "solution": {
          "en": "A static page with hash routes, where each look is linked to its products. A size has to be chosen for every piece before a look goes into the bag. The bag, wishlist and language are saved in the browser, and motion is turned off for visitors who ask for reduced motion.",
          "ar": "صفحة ثابتة تتنقل بين أقسامها من الرابط نفسه، وكل إطلالة مرتبطة بقطعها. يجب اختيار مقاس لكل قطعة قبل إضافة الإطلالة إلى السلة. تُحفظ السلة والمفضلة واللغة في المتصفح، وتتوقف الحركة لمن يفضّل تقليلها في إعدادات جهازه."
        },
        "features": {
          "en": "Arabic and English with full right-to-left layout\nRunway of five looks, each with its own view and tappable points on the pieces\nAdd a full look, or single pieces from the shop\nSize estimate from height, weight, build and preferred fit\nShop filters by category and a product search\nBag with quantities and totals, and a wishlist, both saved in the browser\nCheckout is a demo button that only says no order is taken",
          "ar": "العربية والإنجليزية مع تخطيط كامل من اليمين إلى اليسار\nرانواي بخمس إطلالات، لكل منها شاشتها ونقاط تفاعلية على القطع\nإضافة الإطلالة كاملة، أو قطع منفردة من المتجر\nتقدير المقاس من الطول والوزن وبنية الجسم والقَصّة المفضلة\nتصفية المتجر حسب التصنيف مع بحث في القطع\nسلة بالكميات والإجمالي، وقائمة مفضلة، وكلاهما محفوظ في المتصفح\nزر إتمام الشراء للعرض فقط ويوضح أنه لا يتم استقبال طلبات"
        },
        "dashboard": {
          "en": "",
          "ar": ""
        },
        "responsibilities": {
          "en": "Visual design and art direction\nFront-end build in plain HTML, CSS and JavaScript\nArabic and English interface\nResponsive layout and reduced-motion support\nDeployment to Cloudflare Workers",
          "ar": "التصميم البصري والاتجاه الفني\nبناء الواجهة بـ HTML وCSS وJavaScript دون أطر عمل\nواجهة بالعربية والإنجليزية\nتخطيط متجاوب ودعم تقليل الحركة\nالنشر على Cloudflare Workers"
        },
        "results": {
          "en": "Live on Cloudflare, built with no framework and no build step, and usable in both Arabic and English.",
          "ar": "المشروع منشور على Cloudflare، ومبني دون إطار عمل أو خطوة بناء، ويعمل بالعربية والإنجليزية."
        }
      },
      {
        "id": "prj-feet-wear",
        "order": 18,
        "status": "published",
        "updatedAt": "2026-12-30T09:00:00.000Z",
        "slug": "feet-wear",
        "title": {
          "en": "Feet Wear — Shoe Store Concept",
          "ar": "Feet Wear — تصميم متجر أحذية"
        },
        "summary": {
          "en": "An Arabic, right-to-left shoe storefront: browse fifteen pairs across three categories, pick a size, save favorites and review the bag before ordering.",
          "ar": "متجر أحذية بالعربية من اليمين لليسار: تصفّح خمسة عشر زوجًا في ثلاثة أقسام، اختر المقاس، احفظ المفضلة وراجع السلة قبل الطلب."
        },
        "category": "e-commerce",
        "image": "/images/projects/feet-wear/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/feet-wear/cover.webp",
            "caption": {
              "en": "Home page",
              "ar": "الصفحة الرئيسية"
            }
          },
          {
            "src": "/images/projects/feet-wear/shop.webp",
            "caption": {
              "en": "Shop with categories, search and sorting",
              "ar": "المتجر مع الأقسام والبحث والترتيب"
            }
          },
          {
            "src": "/images/projects/feet-wear/product.webp",
            "caption": {
              "en": "Product page with size selection",
              "ar": "صفحة المنتج واختيار المقاس"
            }
          },
          {
            "src": "/images/projects/feet-wear/about.webp",
            "caption": {
              "en": "About page",
              "ar": "صفحة من نحن"
            }
          },
          {
            "src": "/images/projects/feet-wear/size-guide.webp",
            "caption": {
              "en": "Size guide",
              "ar": "دليل المقاسات"
            }
          },
          {
            "src": "/images/projects/feet-wear/mobile.webp",
            "caption": {
              "en": "Mobile views",
              "ar": "العرض على الموبايل"
            }
          }
        ],
        "stack": "Vite, JavaScript, CSS, Cloudflare Workers",
        "liveUrl": "https://feet-wear.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": false,
        "projectStatus": "completed",
        "year": "2026",
        "role": {
          "en": "Design and front-end development",
          "ar": "تصميم وتطوير الواجهة الأمامية"
        },
        "client": {
          "en": "Self-initiated concept",
          "ar": "مشروع مفاهيمي ذاتي"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "Feet Wear is a self-initiated concept, not a client project: a front-end demo of a shoe store. Prices are sample figures and it takes no payments.",
          "ar": "Feet Wear مشروع مفاهيمي ذاتي وليس لعميل: عرض واجهة لمتجر أحذية. الأسعار تجريبية ولا يستقبل أي مدفوعات."
        },
        "challenge": {
          "en": "Make a product-led store feel complete on a phone, in right-to-left Arabic.",
          "ar": "أن يبدو متجر قائم على عرض المنتج مكتملًا على الموبايل وبالعربية من اليمين لليسار."
        },
        "solution": {
          "en": "A static single-page storefront with its own routes for the shop, product, bag, favorites and help pages. A size has to be chosen before a pair goes into the bag, and checkout produces an order summary the shopper can copy.",
          "ar": "واجهة ثابتة من صفحة واحدة بمسارات للمتجر والمنتج والسلة والمفضلة وصفحات المساعدة. لا يُضاف الحذاء للسلة قبل اختيار المقاس، وصفحة الطلب تنتج ملخصًا يمكن للمشتري نسخه."
        },
        "features": {
          "en": "Arabic right-to-left layout\nShop with categories, search and sorting\nProduct pages with size selection\nBag and favorites saved in the browser\nSize guide and help pages",
          "ar": "واجهة عربية من اليمين لليسار\nمتجر بأقسام وبحث وترتيب\nصفحات منتج مع اختيار المقاس\nسلة ومفضلة محفوظة في المتصفح\nدليل مقاسات وصفحات مساعدة"
        },
        "dashboard": {
          "en": "",
          "ar": ""
        },
        "responsibilities": {
          "en": "Interface design\nFront-end build in JavaScript and CSS\nResponsive layout\nDeployment",
          "ar": "تصميم الواجهة\nبناء الواجهة بـ JavaScript و CSS\nتصميم متجاوب\nالنشر"
        },
        "results": {
          "en": "Live on Cloudflare as a static site that works on phones and desktops.",
          "ar": "المشروع منشور على Cloudflare كموقع ثابت يعمل على الموبايل والكمبيوتر."
        }
      },
      {
        "id": "prj-sira",
        "order": 19,
        "status": "published",
        "updatedAt": "2026-12-30T12:00:00.000Z",
        "slug": "sira-jewelry",
        "title": {
          "en": "SIRA — 3D Jewelry Store Concept",
          "ar": "سيرا — تصور متجر مجوهرات ثلاثي الأبعاد"
        },
        "summary": {
          "en": "A motion study of a jewelry storefront: a real-time 3D serpent turns into a gold cuff on the wrist as you scroll. Checkout is a preview only.",
          "ar": "تجربة حركة لمتجر مجوهرات: ثعبان ثلاثي الأبعاد يتحول مع التمرير إلى إسورة ذهبية على المعصم. الدفع للمعاينة فقط."
        },
        "category": "e-commerce",
        "image": "/images/projects/sira/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/sira/reveal.webp",
            "caption": {
              "en": "Scrolling turns the serpent to gold",
              "ar": "التمرير يحوّل الثعبان إلى ذهب"
            }
          },
          {
            "src": "/images/projects/sira/wrist.webp",
            "caption": {
              "en": "The cuff closing on the wrist",
              "ar": "الإسورة وهي تلتف على المعصم"
            }
          },
          {
            "src": "/images/projects/sira/collection.webp",
            "caption": {
              "en": "The collection grid",
              "ar": "صفحة المجموعة"
            }
          },
          {
            "src": "/images/projects/sira/product.webp",
            "caption": {
              "en": "Product page with metal, stone and size options",
              "ar": "صفحة المنتج واختيار المعدن والحجر والمقاس"
            }
          },
          {
            "src": "/images/projects/sira/checkout.webp",
            "caption": {
              "en": "Checkout preview",
              "ar": "معاينة صفحة الدفع"
            }
          },
          {
            "src": "/images/projects/sira/mobile.webp",
            "caption": {
              "en": "On phones",
              "ar": "على الموبايل"
            }
          }
        ],
        "stack": "JavaScript, Three.js, WebGL, Vite, Cloudflare Workers",
        "liveUrl": "https://sira.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": false,
        "projectStatus": "completed",
        "year": "2026",
        "role": {
          "en": "Design study and front-end development",
          "ar": "دراسة التصميم وتطوير الواجهة"
        },
        "client": {
          "en": "Self-initiated concept",
          "ar": "مشروع مفاهيمي ذاتي"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "SIRA is a self-initiated study that recreates the design and motion of a reference video as a working storefront with a fictional jewelry brand.",
          "ar": "سيرا تجربة ذاتية لإعادة تنفيذ تصميم وحركة فيديو مرجعي كمتجر يعمل بالفعل، لعلامة مجوهرات خيالية."
        },
        "challenge": {
          "en": "Keep one 3D object continuous across the scroll story and page transitions, on both phones and desktops.",
          "ar": "الحفاظ على عنصر ثلاثي الأبعاد واحد متصل عبر قصة التمرير والانتقال بين الصفحات، على الموبايل والكمبيوتر."
        },
        "solution": {
          "en": "One persistent WebGL canvas behind hash routes, with the serpent posed by scroll position and re-framed for each page.",
          "ar": "لوحة WebGL واحدة ثابتة خلف كل الصفحات، ووضعية الثعبان مرتبطة بموضع التمرير ويُعاد ضبطها لكل صفحة."
        },
        "features": {
          "en": "Scroll-driven 3D reveal\nGemstone and metal switching\nRotatable product viewer\nBag and checkout preview\nReduced-motion support",
          "ar": "كشف ثلاثي الأبعاد مع التمرير\nتبديل الأحجار والمعادن\nعارض منتج قابل للدوران\nحقيبة ومعاينة دفع\nدعم تقليل الحركة"
        },
        "dashboard": {
          "en": "",
          "ar": ""
        },
        "responsibilities": {
          "en": "Interface recreation\n3D scene and motion\nResponsive layout\nDeployment",
          "ar": "إعادة بناء الواجهة\nالمشهد ثلاثي الأبعاد والحركة\nتصميم متجاوب\nالنشر"
        },
        "results": {
          "en": "Live on Cloudflare and usable on phones and desktops. No payment or order is processed.",
          "ar": "منشور على Cloudflare ويعمل على الموبايل والكمبيوتر. لا تتم أي عملية دفع أو طلب."
        }
      },
      {
        "id": "prj-mabel",
        "order": 20,
        "status": "published",
        "updatedAt": "2027-01-01T12:00:00.000Z",
        "slug": "mabel-bridal",
        "title": {
          "en": "Mabel — Bridal Boutique Concept",
          "ar": "مابل — تصور متجر فساتين زفاف"
        },
        "summary": {
          "en": "A bridal storefront told through scroll: a butterfly that changes colour leads a swarm into the gown collection. The bag is a demo with no orders or payment.",
          "ar": "متجر فساتين زفاف يُروى بالتمرير: فراشة يتغير لونها تقود سربًا إلى مجموعة الفساتين. الحقيبة تجريبية بدون طلبات أو دفع."
        },
        "category": "e-commerce",
        "image": "/images/projects/mabel/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/mabel/swarm.webp",
            "caption": {
              "en": "The butterfly swarm follows the scroll",
              "ar": "سرب الفراشات يتحرك مع التمرير"
            }
          },
          {
            "src": "/images/projects/mabel/bride.webp",
            "caption": {
              "en": "The scroll film introducing the collection",
              "ar": "الفيلم المتحرك بالتمرير قبل المجموعة"
            }
          },
          {
            "src": "/images/projects/mabel/collection.webp",
            "caption": {
              "en": "The gown collection",
              "ar": "مجموعة الفساتين"
            }
          },
          {
            "src": "/images/projects/mabel/dress.webp",
            "caption": {
              "en": "Dress page with photos and size choice",
              "ar": "صفحة الفستان بالصور واختيار المقاس"
            }
          },
          {
            "src": "/images/projects/mabel/mobile.webp",
            "caption": {
              "en": "On phones",
              "ar": "على الموبايل"
            }
          }
        ],
        "stack": "JavaScript, Canvas, Vite, Cloudflare Workers",
        "liveUrl": "https://mabel.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": false,
        "projectStatus": "completed",
        "year": "2026",
        "role": {
          "en": "Design study and front-end development",
          "ar": "دراسة التصميم وتطوير الواجهة"
        },
        "client": {
          "en": "Self-initiated concept",
          "ar": "مشروع مفاهيمي ذاتي"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "Mabel is a self-initiated study that recreates the design and motion of a reference video as a working storefront for a fictional bridal boutique. The photographs are free Unsplash images.",
          "ar": "مابل تجربة ذاتية لإعادة تنفيذ تصميم وحركة فيديو مرجعي كمتجر يعمل بالفعل، لبوتيك زفاف خيالي. الصور مجانية من Unsplash."
        },
        "challenge": {
          "en": "Keep the scroll film and the butterfly swarm smooth and correctly sized while moving between pages, on phones and desktops.",
          "ar": "الحفاظ على سلاسة فيلم التمرير وسرب الفراشات ومقاسه الصحيح أثناء التنقل بين الصفحات، على الموبايل والكمبيوتر."
        },
        "solution": {
          "en": "A canvas swarm driven by scroll position, hash routes with view transitions, and a still version when reduced motion is on.",
          "ar": "سرب مرسوم على Canvas ومرتبط بموضع التمرير، وتنقل بين الصفحات بانتقالات سلسة، ونسخة ثابتة عند تقليل الحركة."
        },
        "features": {
          "en": "Scroll-driven film with butterfly swarm\nButterfly colour swatches\nGown collection and dress pages\nDemo bag with size choice\nReduced-motion support",
          "ar": "فيلم مرتبط بالتمرير مع سرب فراشات\nتغيير لون الفراشة\nمجموعة الفساتين وصفحة لكل فستان\nحقيبة تجريبية مع اختيار المقاس\nدعم تقليل الحركة"
        },
        "dashboard": {
          "en": "",
          "ar": ""
        },
        "responsibilities": {
          "en": "Interface recreation\nMotion and canvas animation\nResponsive layout\nDeployment",
          "ar": "إعادة بناء الواجهة\nالحركة ورسوم Canvas\nتصميم متجاوب\nالنشر"
        },
        "results": {
          "en": "Live on Cloudflare and usable on phones and desktops. No payment or order is processed.",
          "ar": "منشور على Cloudflare ويعمل على الموبايل والكمبيوتر. لا تتم أي عملية دفع أو طلب."
        }
      },
      {
        "id": "prj-rahal",
        "order": 21,
        "status": "published",
        "updatedAt": "2027-01-01T20:00:00.000Z",
        "slug": "rahal-desert-resort",
        "title": {
          "en": "Rahal — Desert Resort Concept",
          "ar": "رحال — تصور موقع منتجع صحراوي"
        },
        "summary": {
          "en": "A desert resort site you walk through: scroll moves along the valley, a crack opens in the rock, and one switch turns day into night.",
          "ar": "موقع منتجع صحراوي تتمشى داخله: التمرير يحركك في الوادي، وشق في الصخر ينفتح، وزر واحد يقلب النهار ليلاً."
        },
        "category": "web-apps",
        "image": "/images/projects/rahal/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/rahal/cover.webp",
            "caption": {
              "en": "The valley by day",
              "ar": "الوادي نهاراً"
            }
          },
          {
            "src": "/images/projects/rahal/night.webp",
            "caption": {
              "en": "The same view at night",
              "ar": "المشهد نفسه ليلاً"
            }
          },
          {
            "src": "/images/projects/rahal/crack.webp",
            "caption": {
              "en": "The rock opens onto a room",
              "ar": "الصخر ينفتح على غرفة"
            }
          },
          {
            "src": "/images/projects/rahal/rooms.webp",
            "caption": {
              "en": "Rooms, the last stop of the walk",
              "ar": "الغرف، آخر محطة في الجولة"
            }
          },
          {
            "src": "/images/projects/rahal/room.webp",
            "caption": {
              "en": "Room page",
              "ar": "صفحة الغرفة"
            }
          },
          {
            "src": "/images/projects/rahal/english.webp",
            "caption": {
              "en": "English version",
              "ar": "النسخة الإنجليزية"
            }
          },
          {
            "src": "/images/projects/rahal/mobile.webp",
            "caption": {
              "en": "On a phone",
              "ar": "على الموبايل"
            }
          }
        ],
        "stack": "HTML, CSS, JavaScript, Cloudflare Workers",
        "liveUrl": "https://rahal.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": false,
        "projectStatus": "completed",
        "year": "2026",
        "role": {
          "en": "Design and front-end development",
          "ar": "التصميم وتطوير الواجهة"
        },
        "client": {
          "en": "Self-initiated concept",
          "ar": "مشروع مفاهيمي ذاتي"
        },
        "timeline": {
          "en": "Concept build",
          "ar": "بناء تصوري"
        },
        "overview": {
          "en": "Rahal is a fictional desert resort built as a design concept. Photos are from Unsplash and the villas are drawn. The booking form is a demo: nothing is sent or stored.",
          "ar": "رحال منتجع صحراوي خيالي نُفذ كتصور تصميمي. الصور من Unsplash والفلل مرسومة. نموذج الحجز تجريبي: لا يُرسل ولا يُحفظ أي شيء."
        },
        "challenge": {
          "en": "Give a small resort site a sense of place without video, 3D or heavy libraries.",
          "ar": "إعطاء موقع منتجع صغير إحساساً بالمكان بدون فيديو أو 3D أو مكتبات ثقيلة."
        },
        "solution": {
          "en": "Layered scenes driven by scroll in plain CSS and JavaScript, with a calm static layout for reduced motion.",
          "ar": "مشاهد متعددة الطبقات يحركها التمرير بـ CSS و JavaScript فقط، مع تخطيط ثابت هادئ لمن يقلل الحركة."
        },
        "features": {
          "en": "Horizontal walk through the valley\nRock crack that reveals a room\nDay and night views\nArabic and English\nDemo booking summary",
          "ar": "جولة أفقية في الوادي\nشق صخري يكشف غرفة\nوضعا النهار والليل\nعربي وإنجليزي\nملخص حجز تجريبي"
        },
        "dashboard": {
          "en": "No dashboard: a static site.",
          "ar": "لا توجد لوحة تحكم: موقع ثابت."
        },
        "responsibilities": {
          "en": "Art direction, drawn scenes, front-end code, deployment.",
          "ar": "الإخراج البصري، رسم المشاهد، كود الواجهة، النشر."
        },
        "results": {
          "en": "Live in Arabic and English, on phone and desktop.",
          "ar": "منشور بالعربي والإنجليزي، على الموبايل والكمبيوتر."
        }
      },
      {
        "id": "prj-abaya",
        "order": 22,
        "status": "published",
        "updatedAt": "2027-01-02T12:00:00.000Z",
        "slug": "abaya",
        "title": {
          "en": "Abaya — Three-Piece Look Store Concept",
          "ar": "عباية — تصور متجر أطقم عبايات"
        },
        "summary": {
          "en": "A store concept where every abaya comes with its dress and sheila. Recreated from a reference video; the bag is a demo with no orders or payment.",
          "ar": "تصور متجر تأتي فيه كل عباية بفستانها وشيلتها. أعيد بناؤه من فيديو مرجعي، والحقيبة تجريبية بدون طلبات أو دفع."
        },
        "category": "e-commerce",
        "image": "/images/projects/abaya/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/abaya/look.webp",
            "caption": {
              "en": "One look and its three pieces",
              "ar": "طقم واحد وقطعه الثلاث"
            }
          },
          {
            "src": "/images/projects/abaya/mannequin.webp",
            "caption": {
              "en": "The same look on a mannequin",
              "ar": "الطقم نفسه على مانيكان"
            }
          },
          {
            "src": "/images/projects/abaya/bag.webp",
            "caption": {
              "en": "The demo bag after adding a full look",
              "ar": "الحقيبة التجريبية بعد إضافة طقم كامل"
            }
          },
          {
            "src": "/images/projects/abaya/mobile.webp",
            "caption": {
              "en": "The store on a phone",
              "ar": "المتجر على الموبايل"
            }
          }
        ],
        "stack": "HTML, CSS, JavaScript, Cloudflare Workers",
        "liveUrl": "https://abaya.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": false,
        "projectStatus": "completed",
        "year": "2027",
        "role": {
          "en": "Design study and front-end development",
          "ar": "دراسة التصميم وتطوير الواجهة"
        },
        "client": {
          "en": "Self-initiated concept",
          "ar": "مشروع مفاهيمي ذاتي"
        },
        "timeline": {
          "en": "",
          "ar": ""
        },
        "overview": {
          "en": "Abaya is an Arabic right-to-left store concept built around six complete looks: an abaya, a dress and a sheila sold together or piece by piece.",
          "ar": "عباية تصور متجر عربي مبني على ستة أطقم كاملة: عباية وفستان وشيلة، تُشترى معًا أو قطعة قطعة."
        },
        "challenge": {
          "en": "Show a three-piece look as one outfit while each piece keeps its own size and price.",
          "ar": "عرض الطقم كقطعة واحدة متناسقة مع احتفاظ كل قطعة بمقاسها وسعرها."
        },
        "solution": {
          "en": "A look carousel with a floating view and a mannequin view sits beside the three pieces, with per-piece sizes and one button for the full look.",
          "ar": "عارض أطقم بوضعين، طافية وعلى مانيكان، بجانب القطع الثلاث بمقاس لكل قطعة وزر واحد للطقم كاملًا."
        },
        "features": {
          "en": "Six looks with floating and mannequin views\nPer-piece sizes and prices\nAdd one piece or the full look\nFull clothing rail with a closer view\nDemo bag saved in the browser\nOpening curtain that respects reduced motion",
          "ar": "ستة أطقم بعرض طافٍ وعلى مانيكان\nمقاس وسعر لكل قطعة\nإضافة قطعة أو الطقم كاملًا\nعلّاقة بكل القطع مع تكبير للقطعة\nحقيبة تجريبية محفوظة في المتصفح\nستارة افتتاحية تحترم تقليل الحركة"
        },
        "dashboard": {
          "en": "",
          "ar": ""
        },
        "responsibilities": {
          "en": "Interface design\nFront-end development\nResponsive right-to-left layout\nDeployment",
          "ar": "تصميم الواجهة\nتطوير الواجهة الأمامية\nتخطيط متجاوب من اليمين لليسار\nالنشر"
        },
        "results": {
          "en": "A live concept that works on mobile and desktop.",
          "ar": "تصور منشور يعمل على الموبايل والكمبيوتر."
        }
      },
      {
        "id": "prj-rjd",
        "order": 23,
        "status": "published",
        "updatedAt": "2027-01-02T13:00:00.000Z",
        "slug": "rjd-desert-train",
        "title": {
          "en": "RJD — Desert Train Booking Concept",
          "ar": "RJD — تصور حجز قطار صحراوي"
        },
        "summary": {
          "en": "A 3D seat booking concept for a desert sleeper train: pick a class and a seat, look out of your window, and get a demo ticket.",
          "ar": "تصور ثلاثي الأبعاد لحجز مقاعد قطار نوم صحراوي: اختر الدرجة والكرسي، وانظر من نافذتك، واستلم تذكرة تجريبية."
        },
        "category": "web-apps",
        "image": "/images/projects/rjd/cover-v2.webp",
        "gallery": [
          {
            "src": "/images/projects/rjd/cover-v2.webp",
            "caption": {
              "en": "Choosing a class beside the train",
              "ar": "اختيار الدرجة بجانب القطار"
            }
          },
          {
            "src": "/images/projects/rjd/seats-v2.webp",
            "caption": {
              "en": "Economy seat map",
              "ar": "خريطة مقاعد الدرجة الاقتصادية"
            }
          },
          {
            "src": "/images/projects/rjd/inside-v2.webp",
            "caption": {
              "en": "The view from the chosen seat",
              "ar": "المنظر من الكرسي المختار"
            }
          },
          {
            "src": "/images/projects/rjd/premium-v2.webp",
            "caption": {
              "en": "The view from a Premium armchair",
              "ar": "المنظر من مقعد الدرجة المميزة"
            }
          },
          {
            "src": "/images/projects/rjd/royal-v2.webp",
            "caption": {
              "en": "Royal Suite window",
              "ar": "نافذة الجناح الملكي"
            }
          },
          {
            "src": "/images/projects/rjd/ticket-v2.webp",
            "caption": {
              "en": "Demo ticket",
              "ar": "التذكرة التجريبية"
            }
          },
          {
            "src": "/images/projects/rjd/home-ar-v2.webp",
            "caption": {
              "en": "Arabic version, premium carriage",
              "ar": "النسخة العربية، العربة المميزة"
            }
          },
          {
            "src": "/images/projects/rjd/mobile-v2.webp",
            "caption": {
              "en": "On a phone",
              "ar": "على الموبايل"
            }
          }
        ],
        "stack": "Three.js, Vite, JavaScript, Cloudflare Workers",
        "liveUrl": "https://rjd.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": false,
        "projectStatus": "completed",
        "year": "2027",
        "role": {
          "en": "Design and front-end development",
          "ar": "التصميم وتطوير الواجهة"
        },
        "client": {
          "en": "Self-initiated concept",
          "ar": "مشروع مفاهيمي ذاتي"
        },
        "timeline": {
          "en": "Concept build",
          "ar": "بناء تصوري"
        },
        "overview": {
          "en": "RJD is a fictional desert train built as a concept demo. There are no real trains or payments, prices are made up, and the ticket is not valid for travel.",
          "ar": "RJD قطار صحراوي خيالي نُفذ كعرض تصوري. لا توجد قطارات ولا مدفوعات حقيقية، والأسعار افتراضية، والتذكرة لا تصلح للسفر."
        },
        "challenge": {
          "en": "Let a visitor understand what each class and seat is like before choosing, without a plain form and seat grid.",
          "ar": "أن يفهم الزائر شكل كل درجة وكل كرسي قبل الاختيار، بدلاً من نموذج تقليدي وشبكة مقاعد."
        },
        "solution": {
          "en": "A real-time 3D scene: the camera flies over the train, steps into the carriage, lets you pick a seat on the model and look around from it.",
          "ar": "مشهد ثلاثي الأبعاد لحظي: الكاميرا تحلق فوق القطار، وتدخل العربة، فتختار الكرسي من المجسم وتنظر حولك من مكانه."
        },
        "features": {
          "en": "Three classes: Economy, Premium and Royal Suite\nSeat picking inside the 3D carriage\nLook around from your seat\nDemo ticket with the view from the seat\nMotion toggle for a calmer experience\nArabic and English",
          "ar": "ثلاث درجات: اقتصادية ومميزة وجناح ملكي\nاختيار الكرسي داخل العربة ثلاثية الأبعاد\nالنظر حولك من كرسيك\nتذكرة تجريبية بصورة المنظر من الكرسي\nزر للحركة لتجربة أهدأ\nعربي وإنجليزي"
        },
        "dashboard": {
          "en": "No dashboard: a static site.",
          "ar": "لا توجد لوحة تحكم: موقع ثابت."
        },
        "responsibilities": {
          "en": "Art direction, 3D scene, front-end code, deployment.",
          "ar": "الإخراج البصري، المشهد ثلاثي الأبعاد، كود الواجهة، النشر."
        },
        "results": {
          "en": "Live in Arabic and English, on phone and desktop.",
          "ar": "منشور بالعربي والإنجليزي، على الموبايل والكمبيوتر."
        }
      },
      {
        "id": "prj-sola",
        "order": 24,
        "status": "published",
        "updatedAt": "2027-01-02T09:00:00.000Z",
        "slug": "sola",
        "title": {
          "en": "Sola — Beauty Store Concept",
          "ar": "صولا — تصور متجر تجميل"
        },
        "summary": {
          "en": "A beauty store concept where you pick a polish shade and see it on a hand before adding it to the bag.",
          "ar": "تصور متجر تجميل تختار فيه درجة طلاء الأظافر وتراها على يد قبل إضافتها إلى الحقيبة."
        },
        "category": "e-commerce",
        "image": "/images/projects/sola/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/sola/cover.webp",
            "caption": {
              "en": "The shade picker with the hand",
              "ar": "اختيار الدرجة مع اليد"
            }
          },
          {
            "src": "/images/projects/sola/hand.webp",
            "caption": {
              "en": "Shades shown on a hand",
              "ar": "الدرجات معروضة على اليد"
            }
          },
          {
            "src": "/images/projects/sola/collection.webp",
            "caption": {
              "en": "The nail polish collection",
              "ar": "مجموعة طلاء الأظافر"
            }
          },
          {
            "src": "/images/projects/sola/lips.webp",
            "caption": {
              "en": "Lips, cheeks and brows",
              "ar": "الشفاه والخدود والحواجب"
            }
          },
          {
            "src": "/images/projects/sola/mobile.webp",
            "caption": {
              "en": "On a phone",
              "ar": "على الموبايل"
            }
          }
        ],
        "stack": "HTML, CSS, JavaScript, Cloudflare Workers",
        "liveUrl": "https://sola.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": false,
        "projectStatus": "completed",
        "year": "2027",
        "role": {
          "en": "Design and front-end development",
          "ar": "التصميم وتطوير الواجهة"
        },
        "client": {
          "en": "Self-initiated concept",
          "ar": "مشروع مفاهيمي ذاتي"
        },
        "timeline": {
          "en": "Concept build",
          "ar": "بناء تصوري"
        },
        "overview": {
          "en": "Sola is a fictional beauty brand built as a concept store. Nothing is sold, and prices and figures are samples.",
          "ar": "صولا علامة تجميل خيالية نُفذت كمتجر تصوري. لا يوجد بيع، والأسعار والأرقام افتراضية."
        },
        "challenge": {
          "en": "A bottle photo does not tell a shopper how a colour will look on a hand.",
          "ar": "صورة الزجاجة وحدها لا تُظهر للمشتري شكل اللون على اليد."
        },
        "solution": {
          "en": "Picking a shade repaints the nails and the whole backdrop, and each card can switch from the bottle to the hand.",
          "ar": "اختيار الدرجة يلوّن الأظافر والخلفية كلها، وكل بطاقة تتحول من صورة الزجاجة إلى اليد."
        },
        "features": {
          "en": "Six polish shades previewed on a hand\nClose-up view of the hand\nLip gloss, blush and brow gel collection\nBag counter that survives a reload\nKeyboard and touch friendly\nResponsive layout",
          "ar": "ست درجات طلاء تُعاين على اليد\nعرض مقرّب لليد\nمجموعة ملمع شفاه وأحمر خدود وجل حواجب\nعداد حقيبة يبقى بعد إعادة التحميل\nيعمل بلوحة المفاتيح واللمس\nتصميم متجاوب"
        },
        "dashboard": {
          "en": "No dashboard: a static site.",
          "ar": "لا توجد لوحة تحكم: موقع ثابت."
        },
        "responsibilities": {
          "en": "Design, front-end code, deployment. Hand photography from Pexels.",
          "ar": "التصميم، كود الواجهة، النشر. صور اليد من Pexels."
        },
        "results": {
          "en": "Live and working on phone and desktop.",
          "ar": "منشور ويعمل على الموبايل والكمبيوتر."
        }
      },
      {
        "id": "prj-virtual-showroom",
        "order": 25,
        "status": "published",
        "updatedAt": "2027-01-02T18:00:00.000Z",
        "slug": "virtual-showroom",
        "title": {
          "en": "Virtual Showroom — Unofficial Nike Concept",
          "ar": "صالة عرض افتراضية — تصور غير رسمي لـ Nike"
        },
        "summary": {
          "en": "An unofficial 3D showroom concept where you walk between store sections and open any product. Not affiliated with Nike.",
          "ar": "تصور غير رسمي لصالة عرض ثلاثية الأبعاد تتنقل بين أقسامها وتفتح أي منتج. لا علاقة له بشركة Nike."
        },
        "category": "e-commerce",
        "image": "/images/projects/virtual-showroom/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/virtual-showroom/cover.webp",
            "caption": {
              "en": "The showroom entrance",
              "ar": "مدخل صالة العرض"
            }
          },
          {
            "src": "/images/projects/virtual-showroom/clothing.webp",
            "caption": {
              "en": "Clothing section",
              "ar": "قسم الملابس"
            }
          },
          {
            "src": "/images/projects/virtual-showroom/shoes.webp",
            "caption": {
              "en": "Shoes section",
              "ar": "قسم الأحذية"
            }
          },
          {
            "src": "/images/projects/virtual-showroom/caps.webp",
            "caption": {
              "en": "Caps wall",
              "ar": "حائط الكابات"
            }
          },
          {
            "src": "/images/projects/virtual-showroom/bags.webp",
            "caption": {
              "en": "Bags section",
              "ar": "قسم الحقائب"
            }
          },
          {
            "src": "/images/projects/virtual-showroom/product.webp",
            "caption": {
              "en": "Product view",
              "ar": "صفحة المنتج"
            }
          },
          {
            "src": "/images/projects/virtual-showroom/mobile.webp",
            "caption": {
              "en": "On a phone",
              "ar": "على الموبايل"
            }
          }
        ],
        "stack": "Three.js, JavaScript, Vite, Cloudflare Workers",
        "liveUrl": "https://virtual-showroom-concept.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": false,
        "projectStatus": "completed",
        "year": "2027",
        "role": {
          "en": "Design and front-end development",
          "ar": "التصميم وتطوير الواجهة"
        },
        "client": {
          "en": "Self-initiated concept",
          "ar": "مشروع مفاهيمي ذاتي"
        },
        "timeline": {
          "en": "Concept build",
          "ar": "بناء تصوري"
        },
        "overview": {
          "en": "A concept showroom built in the browser with 36 products in four sections. It is unofficial and not affiliated with or endorsed by Nike; the name, logo and product photos belong to their owner. Nothing is sold and no payment is taken.",
          "ar": "صالة عرض تصورية داخل المتصفح تضم 36 منتجًا في أربعة أقسام. المشروع غير رسمي ولا علاقة له بشركة Nike ولا يحظى بموافقتها، والاسم والشعار وصور المنتجات ملك لأصحابها. لا يوجد بيع أو دفع."
        },
        "challenge": {
          "en": "A flat product grid does not feel like walking through a store.",
          "ar": "شبكة المنتجات المسطحة لا تعطي إحساس التجول داخل متجر."
        },
        "solution": {
          "en": "A 3D room with a wall for each section, where picking a product opens it with sizes and a view you can drag to turn.",
          "ar": "غرفة ثلاثية الأبعاد بها حائط لكل قسم، واختيار المنتج يفتحه مع المقاسات وعرض يمكن سحبه لتدويره."
        },
        "features": {
          "en": "3D showroom with clothing, caps, bags and shoes\nProduct view with sizes\nDrag to turn the product\nShopping cart without payment\nDirect link to each section and product",
          "ar": "صالة ثلاثية الأبعاد للملابس والكابات والحقائب والأحذية\nعرض المنتج مع المقاسات\nالسحب لتدوير المنتج\nسلة تسوق بدون دفع\nرابط مباشر لكل قسم ومنتج"
        },
        "dashboard": {
          "en": "No dashboard: a static site.",
          "ar": "لا توجد لوحة تحكم: موقع ثابت."
        },
        "responsibilities": {
          "en": "Design, front-end code, deployment.",
          "ar": "التصميم، كود الواجهة، النشر."
        },
        "results": {
          "en": "Live and working on phone and desktop.",
          "ar": "منشور ويعمل على الموبايل والكمبيوتر."
        }
      },
      {
        "id": "prj-lamaa",
        "order": 26,
        "status": "published",
        "updatedAt": "2027-01-02T20:00:00.000Z",
        "slug": "lamaa",
        "title": {
          "en": "Lamaa — Car Detailing Concept",
          "ar": "لمعة — تصور لمغسلة وتلميع سيارات"
        },
        "summary": {
          "en": "A scroll-driven Arabic landing page where a dusty car gets washed, polished and handed back as you scroll.",
          "ar": "صفحة هبوط عربية تتحرك مع التمرير: سيارة متربة تُغسل وتُلمَّع ثم تُسلَّم أمامك."
        },
        "category": "websites",
        "image": "/images/projects/lamaa/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/lamaa/cover.webp",
            "caption": {
              "en": "The car before washing",
              "ar": "السيارة قبل الغسيل"
            }
          },
          {
            "src": "/images/projects/lamaa/wash.webp",
            "caption": {
              "en": "The water wipe",
              "ar": "مسحة الغسيل"
            }
          },
          {
            "src": "/images/projects/lamaa/detail.webp",
            "caption": {
              "en": "Close-up inspection",
              "ar": "فحص التفاصيل عن قرب"
            }
          },
          {
            "src": "/images/projects/lamaa/polish.webp",
            "caption": {
              "en": "The polishing stage",
              "ar": "مرحلة التلميع"
            }
          },
          {
            "src": "/images/projects/lamaa/handover.webp",
            "caption": {
              "en": "Handover shot",
              "ar": "لقطة الاستلام"
            }
          },
          {
            "src": "/images/projects/lamaa/mobile.webp",
            "caption": {
              "en": "Phone screens",
              "ar": "على الموبايل"
            }
          }
        ],
        "stack": "HTML, CSS, JavaScript, Cloudflare Workers",
        "liveUrl": "https://lamaa.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": false,
        "projectStatus": "completed",
        "year": "2027",
        "role": {
          "en": "Design and front-end development",
          "ar": "التصميم وتطوير الواجهة"
        },
        "client": {
          "en": "Self-initiated concept",
          "ar": "مشروع مفاهيمي ذاتي"
        },
        "timeline": {
          "en": "Concept build",
          "ar": "بناء تصوري"
        },
        "overview": {
          "en": "A concept site in Arabic for a fictional car detailing studio. Prices are sample values, and the booking form is a demo: nothing is sent or stored.",
          "ar": "موقع تصوري بالعربية لمغسلة وتلميع سيارات خيالية. الأسعار للعرض، ونموذج الحجز تجريبي: لا يُرسَل ولا يُحفَظ أي شيء."
        },
        "challenge": {
          "en": "Show the difference a detailing job makes without long text or a wall of service cards.",
          "ar": "إظهار الفرق الذي يصنعه الغسيل والتلميع دون نص طويل أو صفوف من كروت الخدمات."
        },
        "solution": {
          "en": "One scroll-driven film: a water wipe, a close-up, a polishing pass and the handover, ending in the booking panel.",
          "ar": "فيلم واحد يتحرك مع التمرير: مسحة ماء، اقتراب من التفاصيل، تلميع، ثم الاستلام وبعده لوحة الحجز."
        },
        "features": {
          "en": "Scroll-driven wash reveal\nStage navigation\nDemo booking panel\nRight-to-left Arabic layout\nReduced-motion support",
          "ar": "كشف الغسيل مع التمرير\nتنقل بين المراحل\nلوحة حجز تجريبية\nواجهة عربية من اليمين لليسار\nمراعاة تقليل الحركة"
        },
        "dashboard": {
          "en": "No dashboard: a static site.",
          "ar": "لا توجد لوحة تحكم: موقع ثابت."
        },
        "responsibilities": {
          "en": "Design, front-end code, deployment.",
          "ar": "التصميم، كود الواجهة، النشر."
        },
        "results": {
          "en": "Live and working on phone and desktop.",
          "ar": "منشور ويعمل على الموبايل والكمبيوتر."
        }
      },
      {
        "id": "prj-orvit",
        "order": 28,
        "status": "published",
        "updatedAt": "2027-01-02T18:17:40.328Z",
        "slug": "orvit",
        "title": {
          "en": "ORVIT — Shop the Look Concept",
          "ar": "ORVIT — تصور متجر «اشترِ الإطلالة»"
        },
        "summary": {
          "en": "A self-initiated fashion store concept where the model changes outfits and each look can be bought piece by piece. Inspired by an Instagram reel for the brand ORBIT; not affiliated.",
          "ar": "تصور ذاتي لمتجر أزياء يتبدل فيه لبس العارض وتشتري الإطلالة قطعة قطعة. مستوحى من فيديو على إنستجرام لعلامة ORBIT، ولا توجد أي علاقة بها."
        },
        "category": "e-commerce",
        "image": "/images/projects/orvit/cover.webp",
        "gallery": [
          {
            "src": "/images/projects/orvit/cover.webp",
            "caption": {
              "en": "The shop the look stage",
              "ar": "واجهة «اشترِ الإطلالة»"
            }
          },
          {
            "src": "/images/projects/orvit/look.webp",
            "caption": {
              "en": "Switching to another look",
              "ar": "التبديل إلى إطلالة أخرى"
            }
          },
          {
            "src": "/images/projects/orvit/night.webp",
            "caption": {
              "en": "A third outfit",
              "ar": "إطلالة ثالثة"
            }
          },
          {
            "src": "/images/projects/orvit/bag.webp",
            "caption": {
              "en": "The bag with the full look",
              "ar": "الحقيبة بعد إضافة الإطلالة كاملة"
            }
          },
          {
            "src": "/images/projects/orvit/mobile.webp",
            "caption": {
              "en": "On a phone",
              "ar": "على الموبايل"
            }
          }
        ],
        "stack": "HTML, CSS, JavaScript, Cloudflare Workers",
        "liveUrl": "https://orvit.mohamedselim.workers.dev",
        "githubUrl": "",
        "featured": false,
        "projectStatus": "completed",
        "year": "2027",
        "role": {
          "en": "Design and front-end development",
          "ar": "التصميم وتطوير الواجهة"
        },
        "client": {
          "en": "Self-initiated concept",
          "ar": "مشروع مفاهيمي ذاتي"
        },
        "timeline": {
          "en": "Concept build",
          "ar": "بناء تصوري"
        },
        "overview": {
          "en": "A demo fashion store built around five looks. It is not client work, takes no orders or payments, and its layout and interaction are inspired by an Instagram reel for the brand ORBIT, with no affiliation.",
          "ar": "متجر أزياء تجريبي مبني حول خمس إطلالات. ليس عملًا لعميل، ولا يستقبل طلبات أو مدفوعات، وتخطيطه وتفاعله مستوحيان من فيديو على إنستجرام لعلامة ORBIT دون أي ارتباط بها."
        },
        "challenge": {
          "en": "A product grid shows items alone, not how they work together as an outfit.",
          "ar": "شبكة المنتجات تعرض القطع منفردة، لا شكلها معًا كإطلالة."
        },
        "solution": {
          "en": "One stage with a model wearing the look, and beside it the pieces with a button to add each one or the whole look.",
          "ar": "منصة واحدة بعارض يرتدي الإطلالة، وبجانبها القطع مع زر لإضافة كل قطعة أو الإطلالة كاملة."
        },
        "features": {
          "en": "Five looks with outfit switching\nAdd one piece or the full look\nBag, saved items and search\nIntro animation\nResponsive on phones",
          "ar": "خمس إطلالات مع تبديل اللبس\nإضافة قطعة أو الإطلالة كاملة\nحقيبة ومحفوظات وبحث\nحركة افتتاحية\nمتجاوب على الموبايل"
        },
        "dashboard": {
          "en": "No dashboard: a static site.",
          "ar": "لا توجد لوحة تحكم: موقع ثابت."
        },
        "responsibilities": {
          "en": "Design, front-end code, deployment.",
          "ar": "التصميم، كود الواجهة، النشر."
        },
        "results": {
          "en": "Live and working on phone and desktop.",
          "ar": "منشور ويعمل على الموبايل والكمبيوتر."
        }
      },
    ],

    services: [
      {
        ...base("svc-web", 1),
        title: l("Web Development", "تطوير المواقع"),
        description: l("Modern, responsive websites built with clean code and best practices.", "مواقع حديثة ومتجاوبة مبنية بكود نظيف وأفضل الممارسات."),
        icon: "monitor",
        features: l(
          "Custom website development\nResponsive, mobile-first design\nPerformance & SEO optimized\nArabic & English (RTL/LTR)",
          "تطوير مواقع مخصصة\nتصميم متجاوب يبدأ بالهاتف\nتحسين الأداء ومحركات البحث\nعربي وإنجليزي (RTL/LTR)",
        ),
      },
      {
        ...base("svc-webapps", 2),
        title: l("Web Applications", "تطبيقات الويب"),
        description: l("Dashboards, SaaS products and internal tools with real business logic.", "لوحات تحكم ومنتجات SaaS وأدوات داخلية بمنطق عمل حقيقي."),
        icon: "app-window",
        features: l(
          "Admin panels & dashboards\nUser accounts & roles\nReal business workflows\nScalable architecture",
          "لوحات تحكم وإدارة\nحسابات مستخدمين وصلاحيات\nمسارات عمل حقيقية\nمعمارية قابلة للتوسع",
        ),
      },
      {
        ...base("svc-ecom", 3),
        title: l("E-commerce Solutions", "حلول المتاجر الإلكترونية"),
        description: l("Online stores with smooth shopping experiences and easy management.", "متاجر إلكترونية بتجربة تسوق سلسة وإدارة سهلة."),
        icon: "shopping-cart",
        features: l(
          "Custom store development\nCart, checkout & order flow\nProducts & inventory management\nPayment or WhatsApp ordering",
          "تطوير متجر مخصص\nسلة ودفع ومسار طلب\nإدارة المنتجات والمخزون\nدفع إلكتروني أو طلب عبر واتساب",
        ),
      },
      {
        ...base("svc-ui", 4),
        title: l("UI Implementation", "تنفيذ الواجهات"),
        description: l("Figma designs turned into responsive pages that match the mockups on phones and desktops.", "تحويل تصاميم Figma إلى صفحات متجاوبة تطابق التصميم على الموبايل والكمبيوتر."),
        icon: "layout-grid",
        features: l(
          "Figma to responsive code\nClean, semantic markup\nAccessible components\nCross-browser compatibility",
          "تحويل Figma إلى كود متجاوب\nكود نظيف ودلالي\nمكوّنات سهلة الوصول\nتوافق مع جميع المتصفحات",
        ),
      },
      {
        ...base("svc-backend", 5),
        title: l("Backend & API Development", "تطوير الأنظمة الخلفية والواجهات البرمجية"),
        description: l("Backends, REST APIs and database design for apps that have to handle real orders and bookings.", "أنظمة خلفية وواجهات REST وتصميم قواعد بيانات لتطبيقات تتعامل مع طلبات وحجوزات حقيقية."),
        icon: "database",
        features: l(
          "RESTful API development\nDatabase design & optimization\nAuthentication & authorization\nSecure, scalable architecture",
          "تطوير واجهات RESTful\nتصميم وتحسين قواعد البيانات\nالمصادقة والتفويض\nمعمارية آمنة وقابلة للتوسع",
        ),
      },
      {
        ...base("svc-maint", 6),
        title: l("Maintenance & Optimization", "الصيانة والتحسين"),
        description: l("Keep your website fast, secure and up to date.", "حافظ على موقعك سريعًا وآمنًا ومحدّثًا."),
        icon: "settings",
        features: l(
          "Bug fixes & feature updates\nPerformance optimization\nSecurity improvements\nOngoing support",
          "إصلاح الأخطاء وإضافة الميزات\nتحسين الأداء\nتحسينات الأمان\nدعم مستمر",
        ),
      },
    ],

    // Starting prices only. Each project is quoted on its real scope.
    packages: [
      {
        ...base("pkg-starter", 1),
        name: l("Starter", "الأساسية"),
        tagline: l("A fast, professional online presence", "حضور احترافي وسريع على الإنترنت"),
        priceFrom: 150,
        popular: false,
        features: l(
          "Landing page or small business site\nResponsive on every device\nArabic, English or both (RTL/LTR)\nContact form & WhatsApp button\nBasic SEO setup",
          "صفحة هبوط أو موقع صغير لنشاطك\nمتجاوب مع كل الأجهزة\nعربي أو إنجليزي أو الاثنين (RTL/LTR)\nنموذج تواصل وزر واتساب\nإعداد أساسي لمحركات البحث",
        ),
      },
      {
        ...base("pkg-business", 2),
        name: l("Business", "الأعمال"),
        tagline: l("A full website you can manage yourself", "موقع متكامل تديره بنفسك"),
        priceFrom: 400,
        popular: true,
        features: l(
          "Multi-page bilingual website\nAdmin dashboard to edit your content\nBooking or inquiry forms\nAdvanced SEO & Google visibility\nDeployment on fast cloud hosting\nPost-launch support",
          "موقع متعدد الصفحات ثنائي اللغة\nلوحة تحكم لتعديل المحتوى بنفسك\nنماذج حجز أو استفسار\nSEO متقدم وظهور في جوجل\nنشر على استضافة سحابية سريعة\nدعم بعد الإطلاق",
        ),
      },
      {
        ...base("pkg-custom", 3),
        name: l("Custom", "حسب الطلب"),
        tagline: l("Stores, booking systems & web apps", "متاجر وأنظمة حجز وتطبيقات ويب"),
        priceFrom: 0,
        popular: false,
        features: l(
          "E-commerce store or booking platform\nDashboards with roles & permissions\nDatabase & API design\nPayments or WhatsApp ordering\nScoped and quoted to your needs",
          "متجر إلكتروني أو منصة حجز\nلوحات تحكم بصلاحيات وأدوار\nتصميم قاعدة بيانات وواجهات API\nدفع إلكتروني أو طلب عبر واتساب\nنطاق وسعر حسب احتياجك",
        ),
      },
    ],

    process: [
      { ...base("prc-1", 1), icon: "message-square", title: l("Discovery", "الاستكشاف"), description: l("We discuss your goals, requirements and vision to understand your needs.", "نناقش أهدافك ومتطلباتك ورؤيتك لفهم احتياجاتك.") },
      { ...base("prc-2", 2), icon: "file-text", title: l("Plan & Design", "التخطيط والتصميم"), description: l("I plan the structure, choose the right technologies and create a roadmap.", "أخطط للهيكل وأختار التقنيات المناسبة وأضع خارطة طريق.") },
      { ...base("prc-3", 3), icon: "code", title: l("Build", "التطوير"), description: l("I develop your solution with clean, efficient and scalable code, sharing progress along the way.", "أطوّر الحل بكود نظيف وفعّال وقابل للتوسع مع مشاركة التقدم أولًا بأول.") },
      { ...base("prc-4", 4), icon: "rocket", title: l("Launch & Support", "الإطلاق والدعم"), description: l("After testing and your review, we launch — and I stay available for support.", "بعد الاختبار ومراجعتك نُطلق المشروع — وأبقى متاحًا للدعم.") },
    ],

    benefits: [
      { ...base("ben-1", 1), icon: "gem", title: l("High-quality code", "كود عالي الجودة"), description: l("Clean, maintainable and future-proof solutions.", "حلول نظيفة وسهلة الصيانة وجاهزة للمستقبل.") },
      { ...base("ben-2", 2), icon: "users", title: l("Clear communication", "تواصل واضح"), description: l("Regular updates and a transparent process.", "تحديثات منتظمة وعملية شفافة.") },
      { ...base("ben-3", 3), icon: "languages", title: l("Truly bilingual", "ثنائي اللغة فعلًا"), description: l("Native Arabic with proper RTL — plus English.", "العربية لغتي الأم مع RTL صحيح — بالإضافة إلى الإنجليزية.") },
      { ...base("ben-4", 4), icon: "layers", title: l("One developer, full stack", "مطوّر واحد لكل الطبقات"), description: l("Frontend, backend and database handled end to end.", "الواجهة الأمامية والخلفية وقاعدة البيانات من البداية للنهاية.") },
    ],

    faqs: [
      { ...base("faq-1", 1), placement: "both", question: l("What technologies do you work with?", "ما التقنيات التي تعمل بها؟"), answer: l("Mainly TypeScript, React and Next.js on the frontend; Node.js and ASP.NET Core on the backend; PostgreSQL and SQLite for data; plus Tailwind CSS, Docker, Git and Cloudflare.", "أساسًا TypeScript وReact وNext.js للواجهة الأمامية، وNode.js وASP.NET Core للخلفية، وPostgreSQL وSQLite للبيانات، إضافة إلى Tailwind CSS وDocker وGit وCloudflare.") },
      { ...base("faq-2", 2), placement: "both", question: l("Can you handle both frontend and backend?", "هل يمكنك العمل على الواجهة الأمامية والخلفية معًا؟"), answer: l("Yes. I build complete products end to end — interface, API, database and deployment.", "نعم. أبني منتجات كاملة من البداية للنهاية — الواجهة والواجهة البرمجية وقاعدة البيانات والنشر.") },
      { ...base("faq-3", 3), placement: "both", question: l("Do you build Arabic (RTL) websites?", "هل تبني مواقع عربية (RTL)؟"), answer: l("Yes. Arabic is my native language, and I build bilingual sites with real right-to-left layouts, not just translated text.", "نعم. العربية لغتي الأم، وأبني مواقع ثنائية اللغة بتخطيط حقيقي من اليمين لليسار وليس مجرد نص مترجم.") },
      { ...base("faq-4", 4), placement: "both", question: l("How do we get started?", "كيف نبدأ؟"), answer: l("Send a project inquiry with your idea, budget and timeline. I'll reply with questions or a proposal and next steps.", "أرسل طلب مشروع يتضمن فكرتك وميزانيتك والمدة المتوقعة، وسأرد عليك بالأسئلة أو بعرض والخطوات التالية.") },
      { ...base("faq-5", 5), placement: "both", question: l("Do you work with international clients?", "هل تعمل مع عملاء من دول أخرى؟"), answer: l("Yes. I work remotely and communicate in Arabic, English or Russian.", "نعم. أعمل عن بُعد وأتواصل بالعربية أو الإنجليزية أو الروسية.") },
      { ...base("faq-6", 6), placement: "services", question: l("Can you work on an existing project?", "هل يمكنك العمل على مشروع قائم؟"), answer: l("Yes — bug fixes, new features, performance improvements or a gradual redesign.", "نعم — إصلاح الأخطاء أو إضافة ميزات جديدة أو تحسين الأداء أو إعادة تصميم تدريجية.") },
      { ...base("faq-7", 7), placement: "contact", question: l("What if I'm not sure about the requirements yet?", "ماذا لو لم أكن متأكدًا من المتطلبات بعد؟"), answer: l("That's normal. We start with a short discovery conversation and shape the scope together.", "هذا طبيعي. نبدأ بمحادثة استكشافية قصيرة ونحدد نطاق العمل معًا.") },
    ],

    journey: [
      { ...base("jr-1", 1), period: "2021 — 2025", icon: "graduation-cap", title: l("BSc, Software Engineering", "بكالوريوس هندسة البرمجيات"), description: l("Ural Federal University. Graduation project “Ryadom” graded 5/5.", "جامعة الأورال الفيدرالية. مشروع التخرج «ريادوم» بتقدير 5/5.") },
      { ...base("jr-2", 2), period: "2023 — 2024", icon: "server", title: l("DevOps professional retraining", "إعادة تأهيل مهني في DevOps"), description: l("252-hour program in virtualization and cloud computing for business.", "برنامج 252 ساعة في المحاكاة الافتراضية والحوسبة السحابية للأعمال.") },
      { ...base("jr-3", 3), period: "2025 — 2028", icon: "brain", title: l("MSc, AI Engineering", "ماجستير هندسة الذكاء الاصطناعي"), description: l("Ural Federal University — in progress.", "جامعة الأورال الفيدرالية — قيد الدراسة.") },
      { ...base("jr-4", 4), period: "", icon: "briefcase", title: l("Freelance Full-Stack Developer", "مطوّر ويب متكامل مستقل"), description: l("Building websites, web apps and stores for clients.", "أبني مواقع وتطبيقات ويب ومتاجر للعملاء.") },
    ],

    certificates: [
      { ...base("crt-1", 1), year: "2024", title: l("DevOps: Virtualization & Cloud Computing for Business", "DevOps: المحاكاة الافتراضية والحوسبة السحابية للأعمال"), issuer: l("Ural Federal University", "جامعة الأورال الفيدرالية"), detail: l("252 hours", "252 ساعة"), url: "" },
      { ...base("crt-2", 2), year: "2023", title: l("Algorithms: Theory and Practice — Methods", "الخوارزميات: النظرية والتطبيق — الأساليب"), issuer: l("Stepik · Computer Science Center", "Stepik · Computer Science Center"), detail: l("80% · With distinction", "80% · بامتياز"), url: "" },
      { ...base("crt-3", 3), year: "2023", title: l("Information Technologies in Environmental Activity", "تقنيات المعلومات في النشاط البيئي"), issuer: l("Peter the Great St. Petersburg Polytechnic University", "جامعة بطرس الأكبر التقنية في سانت بطرسبرغ"), detail: l("108 hours · 82/100", "108 ساعات · 82/100"), url: "" },
      { ...base("crt-4", 4), year: "2023", title: l("Information Technologies and Services", "تقنيات وخدمات المعلومات"), issuer: l("Ural Federal University", "جامعة الأورال الفيدرالية"), detail: l("81/100", "81/100"), url: "" },
    ],

    skills: [
      ["TypeScript", "typescript", "frontend"],
      ["JavaScript", "javascript", "frontend"],
      ["React", "react", "frontend"],
      ["Next.js", "nextdotjs", "frontend"],
      ["Tailwind CSS", "tailwindcss", "frontend"],
      ["HTML5", "html5", "frontend"],
      ["Node.js", "nodedotjs", "backend"],
      ["ASP.NET Core", "dotnet", "backend"],
      ["C#", "csharp", "backend"],
      ["Python", "python", "backend"],
      ["PostgreSQL", "postgresql", "database"],
      ["SQLite", "sqlite", "database"],
      ["Drizzle ORM", "drizzle", "database"],
      ["Docker", "docker", "devops"],
      ["Cloudflare", "cloudflare", "devops"],
      ["Linux", "linux", "devops"],
      ["Git", "git", "devops"],
      ["GitHub", "github", "devops"],
    ].map(([name, icon, group], i) => ({ ...base(`sk-${i + 1}`, i + 1), name, icon, group: group as "frontend" })),

    principles: [
      { ...base("pr-1", 1), icon: "target", title: l("Problem solver", "حلّال مشكلات"), description: l("I turn complex requirements into simple, reliable solutions.", "أحوّل المتطلبات المعقدة إلى حلول بسيطة وموثوقة.") },
      { ...base("pr-2", 2), icon: "rocket", title: l("Continuous learner", "متعلّم باستمرار"), description: l("Currently studying for an MSc in AI Engineering.", "أدرس حاليًا ماجستير هندسة الذكاء الاصطناعي.") },
      { ...base("pr-3", 3), icon: "users", title: l("Client-focused", "أركّز على العميل"), description: l("Clear communication and honest timelines.", "تواصل واضح ومواعيد صادقة.") },
      { ...base("pr-4", 4), icon: "languages", title: l("Arabic · English · Russian", "عربي · إنجليزي · روسي"), description: l("Comfortable working with clients across regions.", "أعمل بسهولة مع عملاء من مناطق مختلفة.") },
    ],

    navigation: [
      { ...base("nav-home", 1), key: "home", href: "/", label: l("Home", "الرئيسية") },
      { ...base("nav-about", 2), key: "about", href: "/about", label: l("About", "من أنا") },
      { ...base("nav-projects", 3), key: "projects", href: "/projects", label: l("Projects", "المشاريع") },
      { ...base("nav-services", 4), key: "services", href: "/services", label: l("Services", "الخدمات") },
      { ...base("nav-pricing", 5), key: "pricing", href: "/pricing", label: l("Pricing", "الأسعار") },
      { ...base("nav-contact", 6), key: "contact", href: "/contact", label: l("Contact", "تواصل") },
    ],

    socials: [
      { ...base("soc-gh", 1), platform: "github", url: "https://github.com/mohamedselimdev", label: "GitHub" },
      { ...base("soc-in", 2), platform: "linkedin", url: "https://www.linkedin.com/in/mohamed-selim-249109239", label: "LinkedIn" },
      { ...base("soc-ig", 3), platform: "instagram", url: "https://www.instagram.com/mohamedselim.dev", label: "Instagram" },
      { ...base("soc-mail", 4), platform: "email", url: "mailto:Mohamedosamaegy1@gmail.com", label: "Email" },
    ],

    media: [
      {
        "id": "m-portrait-cutout",
        "url": "/images/profile/portrait-cutout-v3.webp",
        "name": "portrait-cutout-v3.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-01-01T00:00:00.000Z"
      },
      {
        "id": "m-portrait",
        "url": "/images/profile/portrait-v2.webp",
        "name": "portrait-v2.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-01-01T00:00:00.000Z"
      },
      {
        "id": "m-portrait-street",
        "url": "/images/profile/portrait-street.webp",
        "name": "portrait-street.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-01-01T00:00:00.000Z"
      },
      {
        "id": "m-logo",
        "url": "/images/brand/logo.svg",
        "name": "logo.svg",
        "type": "image/svg+xml",
        "size": 0,
        "createdAt": "2026-01-01T00:00:00.000Z"
      },
      {
        "id": "m-basaer-cover",
        "url": "/images/projects/basaer/cover.webp",
        "name": "basaer-cover.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-03T01:34:07.959Z"
      },
      {
        "id": "m-basaer-booking",
        "url": "/images/projects/basaer/booking.webp",
        "name": "basaer-booking.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-03T01:34:07.959Z"
      },
      {
        "id": "m-basaer-home-en",
        "url": "/images/projects/basaer/home-en.webp",
        "name": "basaer-home-en.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-03T01:34:07.959Z"
      },
      {
        "id": "m-basaer-dark",
        "url": "/images/projects/basaer/dark.webp",
        "name": "basaer-dark.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-03T01:34:07.959Z"
      },
      {
        "id": "m-basaer-services",
        "url": "/images/projects/basaer/services.webp",
        "name": "basaer-services.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-03T01:34:07.959Z"
      },
      {
        "id": "m-basaer-mobile",
        "url": "/images/projects/basaer/mobile.webp",
        "name": "basaer-mobile.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-03T01:34:07.959Z"
      },
      {
        "id": "m-hema-phone-cover",
        "url": "/images/projects/hema-phone/cover-live.webp",
        "name": "hema-phone-cover.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-03T01:34:07.959Z"
      },
      {
        "id": "m-hema-phone-products",
        "url": "/images/projects/hema-phone/products-live.webp",
        "name": "hema-phone-products.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-03T01:34:07.959Z"
      },
      {
        "id": "m-hema-phone-order",
        "url": "/images/projects/hema-phone/order-live.webp",
        "name": "hema-phone-order.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-03T01:34:07.959Z"
      },
      {
        "id": "m-hema-phone-mobile",
        "url": "/images/projects/hema-phone/mobile-live.webp",
        "name": "hema-phone-mobile.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-03T01:34:07.959Z"
      },
      {
        "id": "m-hema-phone-admin-team",
        "url": "/images/projects/hema-phone/admin-team-live.webp",
        "name": "hema-phone-admin-team.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-03T01:34:07.959Z"
      },
      {
        "id": "m-portfolio-cover",
        "url": "/images/projects/portfolio/cover.webp",
        "name": "portfolio-cover.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-09T20:21:25.217Z"
      },
      {
        "id": "m-portfolio-arabic",
        "url": "/images/projects/portfolio/arabic.webp",
        "name": "portfolio-arabic.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-09T20:21:25.217Z"
      },
      {
        "id": "m-portfolio-projects",
        "url": "/images/projects/portfolio/projects.webp",
        "name": "portfolio-projects.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-09T20:21:25.217Z"
      },
      {
        "id": "m-portfolio-case-study",
        "url": "/images/projects/portfolio/case-study.webp",
        "name": "portfolio-case-study.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-09T20:21:25.217Z"
      },
      {
        "id": "m-portfolio-contact",
        "url": "/images/projects/portfolio/contact.webp",
        "name": "portfolio-contact.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-09T20:21:25.217Z"
      },
      {
        "id": "m-portfolio-mobile",
        "url": "/images/projects/portfolio/mobile.webp",
        "name": "portfolio-mobile.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-09T20:21:25.217Z"
      },
      {
        "id": "m-ryadom-cover",
        "url": "/images/projects/ryadom/cover.webp",
        "name": "ryadom-cover.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-12T07:33:14.730Z"
      },
      {
        "id": "m-ryadom-booking",
        "url": "/images/projects/ryadom/booking.webp",
        "name": "ryadom-booking.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-12T07:33:14.730Z"
      },
      {
        "id": "m-ryadom-chat",
        "url": "/images/projects/ryadom/chat.webp",
        "name": "ryadom-chat.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-12T07:33:14.730Z"
      },
      {
        "id": "m-collabflow-board",
        "url": "/images/projects/collabflow/board.webp",
        "name": "collabflow-board.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-12T07:33:14.730Z"
      },
      {
        "id": "m-collabflow-workspace",
        "url": "/images/projects/collabflow/workspace.webp",
        "name": "collabflow-workspace.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-12T07:33:14.730Z"
      },
      {
        "id": "m-collabflow-login",
        "url": "/images/projects/collabflow/login.webp",
        "name": "collabflow-login.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-12T07:33:14.730Z"
      },
      {
        "id": "m-al-daftar-cover",
        "url": "/images/projects/al-daftar/cover.webp",
        "name": "al-daftar-cover.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-12T07:54:15.309Z"
      },
      {
        "id": "m-al-daftar-branches",
        "url": "/images/projects/al-daftar/branches.webp",
        "name": "al-daftar-branches.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-12T07:54:15.309Z"
      },
      {
        "id": "m-al-daftar-members",
        "url": "/images/projects/al-daftar/members.webp",
        "name": "al-daftar-members.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-12T07:54:15.309Z"
      },
      {
        "id": "m-al-daftar-new-entry",
        "url": "/images/projects/al-daftar/new-entry.webp",
        "name": "al-daftar-new-entry.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-12T07:54:15.309Z"
      },
      {
        "id": "m-al-daftar-activity",
        "url": "/images/projects/al-daftar/activity.webp",
        "name": "al-daftar-activity.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-12T07:54:15.309Z"
      },
      {
        "id": "m-al-daftar-mobile",
        "url": "/images/projects/al-daftar/mobile.webp",
        "name": "al-daftar-mobile.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-12T07:54:15.309Z"
      },
      {
        "id": "m-menna-cover",
        "url": "/images/projects/menna/cover.webp",
        "name": "menna-cover.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-20T11:40:50.201Z"
      },
      {
        "id": "m-menna-properties",
        "url": "/images/projects/menna/properties.webp",
        "name": "menna-properties.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-20T11:40:50.201Z"
      },
      {
        "id": "m-menna-booking",
        "url": "/images/projects/menna/booking.webp",
        "name": "menna-booking.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-20T11:40:50.201Z"
      },
      {
        "id": "m-menna-about",
        "url": "/images/projects/menna/about.webp",
        "name": "menna-about.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-20T11:40:50.201Z"
      },
      {
        "id": "m-menna-mobile",
        "url": "/images/projects/menna/mobile.webp",
        "name": "menna-mobile.webp",
        "type": "image/webp",
        "size": 0,
        "createdAt": "2026-10-20T11:40:50.201Z"
      }
    ],
    activity: [],
  };
}
