import { getContent } from "@/lib/store";
import { DEFAULT_WHATSAPP, siteUrl, whatsappLink } from "@/lib/utils";
import { PROJECT_TYPES, egp, startingPrice } from "@/lib/pricing";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { SERVICE_AREAS } from "@/lib/areas";

// Experimental: a plain-text summary for AI assistants (llmstxt.org proposal).
// No search engine has confirmed using it; it is generated from the CMS so it never drifts from the site.
export const dynamic = "force-dynamic";

const clean = (s: string) => s.replace(/\*/g, "").replace(/\s+/g, " ").trim();

export async function GET() {
  const content = await getContent();
  if (!content.settings.siteVisible) return new Response("Not found", { status: 404 });
  const base = siteUrl();
  const { settings } = content;
  const projects = content.projects
    .filter((p) => p.status === "published")
    .sort((a, b) => a.order - b.order);
  const areas = SERVICE_AREAS.map((a) => a.en).join(", ");

  const body = [
    `# ${settings.siteName.en} (${settings.siteName.ar})`,
    "",
    `> ${clean(settings.role.en)}. Builds online stores, booking systems, inventory and sales (POS) systems, business management systems, admin dashboards and websites for clients in ${areas}, the rest of Egypt and any country worldwide, working remotely. Site available in English (/en) and Arabic (/ar).`,
    "",
    "## Services",
    ...SERVICE_PAGES.map((s) => `- [${s.title.en}](${base}/en/services/${s.slug}): ${clean(s.metaDescription.en)} Arabic: ${base}/ar/services/${s.slug}`),
    `- [All services and packages](${base}/en/services)`,
    `- [Project cost calculator](${base}/en/pricing)`,
    "",
    "## Starting prices (one language, custom design)",
    ...PROJECT_TYPES.map((x) => {
      const p = startingPrice(x.id);
      return `- ${p.label.en}: from about ${egp(p.price, "en")}, about ${p.days} working days, up to ${p.pages} page(s)`;
    }),
    "- Domain and server costs are separate. The final price is confirmed after a short call.",
    "",
    "## Projects (real client and personal work)",
    ...projects.map((p) => `- [${clean(p.title.en)}](${base}/en/projects/${p.slug}): ${clean(p.summary.en)}`),
    "",
    "## About and contact",
    `- [About ${settings.siteName.en}](${base}/en/about)`,
    `- [Contact](${base}/en/contact)`,
    `- [WhatsApp](${whatsappLink(settings.whatsapp || DEFAULT_WHATSAPP)})`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
