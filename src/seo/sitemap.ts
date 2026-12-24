import { SITE_URL, type RouteMeta } from "./routeMeta";

/** 페이지 목록에서 sitemap.xml을 만든다. 페이지를 추가하면 자동으로 들어간다. */
export function buildSitemap(routes: readonly RouteMeta[]): string {
  const urls = routes
    .map(
      (meta) =>
        `  <url>\n    <loc>${SITE_URL}${meta.path}</loc>\n    <lastmod>${meta.lastModified}</lastmod>\n  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
