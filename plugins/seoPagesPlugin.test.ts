import { describe, expect, it } from "vitest";
import { buildRoutePages } from "./seoPagesPlugin";
import { ROUTE_META } from "../src/seo/routeMeta";

const TEMPLATE = `<html lang="ko"><head><title>x</title></head><body></body></html>`;

describe("buildRoutePages", () => {
  const pages = buildRoutePages(TEMPLATE, ROUTE_META);

  it("creates one html file per route", () => {
    expect(pages.map((page) => page.fileName)).toEqual([
      "index.html",
      "ax/index.html",
      "about/index.html",
      "service/index.html",
      "document/index.html",
      "sign/index.html",
      "backoffice/index.html",
      "pricing/index.html",
      "contact/index.html",
      "faq/index.html",
    ]);
  });

  it("injects the matching meta into each file", () => {
    pages.forEach((page, index) => {
      expect(page.source).toContain(`<title>${ROUTE_META[index].title}</title>`);
    });
  });
});
