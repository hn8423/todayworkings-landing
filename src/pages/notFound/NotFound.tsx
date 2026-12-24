import { Link } from "react-router-dom";
import styles from "../../common/ax/Ax.module.scss";

export default function NotFound() {
  return (
    <section className={styles.intro}>
      <div className={styles.container}>
        <h1 className={styles.intro_title}>페이지를 찾을 수 없습니다</h1>
        <p className={styles.intro_follow}>
          주소가 바뀌었거나 없는 페이지입니다.
        </p>
        <Link to="/" className={styles.primary}>
          홈으로 가기
        </Link>
      </div>
    </section>
  );
}
