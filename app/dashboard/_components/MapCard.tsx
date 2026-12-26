"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { EllipsisVertical, Info, Layers, Map as MapIcon, Maximize2, Minimize2 } from "lucide-react";
import styles from "../dashboard.module.css";
import { AREA_NAME, POINTS } from "../data";
import type { MapHandle } from "./PointsMap";

const PointsMap = dynamic(() => import("./PointsMap"), {
  ssr: false,
  loading: () => <div className={styles.mapLoading} aria-hidden />,
});

export default function MapCard() {
  const [showPoints, setShowPoints] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const mapRef = useRef<MapHandle>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Menu : se ferme au clic extérieur et avec Échap
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Plein écran : Échap pour quitter
  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setExpanded(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [expanded]);

  const toggleExpanded = () => { setExpanded((v) => !v); setMenuOpen(false); };

  return (
    <div className={styles.mapSlot}>
      {expanded && <div className={styles.backdrop} onClick={() => setExpanded(false)} aria-hidden />}
      <section className={`${styles.mapCard} ${expanded ? styles.mapExpanded : ""}`} aria-label={`Carte : ${AREA_NAME}`}>
        <header className={styles.mapHead}>
          <h2 className={styles.mapTitle}>
            {AREA_NAME}
            <span className={styles.infoInline} title="Biens et logements du territoire affichés sur la carte." role="img" aria-label="Information">
              <Info size={15} />
            </span>
          </h2>
          <div className={styles.menuWrap} ref={menuRef}>
            <button type="button" className={styles.iconBtn} aria-label="Options de la carte" aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
              <EllipsisVertical size={18} />
            </button>
            {menuOpen && (
              <ul className={styles.menu} role="menu">
                <li role="none">
                  <button type="button" role="menuitem" onClick={() => { mapRef.current?.recenter(); setMenuOpen(false); }}>Recentrer la carte</button>
                </li>
                <li role="none">
                  <button type="button" role="menuitem" onClick={toggleExpanded}>{expanded ? "Quitter le plein écran" : "Plein écran"}</button>
                </li>
              </ul>
            )}
          </div>
        </header>

        <div className={styles.mapBody}>
          <PointsMap points={POINTS} visible={showPoints} controller={mapRef} />
          <label className={styles.layerToggle}>
            <MapIcon size={16} aria-hidden />
            <input type="checkbox" role="switch" className={styles.switch} checked={showPoints} onChange={(e) => setShowPoints(e.target.checked)} aria-label="Afficher les biens sur la carte" />
            <Layers size={16} aria-hidden />
          </label>
          <button type="button" className={styles.expandBtn} onClick={toggleExpanded} aria-label={expanded ? "Quitter le plein écran" : "Agrandir la carte"}>
            {expanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </section>
    </div>
  );
}