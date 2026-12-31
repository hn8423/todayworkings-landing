export const SITE_URL = "https://www.todayworkings.kr";
export const SITE_NAME = "오늘의작업장";
export const DEFAULT_OG_IMAGE_PATH = "/images/home/todayworkings_home_banner.png";

export interface RouteMeta {
  readonly path: string;
  readonly title: string;
  readonly description: string;
  /** sitemap에 적는 마지막 수정일 (YYYY-MM-DD). 본문을 고치면 함께 바꾼다. */
  readonly lastModified: string;
  /** 경로 표시(BreadcrumbList)에 쓰는 짧은 이름 */
  readonly label: string;
}

export const ROUTE_META: readonly RouteMeta[] = [
  {
    path: "/",
    label: "홈",
    title: "오늘의작업장 | 안전관리 AX, 모바일 안전작업허가서·위험성평가 시스템",
    description:
      "안전작업허가서, 위험성평가, TBM, 전자서명을 모바일로 기록하고 백오피스에서 관리하는 안전관리 시스템 오늘의작업장. 결재 전 AI 검토를 더한 안전관리 AX를 준비하고 있습니다.",
    lastModified: "2026-12-31",
  },
  {
    path: "/ax",
    label: "안전관리 AX",
    title: "안전관리 AX란? 안전작업허가서·위험성평가에 AI를 잇는 방법 | 오늘의작업장",
    description:
      "안전관리 AX의 뜻, 디지털 전환과 다른 점, 업무별로 지금 되는 기능과 준비 중인 AI 기능을 정리했습니다. 결재 전 AI 검토와 AI 일일 안전 요약을 미리 확인하세요.",
    lastModified: "2026-12-24",
  },
  {
    path: "/about",
    label: "회사 소개",
    title: "회사 소개 | 오늘의작업장",
    description:
      "오늘의 노력이 내일의 편안함을 보장하는 방법. 수많은 현장 서류를 혁신적인 솔루션으로 간소화하는 오늘의작업장을 소개합니다.",
    lastModified: "2026-12-24",
  },
  {
    path: "/service",
    label: "기능 소개",
    title: "안전관리 시스템 기능 소개 | 오늘의작업장",
    description:
      "TBM 회의록, 안전작업허가서, JSA 위험성평가, 점검표를 앱 하나로 작성하고 백오피스에서 관리합니다. 자격증 관리와 적격수급업체 관리까지 오늘의작업장 기능을 확인하세요.",
    lastModified: "2026-12-24",
  },
  {
    path: "/document",
    label: "현장서류 관리",
    title: "모바일 안전작업허가서·위험성평가·TBM 작성 | 오늘의작업장",
    description:
      "일반·화기 안전작업허가서, 위험성평가, TBM 회의록, 안전서약서를 현장에서 모바일로 작성하는 방법을 화면으로 확인하세요. 가스농도 측정과 결재담당자 지정도 앱에서 합니다.",
    lastModified: "2026-12-24",
  },
  {
    path: "/sign",
    label: "서명과 결재",
    title: "현장 전자서명·카카오톡 서명 알림 | 오늘의작업장",
    description:
      "결재 현황 확인부터 전자서명, 카카오톡 서명 요청까지. 일용직 근로자와 떨어져 있는 승인권자의 서명을 모바일로 받는 방법을 확인하세요.",
    lastModified: "2026-12-24",
  },
  {
    path: "/backoffice",
    label: "백오피스",
    title: "안전관리 백오피스: 현황판·서류 조회·엑셀 | 오늘의작업장",
    description:
      "모바일 앱에서 작성한 안전작업허가서와 위험성평가를 백오피스에서 실시간으로 조회하고 엑셀로 내려받으세요. 회원 승인과 공지사항 관리도 한 곳에서 합니다.",
    lastModified: "2026-12-24",
  },
  {
    path: "/pricing",
    label: "가격 안내",
    title: "안전관리 시스템 가격 안내 | 오늘의작업장",
    description:
      "오늘의작업장 비용은 과업 맞춤 개발비와 월·연간 유지비로 나뉘고, 단일 블록은 500만 원대부터 시작합니다. 과업 범위에 맞춰 견적을 드립니다. 도입 문의부터 현장 적용까지의 과정도 확인하세요.",
    lastModified: "2026-12-31",
  },
  {
    path: "/contact",
    label: "도입 문의",
    title: "도입 문의 | 오늘의작업장",
    description:
      "서비스 설명, 도입, 견적, 미팅 등 오늘의작업장 안전보건관리체계 시스템에 대해 궁금한 점을 문의해 주세요.",
    lastModified: "2026-12-31",
  },
  {
    path: "/faq",
    label: "자주 묻는 질문",
    title: "자주 묻는 질문 | 오늘의작업장",
    description:
      "계약 절차, 현장 세팅 기간, 체험 방법, 중대재해처벌법 대응, 서류 다운로드까지 오늘의작업장 도입 전에 자주 묻는 질문과 답변을 확인하세요.",
    lastModified: "2026-12-24",
  },
];

export const DEFAULT_ROUTE_META: RouteMeta = ROUTE_META[0];

/** 없는 주소에 보여 주는 페이지. 검색 결과에 나오지 않게 noindex를 단다. */
export const NOT_FOUND_META: RouteMeta = {
  path: "/404",
  label: "페이지 없음",
  title: "페이지를 찾을 수 없습니다 | 오늘의작업장",
  description: "주소가 바뀌었거나 없는 페이지입니다. 오늘의작업장 홈에서 다시 찾아보세요.",
  lastModified: "2026-12-24",
};

function normalizePath(path: string): string {
  const trimmed = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return trimmed === "" ? "/" : trimmed;
}

export function findRouteMeta(path: string): RouteMeta {
  const normalized = normalizePath(path);
  return ROUTE_META.find((meta) => meta.path === normalized) ?? NOT_FOUND_META;
}
