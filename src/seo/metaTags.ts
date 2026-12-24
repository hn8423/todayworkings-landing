import { DEFAULT_OG_IMAGE_PATH, NOT_FOUND_META, SITE_NAME, SITE_URL, type RouteMeta } from "./routeMeta";
import { buildStructuredData } from "./structuredData";

const TITLE_PATTERN = /<title>[\s\S]*?<\/title>/;

export const STRUCTURED_DATA_ID = "structured-data";
export const DEFAULT_OG_IMAGE_ALT = "오늘의작업장 모바일 앱의 안전작업허가서와 위험성평가 화면";

const HTML_ESCAPES: Readonly<Record<string, string>> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

export function toAbsoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

export function robotsContent(meta: RouteMeta): string {
  return meta === NOT_FOUND_META ? "noindex" : "index, follow, max-image-preview:large";
}

/** `</script>`가 데이터 안에 있어도 태그가 닫히지 않게 `<`를 바꿔 적는다. */
export function serializeStructuredData(meta: RouteMeta): string {
  return JSON.stringify(buildStructuredData(meta)).replace(/</g, "\\u003c");
}

export function buildHeadTags(meta: RouteMeta): string {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const url = escapeHtml(toAbsoluteUrl(meta.path));
  const image = escapeHtml(toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH));

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${robotsContent(meta)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:locale" content="ko_KR" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(DEFAULT_OG_IMAGE_ALT)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json" id="${STRUCTURED_DATA_ID}">${serializeStructuredData(meta)}</script>`,
  ].join("\n    ");
}

export function injectHeadTags(html: string, meta: RouteMeta): string {
  if (!TITLE_PATTERN.test(html)) {
    throw new Error("HTML 템플릿에 <title> 요소가 없어 메타 태그를 넣을 수 없습니다.");
  }
  return html.replace(TITLE_PATTERN, () => buildHeadTags(meta));
}
