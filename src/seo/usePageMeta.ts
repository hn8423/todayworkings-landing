import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  STRUCTURED_DATA_ID,
  robotsContent,
  serializeStructuredData,
  toAbsoluteUrl,
} from "./metaTags";
import { findRouteMeta } from "./routeMeta";

function setAttribute(selector: string, attribute: string, value: string): void {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
}

/** 클라이언트 라우팅으로 페이지가 바뀔 때 head의 메타 태그를 해당 페이지 값으로 맞춘다. */
export function usePageMeta(): void {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = findRouteMeta(pathname);
    const url = toAbsoluteUrl(meta.path);

    document.title = meta.title;
    setAttribute('meta[name="description"]', "content", meta.description);
    setAttribute('meta[name="robots"]', "content", robotsContent(meta));
    setAttribute('link[rel="canonical"]', "href", url);
    setAttribute('meta[property="og:title"]', "content", meta.title);
    setAttribute('meta[property="og:description"]', "content", meta.description);
    setAttribute('meta[property="og:url"]', "content", url);
    setAttribute('meta[name="twitter:title"]', "content", meta.title);
    setAttribute('meta[name="twitter:description"]', "content", meta.description);

    const structuredData = document.getElementById(STRUCTURED_DATA_ID);
    if (structuredData) {
      structuredData.textContent = serializeStructuredData(meta);
    }
  }, [pathname]);
}
