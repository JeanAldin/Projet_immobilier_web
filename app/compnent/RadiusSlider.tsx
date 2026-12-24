"use client";

 import type { Quartier } from "../lib/data";

const MIN_KM = 2;
const MAX_KM = 10;

interface Props {
  quartiers: Quartier[];
  quartier: string;
  onQuartier: (id: string) => void;
  km: number;
  onKm: (km: number) => void;
}

export default function RadiusSlider({ quartiers, quartier, onQuartier, km, onKm }: Props) {
  const fill = ((km - MIN_KM) / (MAX_KM - MIN_KM)) * 100;

  return (
    <div>
      {/* Sélection du quartier */}
      <select className="field" aria-label="Quartier sélectionné" value={quartier} onChange={(e) => onQuartier(e.target.value)}>
        {quartiers.map((q) => (
          <option key={q.id} value={q.id}>{q.label}</option>
        ))}
      </select>

      {/* Slider de rayon : 2 à 10 km, valeur affichée à côté */}
      <div className="km">
        <div className="km__track">
          {/* Bulle qui suit la poignée et affiche la valeur pendant le choix */}
          <span className="km__bubble" style={{ left: `calc(${fill}% + ${(0.5 - fill / 100) * 20}px)` }} aria-hidden>
            {km} km
          </span>
          <input
            type="range"
            aria-label="Rayon autour du quartier en kilomètres"
            min={MIN_KM}
            max={MAX_KM}
            step={1}
            value={km}
            style={{ "--fill": `${fill}%` } as React.CSSProperties}
            onChange={(e) => onKm(Number(e.target.value))}
          />
        </div>
        <output>{km} km</output>
      </div>
      <div className="km-scale"><span>{MIN_KM} km</span><span>{MAX_KM} km</span></div>
    </div>
  );
}
