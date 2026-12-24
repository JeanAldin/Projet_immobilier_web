"use client";

import dynamic from "next/dynamic";
import styles from "../location.module.css";
import { BIENS, eur } from "../data";

const PropertiesMap = dynamic(() => import("./PropertiesMap"), {
  ssr: false,
  loading: () => <div className={styles.mapLoading} aria-hidden />,
});

export default function PropertiesPanel() {
  return (
    <section className={styles.panel}>
      <div className={styles.panelHead}>
        <h2 className={styles.panelTitle}>Mes biens</h2>
        <button type="button" className={styles.btnOutline}>Gérer</button>
      </div>

      <PropertiesMap />
      <ul className={styles.legend}>
        <li><i style={{ background: "#2f9e5f" }} />Loué</li>
        <li><i style={{ background: "#e08a2e" }} />Vacant</li>
      </ul>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr><th>Bien</th><th>Ville</th><th>État</th><th>Loyer</th></tr>
          </thead>
          <tbody>
            {BIENS.map((b) => (
              <tr key={b.id}>
                <td><a href="#" className={styles.tableLink}>{b.name}</a></td>
                <td>{b.city}</td>
                <td>
                  <span className={`${styles.badge} ${b.status === "occupe" ? styles.badgeOk : styles.badgeWarn}`}>
                    {b.status === "occupe" ? "Occupé" : "Vacant"}
                  </span>
                </td>
                <td className={styles.rent}>{eur(b.rent)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}