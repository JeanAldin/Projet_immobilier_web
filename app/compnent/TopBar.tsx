"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2 } from "lucide-react";
import Navbar from "./Navbar";
import styles from "./TopBar.module.css";

interface Props {
  active: "accueil" | "location" | "dashboard" | "ajouter" | "utilisateurs";
  userName?: string;
}

export default function TopBar({ active, userName = "Diego" }: Props) {
  const router = useRouter();
  return (
    <header className={styles.bar}>
      <Link href="/" className={styles.brand}>
        <span className={styles.mark}><Building2 size={16} /></span>
        Imo
      </Link>
      <div className={styles.right}>
        <Navbar active={active} onLogout={() => router.push("/login")} />
        <span className={styles.avatar} aria-label={userName} title={userName}>{userName.charAt(0).toUpperCase()}</span>
      </div>
    </header>
  );
}