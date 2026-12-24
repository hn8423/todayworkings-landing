import type { Plugin } from "vite";
import { injectHeadTags } from "../src/seo/metaTags";
import { toFileName } from "../src/seo/prerender";
import {
  DEFAULT_ROUTE_META,
  NOT_FOUND_META,
  ROUTE_META,
  type RouteMeta,
} from "../src/seo/routeMeta";
import { buildSitemap } from "../src/seo/sitemap";

interface RoutePage {
  readonly fileName: string;
  readonly source: string;
}

const INDEX_HTML = "index.html";

export function buildRoutePages(template: string, routes: readonly RouteMeta[]): RoutePage[] {
  return routes.map((meta) => ({
    fileName: toFileName(meta.path),
    source: injectHeadTags(template, meta),
  }));
}

/**
 * 빌드 시 라우트별 index.html과 404.html, sitemap.xml을 만든다.
 * 각 페이지의 title·description·OG 태그와 구조화 데이터를 정적 HTML에 넣어,
 * JS를 실행하지 않는 검색 로봇도 페이지별 정보를 읽을 수 있다.
 * 본문은 scripts/prerender.mjs가 이어서 채운다.
 */
export function seoPagesPlugin(): Plugin {
  return {
    name: "todayworkings-seo-pages",
    enforce: "post",
    // 본문을 그리기 위한 서버용 빌드에는 index.html이 없다.
    apply: (_config, env) => !env.isSsrBuild,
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

      buildRoutePages(template, [...ROUTE_META, NOT_FOUND_META]).forEach((page) => {
        if (page.fileName === INDEX_HTML) {
          entry.source = page.source;
          return;
        }
        this.emitFile({ type: "asset", fileName: page.fileName, source: page.source });
      });

      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: buildSitemap(ROUTE_META) });
    },
  };
}
