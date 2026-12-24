import { Link } from "react-router-dom";
import styles from "../../common/ax/Ax.module.scss";
import AxMap from "../../common/ax/AxMap";
import AxPermitDemo from "../../common/ax/AxPermitDemo";
import AxStages from "../../common/ax/AxStages";
import AxStatusTag from "../../common/ax/AxStatusTag";
import {
  AX_COMPARISON,
  AX_FAQ,
  AX_HERO,
  AX_INTRO,
  AX_PRINCIPLES,
} from "../../content/axContent";

export default function Ax() {
  return (
    <div>
      <section className={styles.intro}>
        <div className={styles.container}>
          <h1 className={styles.intro_title}>{AX_INTRO.title}</h1>
          <p className={styles.intro_definition}>{AX_INTRO.definition}</p>
          <p className={styles.intro_follow}>{AX_INTRO.follow}</p>
          <div className={styles.actions}>
            <Link to="/contact" className={styles.primary}>
              {AX_HERO.primaryCta}
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="ax-demo-title">
        <div className={`${styles.container} ${styles.split}`}>
          <div>
            <h2 id="ax-demo-title" className={styles.title}>
              결재를 요청하기 전에 빠진 위험을 먼저 알려 줍니다
            </h2>
            <p className={styles.description}>
              화기작업을 체크했는데 위험성평가에 화재·폭발이 없다면, 작성자가
              결재를 올리기 전에 알 수 있어야 합니다. 오늘의작업장이 준비하고
              있는 첫 번째 AI 기능입니다.
            </p>
          </div>
          <AxPermitDemo />
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.section_tint}`}
        aria-labelledby="ax-compare-title"
      >
        <div className={styles.container}>
          <h2 id="ax-compare-title" className={styles.title}>
            종이, 디지털, AX는 이렇게 다릅니다
          </h2>
          <div className={styles.table_wrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">업무</th>
                  <th scope="col">종이</th>
                  <th scope="col">
                    디지털
                    <AxStatusTag status="now" />
                  </th>
                  <th scope="col">
                    AX
                    <AxStatusTag status="preparing" />
                  </th>
                </tr>
              </thead>
              <tbody>
                {AX_COMPARISON.map((row) => (
                  <tr key={row.topic}>
                    <th scope="row">{row.topic}</th>
                    <td data-label="종이">{row.paper}</td>
                    <td data-label="디지털">{row.digital}</td>
                    <td data-label="AX 준비 중">{row.ax}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <AxStages />
      <AxMap />

      <section className={styles.section} aria-labelledby="ax-principles-title">
        <div className={styles.container}>
          <h2 id="ax-principles-title" className={styles.title}>
            안전에 쓰는 AI라서 이렇게 만들고 있습니다
          </h2>
          <div className={styles.principles}>
            {AX_PRINCIPLES.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.section_tint}`}
        aria-labelledby="ax-faq-title"
      >
        <div className={styles.container}>
          <h2 id="ax-faq-title" className={styles.title}>
            안전관리 AX에 대해 자주 묻는 질문
          </h2>
          <div className={styles.faq}>
            {AX_FAQ.map((item) => (
              <details key={item.question} className={styles.faq_item}>
                <summary>
                  <h3>{item.question}</h3>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.closing}>
        <div className={styles.container}>
          <h2 className={styles.title}>지금 쓰는 허가서 한 장이면 시작할 수 있습니다</h2>
          <p className={styles.description}>
            현장에서 쓰는 서류를 보내 주시면 무엇부터 바꾸면 좋을지 함께 정리해
            드립니다.
          </p>
          <Link to="/contact" className={styles.primary}>
            {AX_HERO.primaryCta}
          </Link>
        </div>
      </section>
    </div>
  );
}
