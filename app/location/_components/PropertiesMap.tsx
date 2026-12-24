"use client";

import { useEffect } from "react";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, Tooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import styles from "../location.module.css";
import { BIENS, type Bien } from "../data";

const COLORS: Record<Bien["status"], string> = { occupe: "#2f9e5f", vacant: "#e08a2e" };

const icon = (status: Bien["status"]) =>
  L.divIcon({
    className: "",
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    html: `<span style="display:block;width:18px;height:18px;border-radius:50%;background:${COLORS[status]};border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35)"></span>`,
  });

/** Ajuste la vue pour que tous les biens soient visibles. */
function FitAll() {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(L.latLngBounds(BIENS.map((b) => [b.lat, b.lng] as [number, number])), { padding: [28, 28] });
  }, [map]);
  return null;
}

export default function PropertiesMap() {
  return (
    <MapContainer center={[50.2, 3.5]} zoom={6} scrollWheelZoom={false} className={styles.map}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {BIENS.map((b) => (
        <Marker key={b.id} position={[b.lat, b.lng]} icon={icon(b.status)}>
          <Tooltip direction="top" offset={[0, -8]}>{b.name} · {b.city}</Tooltip>
        </Marker>
      ))}
      <FitAll />
    </MapContainer>
  );
}