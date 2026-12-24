import { Link } from "react-router-dom";
import styles from "./Ax.module.scss";
import AxPermitDemo from "./AxPermitDemo";
import { AX_HERO } from "../../content/axContent";

export default function AxHero() {
  return (
    <section className={styles.hero}>
      <div className={`${styles.container} ${styles.hero_grid}`}>
        <div>
          <p className={styles.hero_badge}>{AX_HERO.badge}</p>
          <h1 className={styles.hero_title}>
            {AX_HERO.titleLines.map((line) => (
              <span key={line}>{line} </span>
            ))}
            <span className={styles.hero_accent}>{AX_HERO.titleAccent}</span>
          </h1>
          <p className={styles.hero_description}>{AX_HERO.description}</p>
          <div className={styles.actions}>
            <Link to="/contact" className={styles.primary}>
              {AX_HERO.primaryCta}
            </Link>
            <Link to="/ax" className={styles.secondary}>
              {AX_HERO.secondaryCta}
            </Link>
          </div>
          <p className={styles.hero_note}>{AX_HERO.note}</p>
        </div>
        <AxPermitDemo />
      </div>
    </section>
  );
}
