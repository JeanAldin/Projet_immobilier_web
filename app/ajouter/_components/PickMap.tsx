"use client";

import { useEffect } from "react";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, ZoomControl, useMap, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import styles from "../ajouter.module.css";
import { DEFAULT_CENTER } from "../form";

export interface LatLng { lat: number; lng: number }

const pinIcon = L.divIcon({
  className: "",
  iconSize: [26, 26],
  iconAnchor: [13, 13],
  html: '<span style="display:block;width:26px;height:26px;border-radius:50%;background:#3dc9b0;border:4px solid #1f2423;box-shadow:0 2px 6px rgba(0,0,0,.35)"></span>',
});

/** Un clic sur la carte choisit la position. */
function Picker({ onPick }: { onPick: (p: LatLng) => void }) {
  useMapEvents({ click: (e) => onPick({ lat: e.latlng.lat, lng: e.latlng.lng }) });
  return null;
}

/** Leaflet recalcule sa taille quand son conteneur change (carrousel, fenêtre). */
function Sync() {
  const map = useMap();
  useEffect(() => {
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(map.getContainer());
    return () => ro.disconnect();
  }, [map]);
  return null;
}

interface Props { position: LatLng | null; onPick: (p: LatLng) => void }

export default function PickMap({ position, onPick }: Props) {
  return (
    <MapContainer center={[DEFAULT_CENTER.lat, DEFAULT_CENTER.lng]} zoom={12} zoomControl={false} className={styles.map}>
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        attribution="&copy; OpenStreetMap &copy; CARTO"
      />
      <ZoomControl position="bottomright" />
      <Picker onPick={onPick} />
      <Sync />
      {position && (
        <Marker
          position={[position.lat, position.lng]}
          icon={pinIcon}
          draggable
          eventHandlers={{
            dragend: (e) => {
              const ll = (e.target as L.Marker).getLatLng();
              onPick({ lat: ll.lat, lng: ll.lng });
            },
          }}
        />
      )}
    </MapContainer>
  );
}