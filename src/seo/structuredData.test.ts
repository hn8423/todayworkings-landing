import { describe, expect, it } from "vitest";
import { AX_AREAS, AX_FAQ } from "../content/axContent";
import { serializeStructuredData } from "./metaTags";
import { NOT_FOUND_META, ROUTE_META, SITE_URL, findRouteMeta } from "./routeMeta";
import { buildStructuredData } from "./structuredData";

interface Node {
  readonly "@type": string;
  readonly [key: string]: unknown;
}

const graphOf = (path: string) =>
  buildStructuredData(findRouteMeta(path))["@graph"] as readonly Node[];
const nodeOf = (path: string, type: string) =>
  graphOf(path).find((node) => node["@type"] === type);

describe("buildStructuredData", () => {
  it("describes the organization and the page on every route", () => {
    ROUTE_META.forEach((meta) => {
      expect(nodeOf(meta.path, "Organization")?.name).toBe("오늘의작업장");
      expect(nodeOf(meta.path, "WebPage")?.url).toBe(`${SITE_URL}${meta.path}`);
    });
  });

  it("lists only features that exist today, never the planned AI features", () => {
    const features = nodeOf("/", "SoftwareApplication")?.featureList as readonly string[];
    expect(features.length).toBeGreaterThan(0);
    features.forEach((feature) => expect(feature).not.toMatch(/AI|AX/));
    AX_AREAS.forEach((area) => expect(features).not.toContain(area.ai));
  });

  it("publishes numeric prices", () => {
    const offers = nodeOf("/pricing", "SoftwareApplication")?.offers as readonly { price: string }[];
    expect(offers.map((offer) => offer.price)).toEqual(["2400000", "4800000", "9600000"]);
  });

  it("turns the AX questions into an FAQPage", () => {
    const questions = nodeOf("/ax", "FAQPage")?.mainEntity as readonly { name: string }[];
    expect(questions.map((item) => item.name)).toEqual(AX_FAQ.map((item) => item.question));
    expect(nodeOf("/about", "FAQPage")).toBeUndefined();
  });

  it("cannot close the script tag early", () => {
    const meta = { ...NOT_FOUND_META, title: "</script><b>" };
    expect(serializeStructuredData(meta)).not.toContain("</script>");
  });
});
