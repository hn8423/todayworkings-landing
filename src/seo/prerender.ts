import { NOT_FOUND_META, ROUTE_META } from "./routeMeta";

const EMPTY_ROOT = '<div id="root"></div>';

export interface PrerenderTarget {
  /** 화면을 그릴 때 쓰는 주소 */
  readonly path: string;
  /** dist 안의 파일 이름 */
  readonly fileName: string;
}

export function toFileName(path: string): string {
  if (path === "/") return "index.html";
  if (path === NOT_FOUND_META.path) return "404.html";
  return `${path.slice(1)}/index.html`;
}

export const PRERENDER_TARGETS: readonly PrerenderTarget[] = [...ROUTE_META, NOT_FOUND_META].map(
  (meta) => ({ path: meta.path, fileName: toFileName(meta.path) })
);

/** 비어 있는 root 안에 미리 그린 본문을 넣는다. */
export function injectAppHtml(page: string, appHtml: string): string {
  if (!page.includes(EMPTY_ROOT)) {
    throw new Error("HTML에서 비어 있는 root를 찾지 못해 본문을 넣을 수 없습니다.");
  }
  return page.replace(EMPTY_ROOT, () => `<div id="root">${appHtml}</div>`);
}
