import styles from "./Ax.module.scss";
import AxStatusTag from "./AxStatusTag";
import { AX_PERMIT_DEMO } from "../../content/axContent";

/** 결재 전 AI 검토가 어떤 모습일지 보여 주는 예시. 아직 없는 기능이라 "준비 중"을 함께 표시한다. */
export default function AxPermitDemo() {
  const demo = AX_PERMIT_DEMO;

  return (
    <figure className={styles.demo}>
      <div className={styles.demo_head}>
        <span>{demo.label}</span>
        <AxStatusTag status="preparing" label={demo.status} />
      </div>

      <div className={styles.sheet}>
        <p className={styles.sheet_title}>{demo.documentTitle}</p>
        <dl>
          <div className={styles.field}>
            <dt>{demo.taskLabel}</dt>
            <dd>{demo.task}</dd>
          </div>
          <div className={styles.field}>
            <dt>{demo.typeLabel}</dt>
            <dd className={styles.types}>
              {demo.types.map((type) => (
                <span
                  key={type.name}
                  className={`${styles.type} ${type.checked ? styles.type_checked : ""}`}
                >
                  {type.checked ? `✓ ${type.name}` : type.name}
                </span>
              ))}
            </dd>
          </div>
          <div className={styles.field}>
            <dt>{demo.riskLabel}</dt>
            <dd>
              <ul className={styles.risks}>
                {demo.risks.map((risk) => (
                  <li key={risk}>{risk}</li>
                ))}
                <li className={styles.missing}>{demo.missing}</li>
              </ul>
            </dd>
          </div>
        </dl>
      </div>

      <div className={styles.alert}>
        <p className={styles.alert_title}>{demo.alertTitle}</p>
        <p className={styles.alert_text}>{demo.alert}</p>
        <div className={styles.alert_actions} aria-hidden="true">
          {demo.actions.map((action) => (
            <span key={action}>{action}</span>
          ))}
        </div>
      </div>

      <figcaption className={styles.demo_caption}>{demo.caption}</figcaption>
    </figure>
  );
}
