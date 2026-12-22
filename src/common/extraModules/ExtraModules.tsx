import styles from "./ExtraModules.module.scss";
import { ScrollAnimationContainer } from "../../feature/scrollAnimation/ScrollAnimationContainer";
import { EXTRA_MODULES } from "../../content/landingContent";

export default function ExtraModules() {
  return (
    <section className={styles.modules_section} aria-labelledby="modules-title">
      <div className={styles.container}>
        <ScrollAnimationContainer>
          <h2 id="modules-title" className={styles.title}>
            현장서류 다음까지, 한 플랫폼에서
          </h2>
          <p className={styles.description}>
            필요한 기능만 골라 더할 수 있습니다.
          </p>
        </ScrollAnimationContainer>

        <div className={styles.grid}>
          {EXTRA_MODULES.map((module) => (
            <ScrollAnimationContainer key={module.title}>
              <article className={styles.card}>
                <h3 className={styles.card_title}>{module.title}</h3>
                <p className={styles.summary}>{module.summary}</p>
                <ul className={styles.points}>
                  {module.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </ScrollAnimationContainer>
          ))}
        </div>
      </div>
    </section>
  );
}
