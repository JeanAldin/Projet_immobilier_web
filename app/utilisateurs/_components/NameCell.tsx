import styles from "../utilisateurs.module.css";
import { initials } from "../data";

/** Cellule « Nom & prénom » : pastille d'initiales + nom. */
export default function NameCell({ name }: { name: string }) {
  return (
    <span className={styles.nameCell}>
      <span className={styles.avatar} aria-hidden>{initials(name)}</span>
      {name}
    </span>
  );
}