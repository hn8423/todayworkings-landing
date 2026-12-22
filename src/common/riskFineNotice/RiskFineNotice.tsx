import { Link } from "react-router-dom";
import styles from "./RiskFineNotice.module.scss";
import { ScrollAnimationContainer } from "../../feature/scrollAnimation/ScrollAnimationContainer";
import { RISK_ASSESSMENT_FINE } from "../../content/landingContent";

export default function RiskFineNotice() {
  const notice = RISK_ASSESSMENT_FINE;

  return (
    <section className={styles.notice_section} aria-labelledby="risk-fine-title">
      <div className={styles.container}>
        <ScrollAnimationContainer>
          <div className={styles.header}>
            <span className={styles.badge}>{notice.badge}</span>
            <h2 id="risk-fine-title" className={styles.title}>
              {notice.title}
            </h2>
            <p className={styles.description}>{notice.description}</p>
          </div>
        </ScrollAnimationContainer>

        <div className={styles.body}>
          <ScrollAnimationContainer>
            <div className={styles.card}>
              <h3 className={styles.card_title}>적용 시점</h3>
              <ul className={styles.schedule_list}>
                {notice.schedule.map((item) => (
                  <li key={item.date} className={styles.schedule_item}>
                    <strong className={styles.schedule_date}>{item.date}</strong>
                    <span>{item.target}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollAnimationContainer>

          <ScrollAnimationContainer>
            <div className={styles.card}>
              <h3 className={styles.card_title}>과태료 기준</h3>
              <ul className={styles.fine_list}>
                {notice.fines.map((fine) => (
                  <li key={fine.violation} className={styles.fine_item}>
                    <span className={styles.fine_violation}>{fine.violation}</span>
                    <span className={styles.fine_amount}>{fine.amount}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollAnimationContainer>
        </div>

        <ScrollAnimationContainer>
          <div className={styles.footer}>
            <p className={styles.solution}>{notice.solution}</p>
            <Link to="/contact" className={styles.cta}>
              {notice.cta}
            </Link>
            <p className={styles.source}>{notice.source}</p>
          </div>
        </ScrollAnimationContainer>
      </div>
    </section>
  );
}
