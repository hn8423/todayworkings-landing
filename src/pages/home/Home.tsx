import { useEffect } from "react";
import { Link } from "react-router-dom";
import AxHero from "../../common/ax/AxHero";
import AxMap from "../../common/ax/AxMap";
import AxStages from "../../common/ax/AxStages";
import RiskFineNotice from "../../common/riskFineNotice/RiskFineNotice";
import CaseStudies from "../../common/caseStudies/CaseStudies";
import styles from "./Home.module.scss";
import { ScrollAnimationContainer } from "../../feature/scrollAnimation/ScrollAnimationContainer";
import { COST_COMPARISONS } from "../../content/landingContent";
import { InfiniteScroll } from "../../common/infiniteScroll/InfiniteScroll";

// 파트너 로고
const PARTNER_NAMES = [
  "에코프로머티리얼즈",
  "한국화학연구원",
  "인천창조경제혁신센터",
  "벤처기업협회",
  "인천대학교",
  "페이워크",
  "케이토픽",
  "한국남동발전",
  "중소벤처기업진흥공단",
];

const PARTNER_IMAGES = PARTNER_NAMES.map((name, index) => ({
  src: `/images/home/home_infinite_banner_${index + 1}.png`,
  alt: name,
  name,
}));

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={styles.home_container}>
      <AxHero />
      <AxStages />

      {/* 지금 쓰는 앱 화면 */}
      <ScrollAnimationContainer>
        <div className={styles.hero_image}>
          <img
            src="/images/home/todayworkings_home_banner.webp"
            alt="오늘의작업장 모바일 앱의 안전작업허가서, 위험성평가, TBM 회의록 화면"
            loading="lazy"
          />
        </div>
      </ScrollAnimationContainer>

      <AxMap showMore />

      {/* 위험성평가 과태료 안내 */}
      <RiskFineNotice />

      {/* Features Problem Section */}
      <section className={styles.features_section}>
        <div className={styles.features_content}>
          <ScrollAnimationContainer desktopWidth="70%">
            <div className={styles.features_container}>
              <div className={styles.features_grid}>
                <div className={styles.feature_item}>
                  <div className={styles.feature_image}>
                    <img
                      src="/images/home/home_computer.webp"
                      alt="종이 보관 장소가 필요 없는 PC 화면"
                      loading="lazy"
                    />
                  </div>
                  <h3 className={styles.feature_title}>
                    종이 보관을 위한
                    <br />
                    <span className={styles.highlight}>물리적인 장소 없음</span>
                  </h3>
                </div>
                <div className={styles.feature_item}>
                  <div className={styles.feature_image}>
                    <img
                      src="/images/home/home_document.webp"
                      alt="서류 분실과 훼손 걱정이 없는 디지털 문서"
                      loading="lazy"
                    />
                  </div>
                  <h3 className={styles.feature_title}>
                    서류 분실 및<br />
                    <span className={styles.highlight}>훼손 위험 없음</span>
                  </h3>
                </div>
                <div className={styles.feature_item}>
                  <div className={styles.feature_image}>
                    <img
                      src="/images/home/home_graph.webp"
                      alt="현장 데이터를 보여 주는 그래프"
                      loading="lazy"
                    />
                  </div>
                  <h3 className={styles.feature_title}>
                    데이터 기반으로
                    <br />
                    <span className={styles.highlight}>현장 한 번에 파악</span>
                  </h3>
                </div>
                <div className={styles.feature_item}>
                  <div className={styles.feature_image}>
                    <img
                      src="/images/home/home_bell.webp"
                      alt="카카오톡 승인 알림"
                      loading="lazy"
                    />
                  </div>
                  <h3 className={styles.feature_title}>
                    승인권자 부재시,
                    <br />
                    <span className={styles.highlight}>카카오톡 알림 승인</span>
                  </h3>
                </div>
                <div className={styles.feature_item}>
                  <div className={styles.feature_image}>
                    <img
                      src="/images/home/home_inspect.webp"
                      alt="필수 값 점검"
                      loading="lazy"
                    />
                  </div>
                  <h3 className={styles.feature_title}>
                    필수 값 지정으로
                    <br />
                    <span className={styles.highlight}>데이터 누락 없음</span>
                  </h3>
                </div>
                <div className={styles.feature_item}>
                  <div className={styles.feature_image}>
                    <img
                      src="/images/home/home_highfive.webp"
                      alt="공동 개발을 마치고 손을 맞대는 모습"
                      loading="lazy"
                    />
                  </div>
                  <h3 className={styles.feature_title}>
                    대기업 관계자들과
                    <br />
                    <span className={styles.highlight}>약 1년간 공동 개발</span>
                  </h3>
                </div>
              </div>
            </div>
          </ScrollAnimationContainer>

          <ScrollAnimationContainer desktopWidth="30%">
            <div className={styles.problem_container}>
              <h2 className={styles.problem_title}>
                종이 서류의
                <br />
                문제점을 해결한
                <br />
                오늘의작업장
              </h2>
              <p className={styles.problem_description}>
                기존 수기 서류에서 자주 발생하던
                <br />
                데이터 누락 및 서류 훼손으로
                <br />
                인한 과태료를 방지하고
                <br />
                <br />
                종이 집계, 승인권자 부재로 인한 <br />
                작업 지연 시간을 줄일 수 있습니다.
              </p>
            </div>
            <Link to="/contact" className={styles.contact_button}>
              문의하기
            </Link>
          </ScrollAnimationContainer>
        </div>
      </section>

      {/* Benefits Section */}
      <section className={styles.benefits_section}>
        <div className={styles.benefits_content}>
          <ScrollAnimationContainer desktopWidth="35%">
            <div className={styles.benefits_container}>
              <h2 className={styles.benefits_title}>
                <span className={styles.highlight}>오늘의작업장</span>이
                <br />
                외주보다 나은 이유
              </h2>
              <p>
                처음부터 전체를 만들지 않고, 꼭 필요한 기능 한 블록부터
                <br />
                시작하므로 외주보다 초기 부담이 적습니다.
              </p>
              <p>
                단일 블록은 500만 원대부터 시작하고,
                <br />
                과업 범위에 맞춰 견적을 드립니다.
              </p>
            </div>
            <p className={styles.notice}>
              *월·연간 유지비와 기능 추가 비용은 범위를 정할 때 안내드립니다
            </p>
          </ScrollAnimationContainer>
          <ScrollAnimationContainer desktopWidth="65%">
            <div className={styles.compare_grid}>
              {COST_COMPARISONS.map((column) => (
                <div
                  key={column.name}
                  className={`${styles.compare_card} ${
                    column.highlighted ? styles.compare_card_highlighted : ""
                  }`}
                >
                  <h3 className={styles.compare_name}>{column.name}</h3>
                  <img
                    className={styles.compare_image}
                    src={column.image}
                    alt=""
                    loading="lazy"
                  />
                  <dl className={styles.compare_list}>
                    {column.rows.map((row) => (
                      <div key={row.label} className={styles.compare_row}>
                        <dt>
                          {row.label}
                          {row.note && <small>{row.note}</small>}
                        </dt>
                        <dd>{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </ScrollAnimationContainer>
        </div>
      </section>

      {/* Statistics Section */}
      <section className={styles.statistics_section}>
        <div className={styles.container}>
          <div className={styles.stats_grid}>
            <div
              className={`${styles.stat_item_header}`}
            >
              <ScrollAnimationContainer>
                <div className={styles.stats_icon}>
                  <img
                    src="/images/home/home_money_and_clock.png"
                    alt="시간과 비용 절감"
                  />
                </div>
              </ScrollAnimationContainer>
            </div>

            <div
              className={`${styles.stats_header_content}`}
            >
              <ScrollAnimationContainer>
                <div className={styles.stats_asterisk}>*</div>
                <h2 className={styles.stats_title}>
                  오늘의작업장과 시간과 비용을 절감하세요
                </h2>
                <p className={styles.stats_description}>
                  수기로 작성되던 현장서류를 디지털화하여 더 이상 자원을
                  낭비하지 않아도 됩니다.
                </p>
              </ScrollAnimationContainer>
            </div>

            {/* Statistics Cards */}

            <div
              className={`${styles.stat_item} ${styles.stat_item_dark}`}
              style={{ gridColumn: "1 / 2", gridRow: "2 / 3" }}
            >
              <ScrollAnimationContainer>
                <h3 className={styles.stat_title}>빠른 서명 요청</h3>
                <p className={styles.stat_text}>서명 요청을 카카오톡으로 바로 보냅니다</p>
              </ScrollAnimationContainer>
            </div>
            <div
              className={`${styles.stat_item} ${styles.stat_item_blue}`}
              style={{ gridColumn: "2 / 3", gridRow: "2 / 3" }}
            >
              <ScrollAnimationContainer>
                <h3 className={styles.stat_title}>한 번만 작성</h3>
                <p className={styles.stat_text}>현장에서 쓴 서류가 백오피스에 그대로 모입니다</p>
              </ScrollAnimationContainer>
            </div>
            <div
              className={`${styles.stat_item} ${styles.stat_item_dark}`}
              style={{ gridColumn: "3 / 4", gridRow: "2 / 3" }}
            >
              <ScrollAnimationContainer>
                <h3 className={styles.stat_title}>사후증빙</h3>
                <p className={styles.stat_text}>작성과 서명 기록을 언제든 찾아봅니다</p>
              </ScrollAnimationContainer>
            </div>

            {/* Data Management Item */}
            <div
              className={`${styles.stat_item} ${styles.stat_item_data}`}
              style={{ gridColumn: "1 / 4", gridRow: "3 / 4" }}
            >
              <ScrollAnimationContainer>
                <h3 className={styles.data_title}>
                  데이터기반 현장 서류관리란?
                </h3>
                <p className={styles.data_description}>
                  수기로 작성해 관리되지 않던 현장 서류들을 모바일과 PC에서
                  동기화하여 관리하고,
                  <br />
                  다양한 형태의 서류 통계를 확인할 수 있는 새로운 형태의 현장
                  서류관리입니다.
                </p>
              </ScrollAnimationContainer>
            </div>

            {/* Comparison Cards as Grid Items */}
            <div
              style={{ gridColumn: "1 / 3", gridRow: "4 / 5" }}
              className={`${styles.stat_item} ${styles.stat_item_comparison_left}`}
            >
              <ScrollAnimationContainer>
                <div className={styles.comparison_content}>
                  <h4 className={styles.comparison_subtitle}>
                    현장마다 매일 쌓이던
                  </h4>
                  <div className={styles.comparison_value_large}>종이 서류</div>
                </div>
              </ScrollAnimationContainer>
            </div>
            <div
              style={{ gridColumn: "3 / 4", gridRow: "4 / 5" }}
              className={`${styles.stat_item} ${styles.stat_item_comparison_right}`}
            >
              <ScrollAnimationContainer>
                <h4 className={styles.comparison_subtitle_white}>
                  오늘의작업장은
                </h4>
                <div className={styles.comparison_value_white}>모바일로</div>
              </ScrollAnimationContainer>
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Video Section */}
      <section className={styles.data_section}>
        <div className={styles.container}>
          <ScrollAnimationContainer>
            <div className={styles.youtube_container}>
              <div className={styles.youtube_wrapper}>
                <iframe
                  src="https://www.youtube.com/embed/fuLQyecjQjQ"
                  title="오늘의작업장 소개 영상"
                  loading="lazy"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className={styles.youtube_iframe}
                ></iframe>
              </div>
            </div>
          </ScrollAnimationContainer>
        </div>
      </section>

      {/* 도입 사례 */}
      <CaseStudies />

      {/* Partnership Section */}

      <div className={styles.scroll_section}>
        <InfiniteScroll
          images={PARTNER_IMAGES}
          speed={25}
          direction="left"
          pauseOnHover={true}
        />
      </div>
    </div>
  );
}
