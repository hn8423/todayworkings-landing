import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.tsx";

export { PRERENDER_TARGETS, injectAppHtml } from "./seo/prerender";

/** 한 주소의 화면을 HTML 문자열로 그린다. scripts/prerender.mjs가 빌드 때 부른다. */
export function render(path: string): string {
  return renderToString(
    <StaticRouter location={path}>
      <StrictMode>
        <App />
      </StrictMode>
    </StaticRouter>
  );
}
