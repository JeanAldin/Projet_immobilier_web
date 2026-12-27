import styles from "../utilisateurs.module.css";
import { CLIENTS } from "../data";
import NameCell from "./NameCell";

export default function ClientsPanel() {
  return (
    <section className={styles.panel} aria-labelledby="clients-title">
      <div className={styles.panelHead}>
        <h2 id="clients-title" className={styles.panelTitle}>
          Clients <span className={styles.count}>{CLIENTS.length}</span>
        </h2>
      </div>
      <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Liste des clients (défilement)">
        <table className={styles.table}>
          <thead>
            <tr><th>Nom &amp; prénom</th><th>Téléphone</th><th>Email</th></tr>
          </thead>
          <tbody>
            {CLIENTS.map((c) => (
              <tr key={c.id}>
                <td><NameCell name={c.name} /></td>
                <td>{c.tel}</td>
                <td>{c.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}