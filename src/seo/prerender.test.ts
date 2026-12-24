import { describe, expect, it } from "vitest";
import { PRERENDER_TARGETS, injectAppHtml, toFileName } from "./prerender";
import { NOT_FOUND_META, ROUTE_META, SITE_URL } from "./routeMeta";
import { buildSitemap } from "./sitemap";

describe("prerender", () => {
  it("covers every route and the 404 page", () => {
    expect(PRERENDER_TARGETS).toHaveLength(ROUTE_META.length + 1);
    expect(toFileName("/")).toBe("index.html");
    expect(toFileName("/ax")).toBe("ax/index.html");
    expect(toFileName(NOT_FOUND_META.path)).toBe("404.html");
  });

  it("puts the rendered body inside the empty root", () => {
    expect(injectAppHtml('<div id="root"></div>', "<h1>$& 본문</h1>")).toBe(
      '<div id="root"><h1>$& 본문</h1></div>'
    );
  });

  it("throws when the root is missing or already filled", () => {
    expect(() => injectAppHtml("<div></div>", "x")).toThrow(/root/);
  });
});

describe("buildSitemap", () => {
  it("lists every public route once and leaves the 404 page out", () => {
    const xml = buildSitemap(ROUTE_META);
    ROUTE_META.forEach((meta) => expect(xml).toContain(`<loc>${SITE_URL}${meta.path}</loc>`));
    expect(xml.match(/<loc>/g)).toHaveLength(ROUTE_META.length);
    expect(xml).not.toContain("/404");
  });
});
