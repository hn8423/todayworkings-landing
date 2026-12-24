import { Link } from "react-router-dom";
import styles from "./Ax.module.scss";
import AxStatusTag from "./AxStatusTag";
import { AX_AREAS, AX_HERO, AX_MAP_COPY } from "../../content/axContent";

export default function AxMap({ showMore = false }: { showMore?: boolean }) {
  return (
    <section
      className={`${styles.section} ${styles.section_tint}`}
      aria-labelledby="ax-map-title"
    >
      <div className={styles.container}>
        <h2 id="ax-map-title" className={styles.title}>
          {AX_MAP_COPY.title}
        </h2>
        <p className={styles.description}>{AX_MAP_COPY.description}</p>
        <div className={styles.map}>
          {AX_AREAS.map((area) => (
            <article key={area.name} className={styles.area}>
              <h3 className={styles.area_name}>{area.name}</h3>
              <div className={styles.area_cell}>
                <AxStatusTag status="now" />
                <p>{area.now}</p>
              </div>
              <div className={`${styles.area_cell} ${styles.area_ai}`}>
                <AxStatusTag status={area.aiStatus} />
                <p>{area.ai}</p>
              </div>
            </article>
          ))}
        </div>
        {showMore && (
          <Link to="/ax" className={styles.more}>
            {AX_HERO.secondaryCta}
          </Link>
        )}
      </div>
    </section>
  );
}
