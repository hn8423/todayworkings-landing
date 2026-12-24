import { AX_FAQ, type QuestionAnswer } from "../content/axContent";
import { pricingPlans } from "../pages/pricing/pricingPlans";
import { SITE_NAME, SITE_URL, type RouteMeta } from "./routeMeta";

type JsonLd = Readonly<Record<string, unknown>>;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SOFTWARE_ID = `${SITE_URL}/#software`;

/** 푸터에 공개된 정보와 같은 값만 적는다. */
const ORGANIZATION: JsonLd = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  alternateName: ["TodayWorkings", "투데이워킹스"],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/todayworkings_favicon.svg`,
  email: "todayworkings@gmail.com",
  telephone: "+82-10-8227-8845",
  address: {
    "@type": "PostalAddress",
    addressCountry: "KR",
    addressRegion: "서울특별시",
    addressLocality: "금천구",
    streetAddress: "가산디지털1로 142, 1307호",
  },
  sameAs: [
    "https://www.instagram.com/todayworkings.kr/",
    "https://blog.naver.com/todayworkings",
    "https://www.facebook.com/todayworkings",
    "https://www.linkedin.com/company/todayworkings/",
  ],
};

const WEBSITE: JsonLd = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  inLanguage: "ko-KR",
  publisher: { "@id": ORGANIZATION_ID },
};

/** featureList에는 지금 쓸 수 있는 기능만 넣는다. 준비 중인 AI 기능은 넣지 않는다. */
const SOFTWARE: JsonLd = {
  "@type": "SoftwareApplication",
  "@id": SOFTWARE_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "iOS, Android, Web",
  description:
    "안전작업허가서, 위험성평가, TBM, 전자서명을 모바일로 기록하고 백오피스에서 관리하는 산업현장 안전관리 시스템",
  featureList: [
    "모바일 안전작업허가서 작성과 결재",
    "위험성평가 작성과 엑셀 업로드",
    "TBM 회의록과 참석자 서명",
    "카카오톡 서명 요청 알림",
    "백오피스 현황판과 엑셀 다운로드",
    "사내 자격증 시험·발급·유효기간 관리",
    "적격수급업체 평가와 안전보건관리계획서 결재",
  ],
  publisher: { "@id": ORGANIZATION_ID },
  offers: pricingPlans.map((plan) => ({
    "@type": "Offer",
    name: `${plan.name} (연간, VAT 별도)`,
    price: plan.priceAnnual.replace(/,/g, ""),
    priceCurrency: "KRW",
    url: `${SITE_URL}/pricing`,
  })),
};

/** FAQ 페이지에 보이는 답변을 짧게 옮긴 것. 화면 문구를 고치면 함께 고친다. */
const SITE_FAQ: readonly QuestionAnswer[] = [
  {
    question: "오늘의작업장 계약 절차는 어떻게 되나요?",
    answer:
      "문의하기, 메일, 고객센터로 연락해 사용할 현장 서류 원본 파일을 보내 주시면 세팅 기간과 견적을 산출합니다. 이후 계약금 협의와 계약서 작성을 거쳐 세팅을 시작합니다.",
  },
  {
    question: "현장 세팅 기간은 어떻게 되나요?",
    answer:
      "기존에 가지고 있는 현장 서류는 평균 1주에서 2주 이내, 결재 프로세스가 없는 간단한 새 서류는 1주일 이내로 완료됩니다. 기간은 서류 개수와 종류에 따라 다릅니다.",
  },
  {
    question: "앱에서 작성한 서류는 어떻게 다운받나요?",
    answer:
      "앱에서 작성한 현장서류는 관리자용 웹페이지에 실시간으로 연동됩니다. 웹에 로그인해 공정관리의 현장서류 메뉴에서 열람한 뒤 PDF, EXCEL, WORD 등으로 내려받을 수 있습니다.",
  },
];

function buildFaqPage(url: string, items: readonly QuestionAnswer[]): JsonLd {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

function buildBreadcrumb(url: string, meta: RouteMeta): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: meta.label, item: url },
    ],
  };
}

const FAQ_BY_PATH: Readonly<Record<string, readonly QuestionAnswer[]>> = {
  "/ax": AX_FAQ,
  "/faq": SITE_FAQ,
};

const SOFTWARE_PATHS: readonly string[] = ["/", "/service", "/pricing"];

export function buildStructuredData(meta: RouteMeta): JsonLd {
  const url = `${SITE_URL}${meta.path}`;
  const webPage: JsonLd = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: "ko-KR",
    dateModified: meta.lastModified,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
  };
  const faq = FAQ_BY_PATH[meta.path];

  return {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      WEBSITE,
      webPage,
      ...(SOFTWARE_PATHS.includes(meta.path) ? [SOFTWARE] : []),
      ...(faq ? [buildFaqPage(url, faq)] : []),
      ...(meta.path === "/" ? [] : [buildBreadcrumb(url, meta)]),
    ],
  };
}
