import { useCallback, useSyncExternalStore } from "react";

// SCSS의 `@media (max-width: 1024px)` 브레이크포인트와 동일하게 유지
export const MOBILE_BREAKPOINT_QUERY = "(max-width: 1024px)";

/** 빌드 때 만드는 HTML에는 화면 크기가 없으므로 데스크톱으로 본다. */
const getServerSnapshot = () => false;

/**
 * 뷰포트가 모바일 브레이크포인트 이하인지 반환한다.
 * 미리 만든 HTML에 이어 붙을 때는 데스크톱 값으로 시작한 뒤 곧바로 실제 값으로 바뀐다.
 */
export function useIsMobile(query: string = MOBILE_BREAKPOINT_QUERY): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mediaQueryList = window.matchMedia(query);
      mediaQueryList.addEventListener("change", onChange);
      return () => mediaQueryList.removeEventListener("change", onChange);
    },
    [query]
  );
  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
