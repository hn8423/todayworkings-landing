export interface CostPart {
  readonly name: string;
  readonly badge: string;
  readonly items: readonly string[];
}

/** 서비스 소개서 17쪽 '비용 구조'와 같은 내용이다. 한쪽을 고치면 함께 고친다. */
export const COST_PARTS: readonly CostPart[] = [
  {
    name: "과업 맞춤 개발비",
    badge: "처음 한 번",
    items: [
      "현장 양식과 결재 순서 분석",
      "필요한 화면과 기능 개발",
      "시범 운영과 현장 의견 반영",
      "사용 설명서와 담당자 안내",
    ],
  },
  {
    name: "월·연간 유지비",
    badge: "쓰시는 동안",
    items: [
      "서버 운영과 자료 보관",
      "오류 수정과 사용 문의 응대",
      "현장이 바뀔 때 작은 수정",
      "월 또는 연 단위 선택",
    ],
  },
];
