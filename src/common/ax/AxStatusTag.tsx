import styles from "./Ax.module.scss";
import { AX_STATUS_LABEL, type AxStatus } from "../../content/axContent";

const STATUS_CLASS: Readonly<Record<AxStatus, string>> = {
  now: styles.status_now,
  preparing: styles.status_preparing,
  next: styles.status_next,
};

export default function AxStatusTag({ status, label }: { status: AxStatus; label?: string }) {
  return (
    <span className={`${styles.status} ${STATUS_CLASS[status]}`}>
      {label ?? AX_STATUS_LABEL[status]}
    </span>
  );
}
