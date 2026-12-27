"use client";

import { useEffect, useRef, useState } from "react";
import { UserPlus } from "lucide-react";
import styles from "../utilisateurs.module.css";
import { STATUS_LABEL, USERS, digits, type User } from "../data";
import AddUserModal from "./AddUserModal";
import NameCell from "./NameCell";

export default function UsersPanel() {
  const [users, setUsers] = useState<User[]>(USERS);
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);

  // Le message de confirmation disparaît après 4 secondes
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(t);
  }, [notice]);

  const onAdded = (u: User) => {
    setUsers((list) => [u, ...list]); // le nouvel utilisateur apparaît en haut du tableau
    setNotice(`${u.name} a été ajouté.`);
    wrapRef.current?.scrollTo({ top: 0 });
  };

  return (
    <section className={styles.panel} aria-labelledby="users-title">
      <div className={styles.panelHead}>
        <h2 id="users-title" className={styles.panelTitle}>
          Utilisateurs <span className={styles.count}>{users.length}</span>
        </h2>
        <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => setOpen(true)}>
          <UserPlus size={16} /> Ajouter un utilisateur
        </button>
      </div>

      <p className={styles.notice} role="status">{notice}</p>

      <div ref={wrapRef} className={styles.tableWrap} tabIndex={0} role="region" aria-label="Liste des utilisateurs (défilement)">
        <table className={styles.table}>
          <thead>
            <tr><th>Nom &amp; prénom</th><th>Téléphone</th><th>Statut</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td><NameCell name={u.name} /></td>
                <td>{u.tel}</td>
                <td>
                  <span className={`${styles.badge} ${u.status === "admin" ? styles.badgeAdmin : styles.badgeUser}`}>
                    {STATUS_LABEL[u.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AddUserModal
        open={open}
        existingPhones={users.map((u) => digits(u.tel))}
        onClose={() => setOpen(false)}
        onAdded={onAdded}
      />
    </section>
  );
}