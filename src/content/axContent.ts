/**
 * 안전관리 AX 소개 문구 모음.
 * 지금 쓸 수 있는 기능은 앱·백오피스·서버 코드에 있는 것만 적고,
 * 아직 없는 AI 기능은 반드시 "준비 중" 또는 "다음 단계"로 표시한다.
 */

export type AxStatus = "now" | "preparing" | "next";

export const AX_STATUS_LABEL: Readonly<Record<AxStatus, string>> = {
  now: "지금 사용 가능",
  preparing: "AI 준비 중",
  next: "AI 다음 단계",
};

export const AX_HERO = {
  badge: "안전관리 AX 플랫폼 오늘의작업장",
  titleLines: ["모든 안전관리에", "AI를 잇는"],
  titleAccent: "안전관리 AX",
  description:
    "안전작업허가서, 위험성평가, TBM, 서명을 모바일로 기록하고 백오피스에서 관리하세요. 그 기록 위에 결재 전 AI 검토와 아침 안전 요약을 더하고 있습니다.",
  note: "작성·결재·서명·관리 기능은 지금 쓸 수 있고, AI 기능은 준비 중입니다.",
  primaryCta: "우리 현장 AX 상담하기",
  secondaryCta: "안전관리 AX 알아보기",
} as const;

export const AX_PERMIT_DEMO = {
  label: "AI 검토 예시 화면",
  status: "준비 중",
  documentTitle: "안전작업허가서",
  taskLabel: "작업명",
  task: "배관 용접 보수",
  typeLabel: "작업유형",
  types: [
    { name: "화기", checked: true },
    { name: "고소", checked: false },
    { name: "밀폐공간", checked: false },
  ],
  riskLabel: "위험성평가",
  risks: ["넘어짐: 통로 정리 정돈", "부딪힘: 작업 구역 통제"],
  missing: "화재·폭발 위험이 적혀 있지 않습니다",
  alertTitle: "결재 요청 전 확인",
  alert: "화기작업을 체크했지만 위험성평가에 화재·폭발 위험이 없습니다.",
  actions: ["항목 보완", "사유 적고 제출"],
  caption: "막지 않고 알려 드립니다. 최종 판단과 결재는 사람이 합니다.",
} as const;

export interface AxStage {
  readonly title: string;
  readonly body: string;
  readonly status: AxStatus;
}

export const AX_STAGES_COPY = {
  title: "AX는 오늘 쓰는 허가서에서 시작됩니다",
  description:
    "AI는 기록이 있어야 일합니다. 종이로 쓰던 서류를 모바일로 바꾸는 순간부터 우리 현장의 AX 준비가 시작됩니다.",
} as const;

export const AX_STAGES: readonly AxStage[] = [
  {
    title: "기록이 쌓입니다",
    body: "안전작업허가서, 위험성평가, TBM 회의록을 회사 양식 그대로 모바일로 작성합니다.",
    status: "now",
  },
  {
    title: "빠진 것이 보입니다",
    body: "필수 값을 지정해 누락을 줄이고, 서명 요청은 카카오톡으로 보내고, 현황은 백오피스에서 확인합니다.",
    status: "now",
  },
  {
    title: "AI가 먼저 살펴봅니다",
    body: "결재를 요청하기 전에 빠진 위험을 알려 주고, 어제 현장을 아침에 한 장으로 정리합니다.",
    status: "preparing",
  },
];

export interface AxArea {
  readonly name: string;
  readonly now: string;
  readonly ai: string;
  readonly aiStatus: Exclude<AxStatus, "now">;
}

export const AX_MAP_COPY = {
  title: "안전관리 업무마다 AI를 이렇게 잇습니다",
  description:
    "지금 쓸 수 있는 기능과 만들고 있는 AI 기능을 나눠서 보여 드립니다.",
} as const;

export const AX_AREAS: readonly AxArea[] = [
  {
    name: "안전작업허가서",
    now: "모바일 작성, 결재와 서명, 반려, 변경 이력 확인",
    ai: "결재 전에 작업유형과 위험성평가가 맞는지 비교해 빠진 위험을 알림",
    aiStatus: "preparing",
  },
  {
    name: "현황 확인과 보고",
    now: "백오피스 현황판, 서류 조회, 엑셀 다운로드",
    ai: "전날 허가서 수, 반려 사유, 끝나지 않은 작업을 아침에 한 장으로 요약",
    aiStatus: "preparing",
  },
  {
    name: "위험성평가",
    now: "빈도·강도 평가, 엑셀 업로드, 참여 근로자 서명",
    ai: "같은 작업의 지난 기록에서 유해위험요인 제안",
    aiStatus: "next",
  },
  {
    name: "TBM",
    now: "회의록 작성, 참석자 서명, 카카오톡 서명 요청",
    ai: "외국인 근로자를 위한 안전 안내 번역",
    aiStatus: "next",
  },
  {
    name: "현장 작성",
    now: "회사 양식 그대로 모바일 입력, 필수 값 지정",
    ai: "말로 설명하면 허가서 항목을 채우고 작성자가 확인",
    aiStatus: "next",
  },
];

export const AX_INTRO = {
  title: "안전관리 AX란 무엇인가요?",
  definition:
    "안전관리 AX는 안전작업허가서, 위험성평가, TBM처럼 현장에서 매일 하는 안전 업무에 AI를 접목해, 사람이 놓치기 쉬운 빠짐을 먼저 알려 주고 확인과 보고에 드는 시간을 줄이는 일입니다.",
  follow:
    "종이 서류를 모바일로 옮기는 디지털 전환(DX)의 다음 단계이며, 오늘의작업장은 두 단계를 한 플랫폼에서 이어 갑니다.",
} as const;

export interface AxComparisonRow {
  readonly topic: string;
  readonly paper: string;
  readonly digital: string;
  readonly ax: string;
}

export const AX_COMPARISON: readonly AxComparisonRow[] = [
  {
    topic: "작성",
    paper: "손으로 쓰고 다시 옮겨 적음",
    digital: "모바일로 한 번만 작성",
    ax: "빠진 항목을 AI가 알려 줌",
  },
  {
    topic: "결재",
    paper: "승인권자를 찾아다님",
    digital: "카카오톡 알림을 받고 전자서명",
    ax: "AI가 먼저 살펴본 내용을 보고 사람이 결재",
  },
  {
    topic: "보고",
    paper: "서류철을 뒤져 집계",
    digital: "백오피스에서 조회하고 엑셀로 받음",
    ax: "어제 현장을 아침에 한 장으로 요약",
  },
];

export const AX_PRINCIPLES: readonly { title: string; body: string }[] = [
  {
    title: "결정은 사람이 합니다",
    body: "AI는 빠진 것을 알려 줄 뿐 작업을 막거나 대신 결재하지 않습니다. 알림을 넘기면 그 사유가 기록으로 남습니다.",
  },
  {
    title: "숫자는 기록에서 셉니다",
    body: "요약에 들어가는 건수는 쌓인 기록에서 그대로 세고, AI는 문장으로 정리하는 일만 맡습니다.",
  },
  {
    title: "동의한 현장에서만 켭니다",
    body: "회사마다 AI를 켜고 끌 수 있게 만듭니다. 고객 데이터는 AI 학습에 쓰지 않고, 이름과 전화번호는 보내기 전에 지웁니다.",
  },
];

export interface QuestionAnswer {
  readonly question: string;
  readonly answer: string;
}

export const AX_FAQ: readonly QuestionAnswer[] = [
  {
    question: "오늘의작업장의 AI 기능은 지금 쓸 수 있나요?",
    answer:
      "아직 아닙니다. 결재 전 AI 검토와 AI 일일 안전 요약은 준비 중입니다. 모바일 작성, 전자서명과 결재, 카카오톡 알림, 백오피스 관리, 자격증 관리, 적격수급업체 관리는 지금 쓸 수 있습니다.",
  },
  {
    question: "AI가 작업을 막거나 대신 결재하나요?",
    answer:
      "아니요. AI는 빠진 위험을 알려 주는 보조 역할만 하고, 최종 판단과 결재는 사람이 합니다.",
  },
  {
    question: "AI 기능이 나오기 전에 먼저 도입할 이유가 있나요?",
    answer:
      "AI가 살펴볼 기록이 먼저 있어야 하기 때문입니다. 지금 허가서와 위험성평가를 모바일로 바꾸면 서류 누락과 집계 시간을 바로 줄이면서 AI가 쓸 기록도 함께 쌓입니다.",
  },
  {
    question: "우리 회사 안전작업허가서 양식을 그대로 쓸 수 있나요?",
    answer:
      "네. 안전작업허가서, TBM 일지 등 회사 내부 양식에 맞춰 세팅합니다. 기본 양식과 다른 부분은 맞춤 제작으로 진행하며 비용은 상담 때 안내해 드립니다.",
  },
  {
    question: "위험성평가 과태료는 언제부터 적용되나요?",
    answer:
      "상시 근로자 50명 이상 사업장(건설업은 공사금액 50억원 이상)은 2027년 1월 1일부터, 50명 미만 사업장은 2028년 1월 1일부터 적용됩니다. 근거는 산업안전보건법 제36조와 제175조입니다.",
  },
];
