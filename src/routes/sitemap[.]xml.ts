import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { articles } from "@/content/articles";
import { industries } from "@/content/industries";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";

const BASE_URL = "https://accountingsoftwaretanzania.com";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));

        const industryRouteId = "/industries/$slug" as const;
        const industryTo = "/industries/$slug/" as const;
        if (isSitemapRouteIncluded(router.routesById[industryRouteId])) {
          for (const industry of industries) {
            const location = router.buildLocation({
              to: industryTo,
              params: { slug: industry.slug },
            });
            const path = sitemapPathForLocation(router, location, industryRouteId);
            if (path) entries.push({ path });
          }
        }

        const articleRouteId = "/blog/$slug" as const;
        const articleTo = "/blog/$slug/" as const;
        if (isSitemapRouteIncluded(router.routesById[articleRouteId])) {
          for (const article of articles) {
            const location = router.buildLocation({
              to: articleTo,
              params: { slug: article.slug },
            });
            const path = sitemapPathForLocation(router, location, articleRouteId);
            if (path) entries.push({ path });
          }
        }

        if (entries.length === 0) {
          return new Response("No public pages are included in this sitemap.", {
            status: 404,
            headers: { "Cache-Control": "no-store" },
          });
        }

        return new Response(sitemapXML(BASE_URL, entries), {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
