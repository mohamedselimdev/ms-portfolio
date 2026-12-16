// Wraps the OpenNext worker with a short edge cache for public GET pages.
import openNext from "./.open-next/worker.js";
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

const PUBLIC_PAGE = /^\/(en|ar)(\/(about|contact|pricing|services|projects)(\/[a-z0-9-]+)?)?\/?$/;
const PUBLIC_HOSTS = new Set(["mohamedselim.dev", "www.mohamedselim.dev"]);
const TTL_SECONDS = 60; // shortcut: CMS edits show up within a minute, purge on edit if that is too slow.

type Handler = { fetch(request: Request, env: unknown, ctx: ExecutionContext): Promise<Response> };

function isFlightRequest(request: Request, url: URL) {
  return (
    request.headers.has("rsc") ||
    request.headers.has("next-router-prefetch") ||
    request.headers.has("next-router-state-tree") ||
    url.searchParams.has("_rsc")
  );
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    // Plain HTTP on the public domains goes to HTTPS, so HSTS applies from the first visit.
    if (url.protocol === "http:" && PUBLIC_HOSTS.has(url.hostname)) {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    const cacheable =
      request.method === "GET" &&
      PUBLIC_PAGE.test(url.pathname) &&
      // Next client navigations and prefetches ask for the RSC payload on the same path. The cache key is
      // path only, so one of those stored as "the page" would be served to normal visits as raw RSC text.
      !isFlightRequest(request, url) &&
      !(request.headers.get("cookie") ?? "").includes("ms_session=");
    if (!cacheable) return (openNext as Handler).fetch(request, env, ctx);

    const cache = (caches as unknown as { default: Cache }).default;
    const key = new Request(`${url.origin}${url.pathname}`, { method: "GET" });
    const hit = await cache.match(key);
    if (hit) {
      const res = new Response(hit.body, hit);
      res.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
      res.headers.set("x-edge-cache", "HIT");
      return res;
    }

    const res = await (openNext as Handler).fetch(request, env, ctx);
    if (res.status !== 200 || res.headers.has("set-cookie")) return res;
    if (!(res.headers.get("content-type") ?? "").includes("text/html")) return res;
    const stored = new Response(res.clone().body, res);
    stored.headers.set("Cache-Control", `public, max-age=0, s-maxage=${TTL_SECONDS}`);
    ctx.waitUntil(cache.put(key, stored));
    const out = new Response(res.body, res);
    out.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    out.headers.set("x-edge-cache", "MISS");
    return out;
  },
} satisfies Handler;
