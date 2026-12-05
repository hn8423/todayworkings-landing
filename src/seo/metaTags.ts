import { DEFAULT_OG_IMAGE_PATH, SITE_NAME, SITE_URL, type RouteMeta } from "./routeMeta";

const TITLE_PATTERN = /<title>[\s\S]*?<\/title>/;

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

export function buildHeadTags(meta: RouteMeta): string {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const url = escapeHtml(toAbsoluteUrl(meta.path));
  const image = escapeHtml(toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH));

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:locale" content="ko_KR" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join("\n    ");
}

export function injectHeadTags(html: string, meta: RouteMeta): string {
  if (!TITLE_PATTERN.test(html)) {
    throw new Error("HTML 템플릿에 <title> 요소가 없어 메타 태그를 넣을 수 없습니다.");
  }
  return html.replace(TITLE_PATTERN, () => buildHeadTags(meta));
}
