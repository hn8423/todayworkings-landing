export const SITE_URL = "https://www.todayworkings.kr";
export const SITE_NAME = "오늘의작업장";
export const DEFAULT_OG_IMAGE_PATH = "/images/home/todayworkings_home_banner.png";

export interface RouteMeta {
  readonly path: string;
  readonly title: string;
  readonly description: string;
}

export const ROUTE_META: readonly RouteMeta[] = [
  {
    path: "/",
    title: "오늘의작업장 | 빠르게 시작하는 안전보건관리체계 시스템",
    description:
      "안전작업허가서, 위험성평가 등 현장 안전서류를 모바일로 작성하고 백오피스에서 관리하는 안전보건관리체계 시스템, 오늘의작업장입니다.",
  },
  {
    path: "/about",
    title: "회사 소개 | 오늘의작업장",
    description:
      "오늘의 노력이 내일의 편안함을 보장하는 방법. 수많은 현장 서류를 혁신적인 솔루션으로 간소화하는 오늘의작업장을 소개합니다.",
  },
  {
    path: "/service",
    title: "서비스 소개 | 오늘의작업장",
    description:
      "종이 없는 현장의 시작. 안전보건관리체계 시스템 오늘의작업장과 함께 현장서류의 디지털화를 경험해 보세요.",
  },
  {
    path: "/document",
    title: "모바일 현장서류 작성 | 오늘의작업장",
    description:
      "지겨운 수기 작성은 이제 그만. 안전작업허가서, 위험성평가 등 현장서류를 현장에서 바로 모바일 앱으로 작성하세요.",
  },
  {
    path: "/sign",
    title: "전자서명·카카오톡 알림 | 오늘의작업장",
    description:
      "필요한 정보만 입력하면 서명 요청부터 카카오톡 알림까지. 오늘의작업장으로 간편해진 현장 서명 프로세스를 경험하세요.",
  },
  {
    path: "/backoffice",
    title: "백오피스 데이터 관리 | 오늘의작업장",
    description:
      "모바일 앱과 백오피스 연동으로 실시간 데이터 관리. 현장서류 관리는 물론 근로자 관리까지 한 곳에서 해결하세요.",
  },
  {
    path: "/pricing",
    title: "가격 안내 | 오늘의작업장",
    description:
      "서비스 항목, 사용량, 사업장 규모에 맞춘 오늘의작업장 가격 플랜. 계약부터 현장 세팅까지 도입 과정을 확인하세요.",
  },
  {
    path: "/contact",
    title: "도입 문의 | 오늘의작업장",
    description:
      "서비스 설명, 도입, 견적, 미팅 등 오늘의작업장 안전보건관리체계 시스템에 대해 궁금한 점을 문의해 주세요.",
  },
  {
    path: "/faq",
    title: "자주 묻는 질문 | 오늘의작업장",
    description:
      "오늘의작업장 도입, 사용 방법, 현장서류 작성과 관리에 대해 자주 묻는 질문과 답변을 확인하세요.",
  },
];

export const DEFAULT_ROUTE_META: RouteMeta = ROUTE_META[0];

function normalizePath(path: string): string {
  const trimmed = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return trimmed === "" ? "/" : trimmed;
}

export function findRouteMeta(path: string): RouteMeta {
  const normalized = normalizePath(path);
  return ROUTE_META.find((meta) => meta.path === normalized) ?? DEFAULT_ROUTE_META;
}
