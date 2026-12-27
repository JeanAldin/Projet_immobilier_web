import type { Metadata } from "next";
import TopBar from "../compnent/TopBar";
import styles from "./utilisateurs.module.css";
import UsersPanel from "./_components/UsersPanel";
import ClientsPanel from "./_components/ClientsPanel";

export const metadata: Metadata = { title: "Utilisateurs · Imo" };

export default function UtilisateursPage() {
  return (
    <>
      <TopBar active="utilisateurs" />
      <div className={styles.shell}>
        <main className={styles.page}>
          <header className={styles.head}>
            <h1>Utilisateurs et clients</h1>
            <p>Gérez les accès à l&apos;application et consultez vos clients.</p>
          </header>
          <div className={styles.cols}>
            <UsersPanel />
            <ClientsPanel />
          </div>
        </main>
      </div>
    </>
  );
}