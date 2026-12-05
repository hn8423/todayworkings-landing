import type { Plugin } from "vite";
import { injectHeadTags } from "../src/seo/metaTags";
import { DEFAULT_ROUTE_META, ROUTE_META, type RouteMeta } from "../src/seo/routeMeta";

interface RoutePage {
  readonly fileName: string;
  readonly source: string;
}

const INDEX_HTML = "index.html";

function toFileName(path: string): string {
  return path === "/" ? INDEX_HTML : `${path.slice(1)}/${INDEX_HTML}`;
}

export function buildRoutePages(template: string, routes: readonly RouteMeta[]): RoutePage[] {
  return routes.map((meta) => ({
    fileName: toFileName(meta.path),
    source: injectHeadTags(template, meta),
  }));
}

/**
 * 빌드 시 라우트별 index.html을 만들어 각 페이지의 title·description·OG 태그를
 * 정적 HTML에 넣는다. JS를 실행하지 않는 검색 로봇도 페이지별 메타를 읽을 수 있다.
 */
export function seoPagesPlugin(): Plugin {
  return {
    name: "todayworkings-seo-pages",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        // 개발 서버에서는 홈 메타만 넣고, 이동 시 usePageMeta가 갱신한다.
        return ctx.server ? injectHeadTags(html, DEFAULT_ROUTE_META) : html;
      },
    },
    generateBundle(_options, bundle) {
      const entry = bundle[INDEX_HTML];
      if (!entry || entry.type !== "asset" || typeof entry.source !== "string") {
        this.error("빌드 결과에서 index.html을 찾지 못해 페이지별 메타 태그를 만들 수 없습니다.");
      }
      const template = entry.source as string;

      buildRoutePages(template, ROUTE_META).forEach((page) => {
        if (page.fileName === INDEX_HTML) {
          entry.source = page.source;
          return;
        }
        this.emitFile({ type: "asset", fileName: page.fileName, source: page.source });
      });
    },
  };
}
