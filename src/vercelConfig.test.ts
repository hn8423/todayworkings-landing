import { describe, expect, it } from "vitest";
import rawConfig from "../vercel.json?raw";

const config = JSON.parse(rawConfig) as {
  trailingSlash: boolean;
  headers: { source: string; headers: { key: string; value: string }[] }[];
  rewrites: { source: string; destination: string }[];
};

describe("vercel.json", () => {
  it("모든 경로에 공통 응답 헤더를 붙인다", () => {
    expect(config.headers).toHaveLength(1);
    expect(config.headers[0].source).toBe("/(.*)");
    expect(
      Object.fromEntries(config.headers[0].headers.map((h) => [h.key, h.value])),
    ).toEqual({
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "SAMEORIGIN",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Strict-Transport-Security": "max-age=63072000",
      "Permissions-Policy":
        "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    });
  });

  it("미리 그린 페이지로 보내는 규칙은 그대로다", () => {
    expect(config.trailingSlash).toBe(false);
    expect(config.rewrites.map((r) => r.source)).toEqual([
      "/ax", "/about", "/service", "/document", "/sign",
      "/backoffice", "/pricing", "/contact", "/faq",
    ]);
    for (const { source, destination } of config.rewrites) {
      expect(destination).toBe(`${source}/index.html`);
    }
  });
});
