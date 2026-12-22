import styles from "./CaseStudies.module.scss";
import { ScrollAnimationContainer } from "../../feature/scrollAnimation/ScrollAnimationContainer";
import { CASE_STUDIES } from "../../content/landingContent";

export default function CaseStudies() {
  return (
    <section className={styles.case_section} aria-labelledby="case-title">
      <div className={styles.container}>
        <ScrollAnimationContainer>
          <h2 id="case-title" className={styles.title}>
            이미 현장에서 쓰고 있습니다
          </h2>
          <p className={styles.description}>
            공공 연구기관부터 제조 현장까지, 오늘의작업장 도입 사례를 확인하세요.
          </p>
        </ScrollAnimationContainer>

        <div className={styles.grid}>
          {CASE_STUDIES.map((item) => (
            <ScrollAnimationContainer key={item.name}>
              <article className={styles.card}>
                <div className={styles.logo}>
                  <img src={item.logo} alt={item.name} loading="lazy" />
                </div>
                <span className={styles.tag}>{item.tag}</span>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.body}>{item.body}</p>
              </article>
            </ScrollAnimationContainer>
          ))}
        </div>
      </div>
    </section>
  );
}
