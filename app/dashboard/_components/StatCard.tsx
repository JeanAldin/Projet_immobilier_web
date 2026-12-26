import styles from "../dashboard.module.css";
import { num, type Stat } from "../data";
import InfoTip from "./InfoTip";

export default function StatCard({ title, value, info, highlight }: Stat) {
  return (
    <article className={`${styles.card} ${highlight ? styles.cardActive : ""}`}>
      <h2 className={styles.cardTitle}>{title}</h2>
      <InfoTip text={info} />
      <p className={styles.statValue}>{num(value)}</p>
    </article>
  );
}