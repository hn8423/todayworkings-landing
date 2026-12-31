import { Link } from "react-router-dom";
import styles from "./Pricing.module.scss";
import { COST_PARTS } from "./costParts";

function CheckIcon() {
  return (
    <svg
      className={styles.check_icon}
      viewBox="0 0 20 20"
      width="20"
      height="20"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path
        d="M5.8 10.2l2.7 2.7 5.7-5.8"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Pricing() {
  return (
    <div className={styles.price_container}>
      {/* Hero Section */}
      <section className={styles.hero_section}>
        <div className={styles.hero_content}>
          <h1 className={styles.hero_title}>
            현장과 과업 범위에 맞춘
            <br />
            오늘의작업장 맞춤 견적
          </h1>
        </div>
      </section>

      {/* Price Plans Banner Section */}
      <section className={styles.plans_banner_section}>
        <div className={styles.container}>
          <div className={styles.plans_banner_container}>
            <div className={styles.banner_item}>
              <img
                src="/images/pricing/pricing_banner_basic.png"
                alt="기본 제공: 기본 세팅(부서, 직책 등), 법률 상담(안전 컨설팅), 플랫폼 매뉴얼 및 교육"
                className={styles.banner_image}
              />
            </div>
            <div className={styles.banner_item}>
              <img
                src="/images/pricing/pricing_small_banner_2.png"
                alt="B2B 계약"
                className={styles.banner_image}
              />
            </div>
            <div className={styles.banner_item}>
              <img
                src="/images/pricing/pricing_small_banner_3.png"
                alt="부가서비스"
                className={styles.banner_image}
              />
            </div>
            <div className={styles.banner_item}>
              <img
                src="/images/pricing/pricing_banner_maintenance.png"
                alt="월·연간 유지비: 서버 운영과 자료 보관, 오류 수정과 사용 문의 응대, 현장이 바뀔 때 작은 수정, 월 또는 연 단위 선택"
                className={styles.banner_image}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Customizing Service Section */}
      <section className={styles.customizing_section}>
        <div className={styles.container}>
          <div className={styles.feature_container}>
            <div className={styles.feature_content}>
              <h2 className={styles.feature_title}>
                오늘의작업장만의
                <br />
                커스터마이징 서비스
              </h2>
              <p className={styles.feature_description}>
                기본 정부 양식 대비 다른 부분과 추가 기획 및 옵션이 필요한
                부분이 개발 공수로 계산됩니다.
              </p>
            </div>
            <div className={styles.feature_image}>
              <img
                src="/images/pricing/todayworkings_pricing_banner.webp"
                alt="오늘의작업장 커스터마이징 서비스"
                className={styles.customizing_image}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className={styles.process_section}>
        <div className={styles.container}>
          <div className={styles.process_content}>
            {/* 제목 행 */}
            <div className={styles.process_title_row}>
              <h2 className={styles.section_title}>
                계약부터 현장 세팅까지
                <br />
                오늘의작업장 프로세스
              </h2>
            </div>

            {/* 첫 번째 행 - 4개 아이템 */}
            <div className={styles.process_row_4}>
              <div className={styles.process_item}>
                <div className={styles.process_image_container}>
                  <img
                    src="/images/pricing/pricing_process_image_1.png"
                    alt="도입 문의"
                    className={styles.process_image}
                  />
                </div>
                <div className={styles.process_content_wrapper}>
                  <h3 className={styles.process_title}>
                    <span className={styles.process_number}>01.</span> 도입 문의
                  </h3>
                  <p className={styles.process_description}>
                    도입하고자 하는 현장 및 담당자 정보 전달받고, 현장 상황에
                    대해 파악해 기능을 도출합니다.
                    <br />
                    *영업일 기준 1일 내에 연락
                  </p>
                </div>
              </div>

              <div className={styles.process_item}>
                <div className={styles.process_image_container}>
                  <img
                    src="/images/pricing/pricing_process_image_2.png"
                    alt="킥오프 미팅"
                    className={styles.process_image}
                  />
                </div>
                <div className={styles.process_content_wrapper}>
                  <h3 className={styles.process_title}>
                    <span className={styles.process_number}>02.</span> 킥오프
                    미팅
                  </h3>
                  <p className={styles.process_description}>
                    프로젝트 팀과 고객과의 처음 가지는 모임(미팅)에서 당사
                    현장에 필요한 기본요소들을 확정하고, 도입할 서류를 공유
                    받습니다.
                  </p>
                </div>
              </div>

              <div className={styles.process_item}>
                <div className={styles.process_image_container}>
                  <img
                    src="/images/pricing/pricing_process_image_3.png"
                    alt="프로젝트 시작"
                    className={styles.process_image}
                  />
                </div>
                <div className={styles.process_content_wrapper}>
                  <h3 className={styles.process_title}>
                    <span className={styles.process_number}>03.</span> 프로젝트
                    시작
                  </h3>
                  <p className={styles.process_description}>
                    플랫폼 도입에 필요한 내부 기획, 디자인, 개발 회의를 거쳐
                    해당 서류에 대한 개발이 시작됩니다.
                  </p>
                </div>
              </div>

              <div className={styles.process_item}>
                <div className={styles.process_image_container}>
                  <img
                    src="/images/pricing/pricing_process_image_4.png"
                    alt="시범운영 및 QA 회의"
                    className={styles.process_image}
                  />
                </div>
                <div className={styles.process_content_wrapper}>
                  <h3 className={styles.process_title}>
                    <span className={styles.process_number}>04.</span> 시범운영
                    및 QA 회의
                  </h3>
                  <p className={styles.process_description}>
                    추가 기능 개발 후 품질 보증(QA) 테스트와 추가 회의를 거쳐
                    수정하여 서비스를 완성합니다.
                  </p>
                </div>
              </div>
            </div>

            {/* 두 번째 행 - 3개 아이템 */}
            <div className={styles.process_row_3}>
              <div className={styles.process_item}>
                <div className={styles.process_image_container}>
                  <img
                    src="/images/pricing/pricing_process_image_5.png"
                    alt="현장 테스트 및 피드백"
                    className={styles.process_image}
                  />
                </div>
                <div className={styles.process_content_wrapper}>
                  <h3 className={styles.process_title}>
                    <span className={styles.process_number}>05.</span> 현장
                    테스트 및 피드백
                  </h3>
                  <p className={styles.process_description}>
                    실제 현장에서 서비스를 테스트하고 피드백에 대한 수정을
                    거칩니다.
                  </p>
                </div>
              </div>

              <div className={styles.process_item}>
                <div className={styles.process_image_container}>
                  <img
                    src="/images/pricing/pricing_process_image_6.webp"
                    alt="현장 도입 및 계약 진행"
                    className={styles.process_image}
                  />
                </div>
                <div className={styles.process_content_wrapper}>
                  <h3 className={styles.process_title}>
                    <span className={styles.process_number}>06.</span> 현장 도입
                    및 계약 진행
                  </h3>
                  <p className={styles.process_description}>
                    당사용 서비스가 완성되고 현장에 도입될 준비가 완료되면
                    계약을 진행합니다.
                  </p>
                </div>
              </div>

              <div className={styles.process_item}>
                <div className={styles.process_image_container}>
                  <img
                    src="/images/pricing/pricing_process_image_7.png"
                    alt="유지보수 및 추가요청"
                    className={styles.process_image}
                  />
                </div>
                <div className={styles.process_content_wrapper}>
                  <h3 className={styles.process_title}>
                    <span className={styles.process_number}>07.</span> 유지보수
                    및 추가요청
                  </h3>
                  <p className={styles.process_description}>
                    추가 유지보수와 수정 요청사항을 반영하여 안정적인 운영을 할
                    수 있도록 관리합니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cost Structure Section */}
      <section className={styles.cost_section}>
        <div className={styles.container}>
          <h2 className={styles.section_title}>
            맞춤 개발비와 유지비,
            <br />두 가지로 나뉩니다
          </h2>
          <p className={styles.section_subtitle}>
            정해진 요금표 대신, 필요한 과업의 범위를 함께 정한 뒤 견적을
            드립니다
          </p>
          <div className={styles.cost_cards}>
            {COST_PARTS.map((part) => (
              <div key={part.name} className={styles.cost_card}>
                <div className={styles.cost_name_row}>
                  <h3 className={styles.cost_name}>{part.name}</h3>
                  <span className={styles.cost_badge}>{part.badge}</span>
                </div>
                <ul className={styles.feature_list}>
                  {part.items.map((item) => (
                    <li key={item} className={styles.feature_row}>
                      <CheckIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className={styles.cost_note}>
            단일 블록은 500만 원대부터 시작하고, 기능을 더할 때도 블록마다 같은
            방식으로 견적을 드립니다.
          </p>
          <Link to="/contact" className={styles.cost_button}>
            맞춤 견적 문의하기
          </Link>
        </div>
      </section>
    </div>
  );
}
