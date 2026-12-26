import type { Metadata } from "next";
import TopBar from "@/app/compnent/TopBar";
import styles from "./location.module.css";
import Kpis from "./_components/Kpis";
import Calendar from "./_components/Calendar";
import PropertiesPanel from "./_components/PropertiesPanel";
import { USER_NAME } from "./data";


export const metadata: Metadata = { title: "Location · Imo" };
 
export default function LocationPage() {
  return (
    <>
      <TopBar active="location" userName={USER_NAME} />
      <div className={styles.shell}>
      <main className={styles.page}>
         
        <Kpis />
        <div className={styles.cols}>
          <Calendar />
          <PropertiesPanel />
        </div>
      </main>
      </div>
    </>
  );
}