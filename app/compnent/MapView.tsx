"use client";

import { forwardRef, useImperativeHandle } from "react";
import L from "leaflet";
import { MapContainer, Marker, Polygon, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { AREA_POLYGON, CLUSTERS, type Property } from "../lib/data";
 
export interface MapHandle {
  zoomIn(): void;
  zoomOut(): void;
}

const fmt = (n: number) =>
  n >= 100000 ? `$${Math.round(n / 1000)}k` : `$${n.toLocaleString("en-US").replace(",", " ")}`;

const priceIcon = (p: Property, active: boolean) =>
  L.divIcon({
    className: "",
    html: `<span class="pin pin--price${active ? " is-active" : ""}">${fmt(p.price)}</span>`,
    iconSize: [0, 0],
  });

const clusterIcon = (count: number) =>
  L.divIcon({
    className: "",
    html: `<span class="pin pin--count">${count}</span>`,
    iconSize: [0, 0],
  });

const Controller = forwardRef<MapHandle>(function Controller(_, ref) {
  const map = useMap();
  useImperativeHandle(ref, () => ({
    zoomIn: () => map.zoomIn(),
    zoomOut: () => map.zoomOut(),
  }));
  return null;
});

interface Props {
  properties: Property[];
  activeId: number | null;
  onHover: (id: number | null) => void;
  controller: React.Ref<MapHandle>;
}

export default function MapView({ properties, activeId, onHover, controller }: Props) {
  return (
    <MapContainer center={[41.3885, 2.1975]} zoom={15} zoomControl={false} attributionControl={false} className="map">
      <TileLayer url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png" />
      <TileLayer url="https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png" />
      <Polygon positions={AREA_POLYGON} pathOptions={{ color: "#3dc9b0", weight: 2, fillColor: "#3dc9b0", fillOpacity: 0.04 }} />
      {CLUSTERS.map((c) => (
        <Marker key={`${c.lat}${c.lng}`} position={[c.lat, c.lng]} icon={clusterIcon(c.count)} />
      ))}
      {properties.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={priceIcon(p, p.id === activeId)}
          eventHandlers={{ mouseover: () => onHover(p.id), mouseout: () => onHover(null) }}
        />
      ))}
      <Controller ref={controller} />
    </MapContainer>
  );
}
