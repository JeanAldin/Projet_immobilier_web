"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { Bath, BedDouble, Briefcase, Building2, Check, Home, Maximize2, Minus, Plus, Ruler, Search, X, DoorOpen } from "lucide-react";
import RadiusSlider from "./compnent/RadiusSlider";
import  type { MapHandle } from "./compnent/MapView";
import { AREA_POLYGON, PROPERTIES, QUARTIERS, distanceKm, inPolygon, type Mode, type PlaceType } from "./lib/data";
import Navbar from "./compnent/Navbar";
const MapView = dynamic(() => import("./compnent/MapView"), {
  ssr: false,
  loading: () => <div className="map map--loading" />,
});


const TYPES: { id: PlaceType; label: string; Icon: typeof Home }[] = [
  { id: "apartment", label: "Apartment", Icon: Building2 },
  { id: "house", label: "Whole house", Icon: Home },
  { id: "office", label: "Office", Icon: Briefcase },
  { id: "room", label: "Room", Icon: DoorOpen },
];
const AMENITIES = [
  { id: "furnished", label: "Furnished" },
  { id: "pets", label: "Pets allowed" },
  { id: "parking", label: "Parking slot" },
] as const;
const BEDS = ["Studio", "1", "2", "3", "4", "5+"];
const SUGGESTION = "Park Guel, Barcelona";
 
const money = (n: number, mode: Mode) =>
  mode === "rent" ? `$${n.toLocaleString("en-US").replace(",", " ")}` : `$${n.toLocaleString("en-US")}`;
 
export default function Page() {
  const [query, setQuery] = useState("Park");
  const [mode, setMode] = useState<Mode>("rent");
  const [type, setType] = useState<PlaceType | null>("apartment");
  const [quartierId, setQuartierId] = useState(QUARTIERS[0].id);
  const [km, setKm] = useState(3);
  const [beds, setBeds] = useState<number | null>(1);
  const [amen, setAmen] = useState<string[]>(["furnished", "parking"]);
  const [showMap, setShowMap] = useState(true);
  const [onlyArea, setOnlyArea] = useState(false);
  const [sort, setSort] = useState<"newest" | "low" | "high">("newest");
  const [activeId, setActiveId] = useState<number | null>(null);
  const mapRef = useRef<MapHandle>(null);
  const router = useRouter();
 
  const quartier = QUARTIERS.find((q) => q.id === quartierId) ?? QUARTIERS[0];
  const ghost = query && SUGGESTION.toLowerCase().startsWith(query.toLowerCase()) ? SUGGESTION.slice(query.length) : "";
 
  const switchMode = (m: Mode) => setMode(m);
 
  const results = useMemo(() => {
    const list = PROPERTIES.filter((p) => {
      if (p.mode !== mode) return false;
      if (type && p.type !== type) return false;
      if (distanceKm(quartier.lat, quartier.lng, p.lat, p.lng) > km) return false;
      if (beds !== null && (beds === 5 ? p.bedrooms < 5 : p.bedrooms !== beds)) return false;
      if (!amen.every((a) => p.amenities.includes(a as never))) return false;
      if (onlyArea && !inPolygon(p.lat, p.lng, AREA_POLYGON)) return false;
      return true;
    });
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [mode, type, quartier, km, beds, amen, onlyArea, sort]);
 
  const toggleAmen = (id: string) =>
    setAmen((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));
 
  return (
    <main className="stage">
      <section className="sheet" aria-label="Recherche de biens">
        <header className="search">
          <Search size={20} className="search__icon" />
          <div className="search__field">
            <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Lieu" placeholder="Search a place" />
            <span className="search__ghost" aria-hidden><span>{query}</span>{ghost}</span>
          </div>
          <Navbar active="location" onLogout={() => router.push("/login")} />
          <button className="icon-btn" aria-label="Fermer" onClick={() => setQuery("")}><X size={20} /></button>
        </header>
 
        <div className={`body${showMap ? "" : " body--nomap"}`}>
          <aside className="filters">
            <div className="seg" role="tablist">
              {(["rent", "buy"] as Mode[]).map((m) => (
                <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? "is-on" : ""} onClick={() => switchMode(m)}>
                  {m === "rent" ? "Rent" : "Buy"}
                </button>
              ))}
            </div>
 
            <div className="group">
              <div className="group__head"><h2>Type of Place</h2><button className="link">See all types</button></div>
              <div className="types">
                {TYPES.map(({ id, label, Icon }) => (
                  <button key={id} className={`type${type === id ? " is-on" : ""}`} aria-pressed={type === id} onClick={() => setType(type === id ? null : id)}>
                    <Icon size={26} strokeWidth={1.5} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
 
            <div className="group">
              <div className="group__head"><h2>Neighbourhood</h2><span className="muted">Radius</span></div>
              <RadiusSlider quartiers={QUARTIERS} quartier={quartierId} onQuartier={setQuartierId} km={km} onKm={setKm} />
            </div>
 
            <div className="group">
              <div className="group__head"><h2>Bedrooms</h2></div>
              <div className="beds">
                {BEDS.map((b, i) => (
                  <button key={b} className={beds === i ? "is-on" : ""} aria-pressed={beds === i} onClick={() => setBeds(beds === i ? null : i)}>{b}</button>
                ))}
              </div>
            </div>
 
            <div className="group">
              <div className="group__head"><h2>Amenities</h2></div>
              <ul className="amen">
                {AMENITIES.map((a) => (
                  <li key={a.id}>
                    <label>
                      <span>{a.label}</span>
                      <input type="checkbox" checked={amen.includes(a.id)} onChange={() => toggleAmen(a.id)} />
                      <i className="box"><Check size={12} strokeWidth={3} /></i>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
 
          {showMap && (
            <div className="mapwrap">
              <MapView properties={results} activeId={activeId} onHover={setActiveId} controller={mapRef}     />
              <button className="map-btn map-btn--expand" aria-label="Agrandir la carte"><Maximize2 size={14} /></button>
              <div className="zoom">
                <button aria-label="Zoom avant" onClick={() => mapRef.current?.zoomIn()}><Plus size={14} /></button>
                <button aria-label="Zoom arrière" onClick={() => mapRef.current?.zoomOut()}><Minus size={14} /></button>
              </div>
              <label className="area-toggle">
                <span>Only selected area</span>
                <input type="checkbox" className="switch" checked={onlyArea} onChange={(e) => setOnlyArea(e.target.checked)} />
              </label>
            </div>
          )}
 
          <aside className="results">
            <div className="results__top">
              <span>Show map</span>
              <input type="checkbox" className="switch" aria-label="Afficher la carte" checked={showMap} onChange={(e) => setShowMap(e.target.checked)} />
            </div>
            <div className="results__meta">
              <span>{results.length} properties</span>
              <label>
                Sort by{" "}
                <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
                  <option value="newest">newest</option>
                  <option value="low">price: low</option>
                  <option value="high">price: high</option>
                </select>
              </label>
            </div>
 
            <div className="cards">
              {results.map((p) => (
                <article key={p.id} className={`card${p.id === activeId ? " is-active" : ""}`} onMouseEnter={() => setActiveId(p.id)} onMouseLeave={() => setActiveId(null)}>
                  <div className="card__img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.title} loading="lazy" onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
                  </div>
                  <div className="card__row">
                    <h3>{p.title}</h3>
                    <strong>{money(p.price, p.mode)}{p.mode === "rent" && <small>/m</small>}</strong>
                  </div>
                  <p className="card__addr">{p.address}</p>
                  <ul className="card__facts">
                    <li><BedDouble size={14} />{p.bedrooms === 0 ? "Studio" : `${p.bedrooms} bedroom${p.bedrooms > 1 ? "s" : ""}`}</li>
                    <li><Bath size={14} />{p.baths} bath{p.baths > 1 ? "s" : ""}</li>
                    <li><Ruler size={14} />{p.area} m²</li>
                  </ul>
                </article>
              ))}
              {results.length === 0 && <p className="empty">Aucun bien ne correspond. Élargissez la fourchette de prix ou retirez un filtre.</p>}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}