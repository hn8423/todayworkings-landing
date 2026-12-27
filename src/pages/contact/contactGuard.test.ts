import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Contact from "./Contact";
import {
  COOL_DOWN_MS,
  TRAP_FIELD_NAME,
  isCoolingDown,
  isTrapFilled,
  markSent,
} from "./contactGuard";

const createStorage = () => {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
    removeItem: (key: string) => void values.delete(key),
  };
};

describe("contactGuard", () => {
  it("보낸 적이 없으면 막지 않는다", () => {
    expect(isCoolingDown(1_000, createStorage())).toBe(false);
  });

  it("보낸 직후에만 막고 시간이 지나면 다시 보낼 수 있다", () => {
    const storage = createStorage();
    markSent(1_000, storage);
    expect(isCoolingDown(1_000, storage)).toBe(true);
    expect(isCoolingDown(1_000 + COOL_DOWN_MS - 1, storage)).toBe(true);
    expect(isCoolingDown(1_000 + COOL_DOWN_MS, storage)).toBe(false);
  });

  it("기기 시계가 뒤로 바뀌면 막지 않는다", () => {
    const storage = createStorage();
    markSent(100_000, storage);
    expect(isCoolingDown(1_000, storage)).toBe(false);
  });

  it("저장소를 쓸 수 없어도 문의를 막지 않는다", () => {
    expect(isCoolingDown(1_000, null)).toBe(false);
    expect(() =>
      markSent(1_000, {
        ...createStorage(),
        setItem: () => {
          throw new Error("quota");
        },
      }),
    ).not.toThrow();
  });

  it("숨은 칸이 비어 있을 때만 사람으로 본다", () => {
    const form = new FormData();
    expect(isTrapFilled(form)).toBe(false);
    form.set(TRAP_FIELD_NAME, "");
    expect(isTrapFilled(form)).toBe(false);
    form.set(TRAP_FIELD_NAME, "x");
    expect(isTrapFilled(form)).toBe(true);
  });
});

describe("문의 화면", () => {
  it("숨은 칸은 키보드·스크린 리더·자동 완성 대상이 아니다", () => {
    const html = renderToString(createElement(Contact));
    const input = html.match(
      new RegExp(`<div[^>]*aria-hidden="true"[^>]*><input[^>]*name="${TRAP_FIELD_NAME}"[^>]*>`),
    )?.[0];
    expect(input).toContain('tabindex="-1"');
    expect(input).toContain('autoComplete="off"');
  });
});
