import styles from "../location.module.css";
import { KPIS } from "../data";

export default function Kpis() {
  return (
    <section className={styles.kpis} aria-label="Indicateurs">
      {KPIS.map((k) => (
        <article key={k.id} className={`${styles.kpi} ${k.tone === "red" ? styles.kpiRed : ""}`}>
          <p className={styles.kpiLabel}>{k.label}</p>
          <p className={styles.kpiValue}>{k.value}</p>
          <p className={styles.kpiNote}>{k.note}</p>
        </article>
      ))}
    </section>
  );
}