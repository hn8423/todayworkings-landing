import { describe, expect, it } from "vitest";
import { buildHeadTags, injectHeadTags, robotsContent, toAbsoluteUrl } from "./metaTags";
import {
  DEFAULT_ROUTE_META,
  NOT_FOUND_META,
  ROUTE_META,
  SITE_URL,
  findRouteMeta,
} from "./routeMeta";

const TEMPLATE = `<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <title>placeholder</title>
  </head>
  <body><div id="root"></div></body>
</html>`;

describe("toAbsoluteUrl", () => {
  it("joins the site url and a path", () => {
    expect(toAbsoluteUrl("/about")).toBe(`${SITE_URL}/about`);
  });

  it("keeps the trailing slash for the root path", () => {
    expect(toAbsoluteUrl("/")).toBe(`${SITE_URL}/`);
  });
});

describe("buildHeadTags", () => {
  const meta = {
    path: "/about",
    label: "회사 소개",
    title: "회사 소개 | 오늘의작업장",
    description: "설명",
    lastModified: "2026-12-24",
  };

  it("includes title, description, canonical and open graph tags", () => {
    const html = buildHeadTags(meta);

    expect(html).toContain("<title>회사 소개 | 오늘의작업장</title>");
    expect(html).toContain('<meta name="description" content="설명" />');
    expect(html).toContain(`<link rel="canonical" href="${SITE_URL}/about" />`);
    expect(html).toContain('<meta property="og:title" content="회사 소개 | 오늘의작업장" />');
    expect(html).toContain(`<meta property="og:url" content="${SITE_URL}/about" />`);
    expect(html).toContain('<meta property="og:image" content="');
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image" />');
  });

  it("escapes html special characters", () => {
    const html = buildHeadTags({ ...meta, title: `A & "B" <C>`, description: "x'y" });

    expect(html).toContain("<title>A &amp; &quot;B&quot; &lt;C&gt;</title>");
    expect(html).toContain('content="x&#39;y"');
    expect(html).not.toContain("<C>");
  });
});

describe("robots", () => {
  it("lets search engines index public pages but not the 404 page", () => {
    ROUTE_META.forEach((meta) => expect(robotsContent(meta)).toContain("index, follow"));
    expect(robotsContent(NOT_FOUND_META)).toBe("noindex");
  });
});

describe("injectHeadTags", () => {
  it("replaces the existing title with the generated head tags", () => {
    const result = injectHeadTags(TEMPLATE, DEFAULT_ROUTE_META);

    expect(result).not.toContain("<title>placeholder</title>");
    expect(result).toContain(`<title>${DEFAULT_ROUTE_META.title}</title>`);
    expect(result.match(/<title>/g)).toHaveLength(1);
    expect(result).toContain('<div id="root"></div>');
  });

  it("does not mutate the input string", () => {
    const original = TEMPLATE;
    injectHeadTags(TEMPLATE, DEFAULT_ROUTE_META);
    expect(TEMPLATE).toBe(original);
  });

  it("throws when the template has no title element", () => {
    expect(() => injectHeadTags("<html><head></head></html>", DEFAULT_ROUTE_META)).toThrow(
      /title/
    );
  });
});

describe("ROUTE_META", () => {
  it("covers every public route with a unique title and description", () => {
    const paths = ROUTE_META.map((meta) => meta.path);
    expect(paths).toEqual([
      "/",
      "/ax",
      "/about",
      "/service",
      "/document",
      "/sign",
      "/backoffice",
      "/pricing",
      "/contact",
      "/faq",
    ]);
    expect(new Set(ROUTE_META.map((meta) => meta.title)).size).toBe(ROUTE_META.length);
    expect(new Set(ROUTE_META.map((meta) => meta.description)).size).toBe(ROUTE_META.length);
  });

  it("keeps descriptions within the length search engines display", () => {
    ROUTE_META.forEach((meta) => {
      expect(meta.description.length).toBeGreaterThanOrEqual(40);
      expect(meta.description.length).toBeLessThanOrEqual(160);
      expect(meta.title).toContain("오늘의작업장");
    });
  });
});

describe("findRouteMeta", () => {
  it("returns the meta of a known path", () => {
    expect(findRouteMeta("/pricing").path).toBe("/pricing");
  });

  it("ignores a trailing slash", () => {
    expect(findRouteMeta("/pricing/").path).toBe("/pricing");
  });

  it("falls back to the not found meta for an unknown path", () => {
    expect(findRouteMeta("/unknown")).toBe(NOT_FOUND_META);
  });
});
