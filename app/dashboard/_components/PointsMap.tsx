"use client";

import { forwardRef, useEffect, useImperativeHandle } from "react";
import { CircleMarker, MapContainer, TileLayer, Tooltip, ZoomControl, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import styles from "../dashboard.module.css";
import type { Point } from "../data";

export interface MapHandle { recenter(): void }

const CENTER: [number, number] = [48.832, 2.33];
const ZOOM = 14;

const Controller = forwardRef<MapHandle>(function Controller(_, ref) {
  const map = useMap();
  useImperativeHandle(ref, () => ({ recenter: () => map.flyTo(CENTER, ZOOM) }), [map]);
  // La carte se redimensionne (plein écran, fenêtre) : Leaflet doit recalculer sa taille.
  useEffect(() => {
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(map.getContainer());
    return () => ro.disconnect();
  }, [map]);
  return null;
});

interface Props { points: Point[]; visible: boolean; controller: React.Ref<MapHandle> }

export default function PointsMap({ points, visible, controller }: Props) {
  return (
    <MapContainer center={CENTER} zoom={ZOOM} zoomControl={false} scrollWheelZoom={false} className={styles.map}>
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        attribution="&copy; OpenStreetMap &copy; CARTO"
      />
      <ZoomControl position="bottomright" />
      {visible &&
        points.map((p) => (
          <CircleMarker key={p.id} center={[p.lat, p.lng]} radius={5} pathOptions={{ color: "#fff", weight: 1.5, fillColor: "#0f7f6d", fillOpacity: 1 }}>
            <Tooltip direction="top" offset={[0, -6]}>{p.type}</Tooltip>
          </CircleMarker>
        ))}
      <Controller ref={controller} />
    </MapContainer>
  );
}