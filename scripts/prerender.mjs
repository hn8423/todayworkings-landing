/**
 * 빌드 마지막 단계. 각 페이지의 본문을 미리 그려 dist의 HTML에 넣는다.
 * 자바스크립트를 실행하지 않는 검색 로봇과 AI 로봇도 본문을 읽을 수 있다.
 */
import { readFile, rm, writeFile } from "node:fs/promises";
import { PRERENDER_TARGETS, injectAppHtml, render } from "../dist-ssr/entry-server.js";

const dist = new URL("../dist/", import.meta.url);

for (const target of PRERENDER_TARGETS) {
  const file = new URL(target.fileName, dist);
  const page = await readFile(file, "utf8");
  await writeFile(file, injectAppHtml(page, render(target.path)));
}

await rm(new URL("../dist-ssr/", import.meta.url), { recursive: true, force: true });
process.stdout.write(`본문을 미리 그린 페이지: ${PRERENDER_TARGETS.length}개\n`);
