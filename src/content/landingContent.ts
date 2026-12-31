/**
 * 랜딩 페이지에서 자주 바뀌는 안내 문구 모음.
 * 서비스 소개·사례·법령 안내를 바꿀 때는 이 파일만 고치면 된다.
 */

export interface FineScheduleItem {
  readonly target: string;
  readonly date: string;
}

export interface FineItem {
  readonly violation: string;
  readonly amount: string;
}

/** 근거: 산업안전보건법 제36조·제175조, 부칙(법률 제21374호), 시행령 과태료 부과기준 */
export const RISK_ASSESSMENT_FINE = {
  badge: "2027년 1월 1일부터 시행",
  title: "위험성평가, 이제 안 하면 과태료입니다",
  description:
    "개정 산업안전보건법에 따라 위험성평가를 하지 않거나, 근로자를 참여시키지 않거나, 결과를 기록·보존하지 않으면 과태료가 부과됩니다.",
  schedule: [
    {
      target: "상시 근로자 50명 이상 사업장 (건설업은 공사금액 50억원 이상)",
      date: "2027년 1월 1일",
    },
    {
      target: "상시 근로자 50명 미만 사업장 (건설업은 공사금액 50억원 미만)",
      date: "2028년 1월 1일",
    },
  ] satisfies readonly FineScheduleItem[],
  fines: [
    {
      violation: "위험성평가 미실시",
      amount: "1차 500만원 · 2차 700만원 · 3차 이상 1,000만원",
    },
    {
      violation: "근로자 또는 근로자대표 미참여",
      amount: "150만원 ~ 500만원",
    },
    {
      violation: "실시 일정·결과를 근로자에게 미공유",
      amount: "100만원 ~ 500만원",
    },
    {
      violation: "위험성평가 결과 미기록·미보존",
      amount: "50만원 ~ 300만원",
    },
  ] satisfies readonly FineItem[],
  solution:
    "오늘의작업장에서는 위험성평가 작성부터 참여 근로자 전자서명, 결과 보관까지 모두 기록으로 남습니다.",
  source:
    "근거: 산업안전보건법 제36조·제175조, 같은 법 시행령 과태료 부과기준. 금액은 위반 횟수와 사정에 따라 감경·가중될 수 있습니다.",
  cta: "우리 사업장 대응 문의하기",
} as const;

export interface CaseStudy {
  readonly tag: string;
  readonly name: string;
  readonly logo: string;
  readonly body: string;
}

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    tag: "공공 · 연구기관",
    name: "한국화학연구원",
    logo: "/images/home/home_infinite_banner_2.png",
    body: "세 곳의 캠퍼스에서 연구실 안전작업허가서를 종이 대신 모바일로 작성하고, 승인과 이력 관리를 백오피스에서 통합 관리하고 있습니다.",
  },
  {
    tag: "제조 · 이차전지 소재",
    name: "에코프로 머티리얼즈 · 에코프로 이노베이션",
    logo: "/images/home/home_infinite_banner_1.png",
    body: "사내 자격증 시험·발급과 적격수급업체 관리를 오늘의작업장으로 운영하고 있습니다.",
  },
];

export interface ExtraModule {
  readonly title: string;
  readonly summary: string;
  readonly points: readonly string[];
}

export const EXTRA_MODULES: readonly ExtraModule[] = [
  {
    title: "자격증 관리",
    summary: "사내 자격증을 만들고, 시험부터 발급·갱신까지 한 곳에서 관리하세요.",
    points: [
      "모바일로 시험 응시, 자동 채점과 결과 조회",
      "응시 안내를 카카오톡·이메일로 발송",
      "취득자 목록과 유효기간 관리",
      "로그인 없이 자격증 진위 확인",
    ],
  },
  {
    title: "적격수급업체 관리",
    summary: "협력업체 등록부터 적격 평가, 안전보건관리계획서 결재까지 온라인으로.",
    points: [
      "협력업체 등록과 정보 관리",
      "적격 평가 항목별 점수 기록",
      "안전보건관리계획서 제출·승인·반려",
      "결재자 지정과 진행 이력 확인",
    ],
  },
];

export interface CostComparisonRow {
  readonly label: string;
  readonly value: string;
  readonly note?: string;
}

export interface CostComparison {
  readonly name: string;
  readonly image: string;
  readonly highlighted: boolean;
  readonly rows: readonly CostComparisonRow[];
}

/** 홈 '외주보다 나은 이유' 비교표. 첫 줄은 강조해서 보여 준다. */
export const COST_COMPARISONS: readonly CostComparison[] = [
  {
    name: "오늘의작업장",
    image: "/images/home/home_compare_todayworkings.webp",
    highlighted: true,
    rows: [
      { label: "시작 비용", value: "500만 원대부터", note: "단일 블록 기준" },
      { label: "맞춤 개발", value: "과업 범위별 견적" },
      { label: "세팅 기간", value: "평균 1~2주", note: "기존 현장 서류 기준" },
      { label: "유지보수", value: "월·연간 유지비" },
      { label: "기능 추가", value: "블록별 견적" },
    ],
  },
  {
    name: "개발 외주",
    image: "/images/home/home_compare_outsourcing.webp",
    highlighted: false,
    rows: [
      { label: "초기 비용", value: "5,000만 원 이상" },
      { label: "기본 개발", value: "5천만~1억 원", note: "앱, 웹 기준" },
      { label: "개발 기간", value: "6개월~1년" },
      { label: "유지보수", value: "비용 발생" },
      { label: "추가 서류 개발", value: "비용 발생" },
    ],
  },
];
