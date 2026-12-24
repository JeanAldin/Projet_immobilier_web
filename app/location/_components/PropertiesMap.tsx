"use client";

import { useEffect } from "react";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, Tooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import styles from "../location.module.css";
import { BIENS, type Bien } from "../data";

const COLORS: Record<Bien["status"], string> = { occupe: "#3dc9b0", vacant: "#f59e0b" };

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
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        attribution="&copy; OpenStreetMap &copy; CARTO"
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