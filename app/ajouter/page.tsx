import type { Metadata } from "next";
import TopBar from "../compnent/TopBar";
import styles from "./ajouter.module.css";
import BienForm from "./_components/BienForm";

export const metadata: Metadata = { title: "Ajouter un bien · Imo" };

export default function AjouterPage() {
  return (
    <>
      <TopBar active="ajouter" />
      <div className={styles.shell}>
        <main className={styles.page}>
          <header className={styles.head}>
            <h1>Ajouter un bien</h1>
            <p>Renseignez le bien, son propriétaire puis sa localisation.</p>
          </header>
          <BienForm />
        </main>
      </div>
    </>
  );
}