import type { Metadata } from "next";
import TopBar from "../compnent/TopBar";
import styles from "./dashboard.module.css";
import MapCard from "./_components/MapCard";
import StatCard from "./_components/StatCard";
import MonthlyBarCard from "./_components/MonthlyBaCard";
import DonutCard from "./_components/DonutCard";
import { CA_ACHAT,  CA_LOCATION, REPARTITION, STATS } from "./data";

export const metadata: Metadata = { title: "Dashboard · Imo" };

export default function DashboardPage() {
  return (
    <>
      <TopBar active="dashboard" />
      <div className={styles.shell}>
        <main className={styles.page}>
          <h1 className={styles.srOnly}>Tableau de bord</h1>
          <div className={styles.layout}>
            <MapCard />
            <section className={styles.cards} aria-label="Indicateurs">
              {STATS.map((s) => <StatCard key={s.id} {...s} />)}

              <MonthlyBarCard
                title="Chiffre d'affaires mensuel de location"
                info="Loyers encaissés chaque mois, de janvier à décembre."
                values={CA_LOCATION}
                color="#3dc9b0"
                seriesName="Location"
              />
              <DonutCard
                title="Biens en location et en vente"
                info="Répartition des biens du portefeuille entre location et vente."
                slices={REPARTITION}
                unit="biens"
              />
              <MonthlyBarCard
                title="Chiffre d'affaires mensuel d'achat"
                info="Chiffre d'affaires des achats réalisés chaque mois, de janvier à décembre."
                values={CA_ACHAT}
                color="#1f2423"
                seriesName="Achat"
              />
            </section>
          </div>
        </main>
      </div>
    </>
  );
}