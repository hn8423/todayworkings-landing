import styles from "./Ax.module.scss";
import AxStatusTag from "./AxStatusTag";
import { AX_STAGES, AX_STAGES_COPY } from "../../content/axContent";

export default function AxStages() {
  return (
    <section className={styles.section} aria-labelledby="ax-stages-title">
      <div className={styles.container}>
        <h2 id="ax-stages-title" className={styles.title}>
          {AX_STAGES_COPY.title}
        </h2>
        <p className={styles.description}>{AX_STAGES_COPY.description}</p>
        <ol className={styles.stages}>
          {AX_STAGES.map((stage) => (
            <li key={stage.title} className={styles.stage}>
              <AxStatusTag status={stage.status} />
              <h3 className={styles.stage_title}>{stage.title}</h3>
              <p className={styles.stage_body}>{stage.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
